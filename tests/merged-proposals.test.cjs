const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const { buildSchema, graphql, parse } = require("graphql");
require.extensions[".ts"] = (module, filename) => {
  const source = fs
    .readFileSync(filename, "utf8")
    .replace(/(["'])~\//g, "$1" + path.resolve("app") + "/");
  module._compile(
    ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    filename
  );
};
const { formatMergedProposals } = require("../app/budget-detail/helpers.ts");
const proposal = (id, dates) => ({
  id,
  proposers: [{ id: `person-${id}`, name: `提案人${id}` }],
  meetings: dates.map((meetingDate, index) => ({ id: `meeting-${id}-${index}`, meetingDate })),
});
test("parent view uses each proposal’s own latest meeting and preserves navigation order and proposers", () => {
  const parent = proposal("18579", ["2026-11-17T16:00:00Z"]);
  const child = proposal("18236", [
    "2026-10-01T00:00:00Z",
    "2026-11-16T16:00:00Z",
  ]);
  assert.deepEqual(formatMergedProposals([child], null, parent), [
    {
      id: "18579",
      date: "2026/11/18",
      proposers: "提案人18579",
      isParent: true,
    },
    {
      id: "18236",
      date: "2026/11/17",
      proposers: "提案人18236",
      isParent: false,
    },
  ]);
});
test("child view reads its parent date independently and never falls back to a fabricated date", () => {
  const parent = proposal("18579", ["2026-11-17T16:00:00Z"]);
  assert.deepEqual(formatMergedProposals([], parent, proposal("18236", [])), [
    {
      id: "18579",
      date: "2026/11/18",
      proposers: "提案人18579",
      isParent: true,
    },
  ]);
  for (const meetings of [
    undefined,
    null,
    [],
    [null, { meetingDate: null }, { meetingDate: "invalid" }],
  ]) {
    const items = formatMergedProposals([{ id: "child", meetings }], null, {
      id: "parent",
    });
    assert.deepEqual(
      items.map((x) => x.date),
      ["", ""]
    );
    assert.deepEqual(
      items.map((x) => x.id),
      ["parent", "child"]
    );
  }
  assert.deepEqual(formatMergedProposals([], null, { id: "single" }), []);
});
test("Taipei date is stable at UTC midnight boundaries regardless of viewer timezone", () => {
  for (const [input, expected] of [
    ["2026-11-17T15:59:59Z", "2026/11/17"],
    ["2026-11-17T16:00:00Z", "2026/11/18"],
    ["2026-11-18T00:00:00+08:00", "2026/11/18"],
    ["2026-11-18", "2026/11/18"],
    ["2026-12-31T16:00:00Z", "2027/01/01"],
  ])
    assert.equal(
      formatMergedProposals([proposal("child", [null, input, "bad"])], null, {
        id: "parent",
      })[1].date,
      expected
    );
});
test("real detail query supplies parent, child and current dates with newest-first ordering", async () => {
  const tree = ts.createSourceFile(
    "query.ts",
    fs.readFileSync("app/queries/proposal.queries.ts", "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  let query;
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(tree) === "graphql" &&
      node.arguments[0].text.includes("query GetProposalById(")
    )
      query = node.arguments[0].text;
    ts.forEachChild(node, visit);
  }
  visit(tree);
  const doc = parse(query);
  const fields =
    doc.definitions[0].selectionSet.selections[0].selectionSet.selections;
  for (const relation of ["mergedParentProposals", "mergedProposals"]) {
    const meeting = fields
      .find((x) => x.name.value === relation)
      .selectionSet.selections.find((x) => x.name.value === "meetings");
    assert.ok(
      meeting.selectionSet.selections.some(
        (x) => x.name.value === "meetingDate"
      )
    );
    assert.equal(
      meeting.arguments[0].value.values[0].fields[0].value.value,
      "desc"
    );
  }
  const schema = buildSchema(fs.readFileSync("schema.graphql", "utf8"));
  const parent = proposal("18579", ["2026-11-17T16:00:00Z"]);
  const child = proposal("18236", ["2026-11-16T16:00:00Z"]);
  const result = await graphql({
    schema,
    source: query,
    variableValues: { id: "18579" },
    rootValue: {
      proposals: [
        { ...parent, mergedParentProposals: parent, mergedProposals: [child] },
      ],
    },
  });
  assert.equal(result.errors, undefined);
  const data = result.data.proposals[0];
  assert.deepEqual(
    formatMergedProposals(
      data.mergedProposals,
      data.mergedParentProposals,
      data
    ).map((x) => x.date),
    ["2026/11/18", "2026/11/17"]
  );
});
