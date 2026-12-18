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
const rows = (where, dataset) => dataset.filter((p) => matches(p, where));
const makeRoot = (dataset) => ({
  proposals: ({ where, skip = 0, take = 1000 }) =>
    rows(where, dataset)
      .slice(skip, skip + take)
      .map((p) => ({
        ...p,
        mergedProposals: ({ where }) =>
          rows(where, dataset).filter((p) => ["2", "3", "4"].includes(p.id)),
        historicalProposals: ({ where }) =>
          rows(where, dataset).filter((p) => ["2", "3", "4"].includes(p.id)),
        mergedParentProposals: fixtures[2],
        historicalParentProposals: fixtures[3],
      })),
  proposalsCount: ({ where }) => rows(where, dataset).length,
});
async function run(name, variables = {}, dataset = fixtures) {
  const result = await graphql({
    schema,
    source: operations.get(name),
    rootValue: makeRoot(dataset),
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
  const output = ts.transpileModule(
    fs
      .readFileSync(filename, "utf8")
      .replace(/(["'])~\//g, "$1" + require("node:path").resolve("app") + "/"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
      fileName: filename,
    }
  );
  module._compile(output.outputText, filename);
};
const {
  publishedRelation,
} = require("../app/budget-detail/published-relations.ts");
const { summarizeProposals } = require("../app/visualization/summary.ts");

test("total reduction remains queryable but is never added to ordinary financial totals", async () => {
  const total = {
    ...fixtures[0],
    id: "total",
    isTotalReduction: true,
    reductionAmount: 48000000000,
    freezeAmount: 0,
    proposalTypes: ["reduce"],
  };
  const ordinary = {
    ...fixtures[1],
    reductionAmount: 1000,
    freezeAmount: 20,
    proposalTypes: ["reduce"],
  };
  const rows = await run("GetVisualizationProposals", { where: {} }, [
    total,
    ordinary,
    { ...total, id: "draft-total", publishStatus: "draft" },
  ]);
  assert.deepEqual(
    rows.proposals.map((p) => p.id),
    ["total", ordinary.id]
  );
  assert.equal(rows.proposals[0].isTotalReduction, true);
  assert.deepEqual(summarizeProposals(rows.proposals), {
    reductionAmount: 1000,
    freezeAmount: 20,
    reductionCount: 1,
    freezeCount: 1,
    otherCount: 0,
  });
  assert.equal(
    summarizeProposals([{ reductionAmount: 17 }]).reductionAmount,
    17
  );
});

test("visualization always excludes both child relationships and keeps their published parent", async () => {
  const dataset = [
    { ...fixtures[0], freezeAmount: 100, proposalTypes: ["freeze"] },
    { ...fixtures[1], reductionAmount: 50, proposalTypes: ["reduce"] },
    { ...fixtures[2], freezeAmount: 900 },
    {
      ...fixtures[0],
      id: "5",
      mergedParentProposals: { id: "1" },
      freezeAmount: 1000,
    },
    {
      ...fixtures[0],
      id: "6",
      historicalParentProposals: { id: "1" },
      freezeAmount: 2000,
    },
    {
      ...fixtures[0],
      id: "7",
      mergedParentProposals: { id: "1" },
      historicalParentProposals: { id: "2" },
      freezeAmount: 3000,
    },
  ];
  const data = await run("GetVisualizationProposals", { where: {} }, dataset);
  assert.deepEqual(
    data.proposals.map((p) => p.id),
    ["1", "2"]
  );
  assert.deepEqual(summarizeProposals(data.proposals), {
    reductionAmount: 50,
    freezeAmount: 100,
    reductionCount: 1,
    freezeCount: 1,
    otherCount: 0,
  });
  const forced = await run(
    "GetVisualizationProposals",
    { where: { OR: [{ id: { equals: "5" } }, { id: { equals: "6" } }] } },
    dataset
  );
  assert.deepEqual(forced.proposals, []);
  const list = await run(
    "GetPaginatedProposals",
    { ...pagination(), take: 10 },
    dataset
  );
  assert.ok(list.proposals.some((p) => p.id === "5"));
  assert.ok(list.proposals.some((p) => p.id === "6"));
});

test("live summaries count a proposal once for a person appearing in both roles", () => {
  const person = { id: "1", name: "甲" };
  const rows = [
    { freezeAmount: 100, proposers: [person], coSigners: [person] },
    { reductionAmount: 50, coSigners: [person] },
    { freezeAmount: 999, proposers: [{ id: "2", name: "乙" }] },
  ];
  assert.deepEqual(summarizeProposals(rows, { value: "1", label: "甲" }), {
    reductionAmount: 50,
    freezeAmount: 100,
    reductionCount: 1,
    freezeCount: 1,
    otherCount: 0,
  });
});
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

test("all bubble transforms exclude total-reduction records from packed leaves", () => {
  const {
    transformToCirclePackData,
    transformToGroupedByLegislatorData,
    transformToCategorizedData,
    transformToGroupedSessionData,
  } = require("../app/visualization/helpers.ts");
  const ordinary = {
    id: "ordinary",
    reductionAmount: 1000,
    year: { year: 115 },
    government: { name: "機關", category: "分類" },
    proposers: [{ id: "1", name: "提案人" }],
  };
  const total = {
    ...ordinary,
    id: "total",
    isTotalReduction: true,
    reductionAmount: 48000000000,
    proposers: [{ id: "2", name: "總額提案人" }],
  };
  const source = { proposals: [ordinary, total] };
  for (const transform of [
    transformToCirclePackData,
    transformToGroupedByLegislatorData,
    (data) => transformToCategorizedData(data, "amount"),
  ]) {
    assert.deepEqual(transform(source), transform({ proposals: [ordinary] }));
  }
  const onlyTotal = transformToGroupedSessionData({ proposals: [total] });
  assert.equal(onlyTotal.length, 1);
  assert.equal(onlyTotal[0].children.length, 0);
  assert.equal(onlyTotal[0].totalReductions[0].amount, 48000000000);
  const sessions = transformToGroupedSessionData(source);
  assert.deepEqual(sessions[0].totalReductions, [
    { id: "total", amount: 48000000000 },
  ]);
  const nodes = [];
  function visit(node) {
    nodes.push(node);
    (node.children || []).forEach(visit);
  }
  sessions.forEach(visit);
  assert.ok(!nodes.some((node) => node.proposalId === "total"));
  const {
    getNodeStrokeStyle,
  } = require("../app/visualization/node-style-strategy.ts");
  assert.equal(
    getNodeStrokeStyle({
      data: { totalReductions: [{ id: "total", amount: 48000000000 }] },
    }).stroke,
    "#b45309"
  );
});
