const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const ts = require("typescript");
const { parse } = require("graphql");
require.extensions[".ts"] = (module, filename) => {
  module._compile(
    ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
    filename
  );
};
const {
  requestVisualizationProposals,
  VISUALIZATION_PAGE_SIZE,
} = require("../app/visualization/visualization-request.ts");
const rows = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id: String(i + 1),
    reductionAmount: i + 1,
  }));
const response = (proposals) =>
  new Response(JSON.stringify({ data: { proposals } }));
const where = { year: { year: { equals: 114 } }, result: { equals: "passed" } };

test("collects every page by stable ID cursor before returning complete totals", async () => {
  const dataset = rows(253),
    calls = [];
  const result = await requestVisualizationProposals(
    "https://example.com/graphql",
    "query",
    where,
    undefined,
    async (_, init) => {
      const { variables } = JSON.parse(init.body);
      calls.push(variables);
      assert.equal(variables.take, VISUALIZATION_PAGE_SIZE);
      const after = Number(variables.where.AND?.[1].id.gt ?? 0);
      return response(
        dataset.filter((row) => Number(row.id) > after).slice(0, variables.take)
      );
    }
  );
  assert.deepEqual(result.proposals, dataset);
  assert.equal(
    result.proposals.reduce((sum, p) => sum + p.reductionAmount, 0),
    32131
  );
  assert.equal(calls.length, 3);
  assert.deepEqual(calls[0].where, where);
  assert.deepEqual(calls[1].where, { AND: [where, { id: { gt: "100" } }] });
  assert.deepEqual(calls[2].where, { AND: [where, { id: { gt: "200" } }] });
  assert.equal(where.AND, undefined);
});
test("exact multiples finish with an empty page; an empty year is valid", async () => {
  let calls = 0;
  const result = await requestVisualizationProposals(
    "https://example.com",
    "query",
    where,
    undefined,
    async () => response(calls++ === 0 ? rows(100) : [])
  );
  assert.equal(result.proposals.length, 100);
  assert.equal(calls, 2);
  assert.deepEqual(
    await requestVisualizationProposals(
      "https://example.com",
      "query",
      where,
      undefined,
      async () => response([])
    ),
    { proposals: [] }
  );
});
test("a later HTTP or GraphQL failure never returns a partial first page", async () => {
  for (const failure of [
    () => new Response("unavailable", { status: 503 }),
    () =>
      new Response(
        JSON.stringify({
          data: { proposals: [] },
          errors: [{ message: "failed" }],
        })
      ),
    () => new Response(JSON.stringify({ data: {} })),
  ]) {
    let calls = 0;
    await assert.rejects(
      requestVisualizationProposals(
        "https://example.com",
        "query",
        where,
        undefined,
        async () => (++calls === 1 ? response(rows(100)) : failure())
      )
    );
    assert.equal(calls, 2);
  }
});
test("cancels the current request and stops pagination when the view changes", async () => {
  const controller = new AbortController();
  let calls = 0;
  await assert.rejects(
    requestVisualizationProposals(
      "https://example.com",
      "query",
      where,
      controller.signal,
      async (_, init) => {
        assert.equal(init.signal, controller.signal);
        calls++;
        controller.abort();
        return response(rows(100));
      }
    ),
    { name: "AbortError" }
  );
  assert.equal(calls, 1);
});
test("refuses a backend that repeats pages or ignores the requested limit", async () => {
  let calls = 0;
  await assert.rejects(
    requestVisualizationProposals(
      "https://example.com",
      "query",
      where,
      undefined,
      async () => {
        calls++;
        return response(rows(100));
      }
    ),
    /repeated/
  );
  assert.equal(calls, 2);
  await assert.rejects(
    requestVisualizationProposals(
      "https://example.com",
      "query",
      where,
      undefined,
      async () => response(rows(101))
    ),
    /limit/
  );
});
test("the real query bounds each page and orders by ID for cursor traversal", () => {
  const source = fs
    .readFileSync("app/queries/visualization.queries.ts", "utf8")
    .match(/graphql\(`([\s\S]*?)`\)/)[1];
  const operation = parse(source).definitions.find(
    (node) => node.kind === "OperationDefinition"
  );
  const proposals = operation.selectionSet.selections[0];
  const take = proposals.arguments.find((arg) => arg.name.value === "take");
  assert.equal(take.value.name.value, "take");
  const order = proposals.arguments.find((arg) => arg.name.value === "orderBy")
    .value.values[0].fields[0];
  assert.equal(order.name.value, "id");
  assert.equal(order.value.value, "asc");
  assert.ok(
    proposals.selectionSet.selections.some((node) => node.name?.value === "id")
  );
});
