const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const { buildSchema, graphql, getOperationAST, parse } = require("graphql");
const ts = require("typescript");

const schema = buildSchema(fs.readFileSync("schema.graphql", "utf8"));
const operations = new Map();
for (const file of ["proposal", "budget", "visualization"]) {
  const source = fs.readFileSync(`app/queries/${file}.queries.ts`, "utf8");
  const tree = ts.createSourceFile(
    file + ".ts",
    source,
    ts.ScriptTarget.Latest,
    true
  );
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(tree) === "graphql"
    ) {
      const text = node.arguments[0].text;
      operations.set(getOperationAST(parse(text)).name.value, text);
    }
    ts.forEachChild(node, visit);
  }
  visit(tree);
}

// Execute the real app documents against the checked-in schema, with a backend
// containing published, draft and unset statuses in the same year.
const fixtures = [
  { id: "1", publishStatus: "published", reason: "public proposal", cost: 100 },
  {
    id: "2",
    publishStatus: "published",
    reason: "public with no cost",
    cost: null,
  },
  {
    id: "3",
    publishStatus: "draft",
    reason: "unpublished secret",
    cost: 900000,
  },
  {
    id: "4",
    publishStatus: null,
    reason: "no publication decision",
    cost: 800000,
  },
].map((p) => ({
  ...p,
  year: { id: "5", year: 116 },
  government: {
    id: p.id === "3" ? "99" : "10",
    name: p.id === "3" ? "draft-only department" : "public department",
  },
}));

function matches(item, where = {}) {
  return Object.entries(where).every(([key, value]) => {
    if (key === "AND") return value.every((part) => matches(item, part));
    if (key === "OR") return value.some((part) => matches(item, part));
    if (key === "NOT") return value.every((part) => !matches(item, part));
    if (value === null) return item[key] == null;
    if ("equals" in value) return item[key] === value.equals;
    if ("in" in value) return value.in.includes(item[key]);
    if ("gt" in value) return item[key] != null && item[key] > value.gt;
    if ("lt" in value) return item[key] != null && item[key] < value.lt;
    return matches(item[key], value);
  });
}
const rows = (where) => fixtures.filter((p) => matches(p, where));
const root = {
  proposals: ({ where, skip = 0, take = 1000 }) =>
    rows(where)
      .slice(skip, skip + take)
      .map((p) => ({
        ...p,
        mergedProposals: ({ where }) =>
          rows(where).filter((p) => ["2", "3", "4"].includes(p.id)),
        historicalProposals: ({ where }) =>
          rows(where).filter((p) => ["2", "3", "4"].includes(p.id)),
        mergedParentProposals: fixtures[2],
        historicalParentProposals: fixtures[3],
      })),
  proposalsCount: ({ where }) => rows(where).length,
};
async function run(name, variables = {}) {
  const result = await graphql({
    schema,
    source: operations.get(name),
    rootValue: root,
    variableValues: variables,
  });
  assert.equal(result.errors, undefined, JSON.stringify(result.errors));
  return result.data;
}
const pagination = (where = {}) => ({
  skip: 0,
  take: 1,
  orderBy: [{ id: "asc" }],
  where,
});

test("pagination and count exclude drafts even with caller OR filters", async () => {
  const first = await run(
    "GetPaginatedProposals",
    pagination({ OR: [{ id: { equals: "1" } }, { id: { equals: "3" } }] })
  );
  assert.deepEqual(
    first.proposals.map((p) => p.id),
    ["1"]
  );
  assert.equal(first.proposalsCount, 1);
  const second = await run("GetPaginatedProposals", {
    ...pagination(),
    skip: 1,
  });
  assert.deepEqual(
    second.proposals.map((p) => p.id),
    ["2"]
  );
  assert.equal(second.proposalsCount, 2);
  const forced = await run(
    "GetPaginatedProposals",
    pagination({ publishStatus: { equals: "draft" } })
  );
  assert.equal(forced.proposalsCount, 0);
  assert.deepEqual(forced.proposals, []);
});
test("both halves of amount sorting retain published-only counts", async () => {
  for (const condition of [
    { OR: [{ cost: { gt: 0 } }, { cost: { lt: 0 } }, { cost: { equals: 0 } }] },
    { cost: { equals: null } },
  ]) {
    const data = await run("GetPaginatedProposals", pagination(condition));
    assert.equal(data.proposalsCount, 1);
    assert.ok(data.proposals.every((p) => ["1", "2"].includes(p.id)));
  }
});
test("direct draft and unknown IDs return no body, and nested draft children are excluded", async () => {
  for (const id of ["3", "4", "missing"]) {
    const data = await run("GetProposalById", { id });
    assert.deepEqual(data.proposals, []);
    assert.ok(!JSON.stringify(data).includes("unpublished secret"));
  }
  const published = await run("GetProposalById", { id: "1" });
  assert.equal(published.proposals[0].reason, "public proposal");
  assert.deepEqual(
    published.proposals[0].mergedProposals.map((p) => p.id),
    ["2"]
  );
  assert.deepEqual(
    published.proposals[0].historicalProposals.map((p) => p.id),
    ["2"]
  );
});
test("visualization, department options and the non-paginated list exclude drafts", async () => {
  const where = { year: { year: { equals: 116 } } };
  const visualization = await run("GetVisualizationProposals", { where });
  assert.deepEqual(
    visualization.proposals.map((p) => p.id),
    ["1", "2"]
  );
  const departments = await run("GetProposalGovernments", { where });
  assert.ok(departments.proposals.every((p) => p.government.id === "10"));
  const list = await run("GetProposalsOrderedByIdDesc");
  assert.deepEqual(
    list.proposals.map((p) => p.id),
    ["1", "2"]
  );
  assert.equal(list.proposalsCount, 2);
});

require.extensions[".ts"] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: filename,
  });
  module._compile(output.outputText, filename);
};
const {
  publishedRelation,
} = require("../app/budget-detail/published-relations.ts");
test("to-one parent links fail closed for draft, null and missing statuses", () => {
  assert.equal(
    publishedRelation({ id: "1", publishStatus: "published" }).id,
    "1"
  );
  for (const relation of [
    null,
    undefined,
    { id: "3", publishStatus: "draft" },
    { id: "4", publishStatus: null },
    { id: "5" },
  ])
    assert.equal(publishedRelation(relation), null);
});
