const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }, fileName: filename });
  module._compile(output.outputText, filename);
};
const { requestDiscussions } = require('../app/budget-detail/discussion-request.ts');
const call = (body, status = 200) => requestDiscussions('https://example.com/graphql', 'query OptionalDiscussions { proposalDiscussions { id } }', '10508', undefined, async () => new Response(JSON.stringify(body), { status }));
test('old API without the new field falls back for both GraphQL HTTP conventions', async () => {
  for (const status of [200, 400]) assert.deepEqual(await call({ errors: [{ message: 'Cannot query field "proposalDiscussions" on type "Query". Did you mean "proposals"?' }] }, status), { records: [], supported: false });
});
test('no imported discussions is a supported empty result, including nullable lists', async () => {
  for (const value of [[], null]) assert.deepEqual(await call({ data: { proposalDiscussions: value } }), { records: [], supported: true });
});
test('newly imported discussions are returned without changing the original proposal response', async () => {
  const record = { id: '1', excerpt: { blocks: [] } };
  assert.deepEqual(await call({ data: { proposalDiscussions: [record] } }), { records: [record], supported: true });
});
test('unexpected failures remain errors in the optional request, rather than masquerading as empty data', async () => {
  await assert.rejects(call({ errors: [{ message: 'Database unavailable' }] }, 500));
  await assert.rejects(call({ data: {} }));
  await assert.rejects(call({ data: { proposalDiscussions: 'invalid' } }));
  await assert.rejects(call({ errors: [{ message: 'Cannot query field "anotherField" on type "Query".' }] }, 400));
});
test('the optional request forwards cancellation and only sends the proposal ID', async () => {
  const controller = new AbortController();
  let captured;
  await requestDiscussions('https://example.com/graphql', 'query Example', '10508', controller.signal, async (url, init) => {
    captured = { url, init }; return new Response(JSON.stringify({ data: { proposalDiscussions: [] } }));
  });
  assert.equal(captured.init.signal, controller.signal);
  assert.deepEqual(JSON.parse(captured.init.body).variables, { id: '10508' });
});
