const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { MemoryRouter } = require('react-router');
for (const extension of ['.ts', '.tsx']) require.extensions[extension] = (module, filename) => {
  const result = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }, fileName: filename,
  });
  module._compile(result.outputText, filename);
};
const { discussionEntries, safeSourceUrl, meetingLabel, excerptReadingInfo } = require('../app/budget-detail/discussion-data.ts');
const Discussions = require('../app/budget-detail/proposal-discussions.tsx').default;
const { buildReviewTimeline } = require('../app/budget-detail/review-timeline.ts');
const records = require('../app/budget-detail/fixtures/discussion-preview.json').discussions;
const render = (items, timelineData = []) => renderToStaticMarkup(React.createElement(MemoryRouter, null, React.createElement(Discussions, { records: items, timelineData })));
test('multiple meetings sort by actual Taipei meeting date and use the Meeting record URL', () => {
  const entries = discussionEntries([...records].reverse());
  assert.equal(entries[0].meeting.id, '195');
  assert.match(meetingLabel(entries[0]), /2026\/08\/06.*黨團協商/);
  const html = render([...records].reverse());
  assert.ok(html.indexOf('2026/08/06') < html.indexOf('2026/08/14'));
  assert.match(html, /ppg.ly.gov.tw\/ppg\/sittings\/2026080548\/details/);
  assert.equal((html.match(/<details/g) || []).length, 2);
  assert.equal((html.match(/<details open/g) || []).length, 1);
});
test('keeps excerpt order and explicit omission markers; never infers a pending outcome', () => {
  const html = render(records);
  const blocks = records[0].excerpt.blocks;
  assert.ok(html.indexOf(blocks[0].text) < html.indexOf('（中略）'));
  assert.ok(html.indexOf('（中略）') < html.indexOf(blocks[2].text));
  assert.match(html, /本次會議：保留/);
  assert.doesNotMatch(html, /本次會議：通過/);
});
test('absent, malformed and entirely removed discussions render no section', () => {
  for (const value of [undefined, [], null, {}, [{ meeting: {}, excerpt: { blocks: [{ type: 'omission', marker: '⋯⋯' }] } }]]) assert.equal(render(value), '');
});
test('escapes source text and refuses executable source URLs', () => {
  assert.equal(safeSourceUrl('javascript:alert(1)'), undefined);
  assert.equal(safeSourceUrl('//example.com'), undefined);
  const record = structuredClone(records[0]);
  record.meeting.meetingRecordUrl = 'javascript:alert(1)';
  record.excerpt.blocks[0].text = '<script>alert(1)</script>';
  const html = render([record]);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /href="javascript:/);
});

const stage = (id, date = '2026-08-05T16:00:00.000Z') => ({ id, date: '2026年8月6日', meetingDate: date, location: 'negotiation', title: '預算審議', description: '', meetingRecordUrl: 'https://example.com/meeting/' + id });
test('merges stage and excerpts by Meeting ID without duplicating the meeting', () => {
  const events = buildReviewTimeline([stage('195')], records);
  assert.equal(events.length, 2);
  assert.equal(events[0].excerpts.length, 1);
  const html = render(records, [stage('195')]);
  assert.equal((html.match(/<article/g) || []).length, 2);
  assert.equal((html.match(/data-meeting-id="195"/g) || []).length, 1);
  assert.match(html, /href="https:\/\/example.com\/meeting\/195"/);
});
test('keeps stages with no text and never merges different meetings on the same day', () => {
  const stages = [stage('195'), stage('196')];
  assert.equal(buildReviewTimeline(stages, records).length, 3);
  const html = render([], stages);
  assert.match(html, /審議過程/);
  assert.equal((html.match(/<article/g) || []).length, 2);
  assert.doesNotMatch(html, /<details/);
});
test('legacy missing, null or removed excerpts leave the original history intact', () => {
  const stages = [{ ...stage('195'), historicalProposalId: '10' }, { ...stage('196'), isUnfreeze: true }];
  const original = JSON.stringify(stages);
  for (const value of [undefined, null, [], [{ id: 'old', meeting: { id: '195' }, excerpt: null }], [{ id: 'removed', meeting: { id: '195' }, excerpt: { blocks: [{ type: 'omission', marker: '⋯⋯' }] } }]]) {
    const events = buildReviewTimeline(stages, value);
    assert.equal(events.length, 2);
    assert.equal(events[0].historicalProposalId, '10');
    assert.equal(events[1].isUnfreeze, true);
    assert.ok(events.every(event => event.excerpts.length === 0));
    assert.equal(JSON.stringify(stages), original);
  }
});
test('later imported excerpts fill missing meeting metadata without deleting legacy history', () => {
  const stages = [{ ...stage('195'), meetingDate: null, meetingRecordUrl: null, historicalProposalId: '10' }];
  const events = buildReviewTimeline(stages, [records[0]]);
  assert.equal(events.length, 1);
  assert.equal(events[0].excerpts.length, 1);
  assert.equal(events[0].historicalProposalId, '10');
  assert.equal(events[0].meetingRecordUrl, records[0].meeting.meetingRecordUrl);
  assert.equal(events[0].meetingDate, records[0].meeting.meetingDate);
});
test('keeps multiple excerpts, historical versions and unfreeze markers in one meeting', () => {
  const additional = structuredClone(records[0]); additional.id = 'another-case'; additional.caseNumber = '2';
  const stages = [{ ...stage('195'), historicalProposalId: '123' }, { ...stage('195'), isUnfreeze: true }];
  const events = buildReviewTimeline(stages, [records[0], additional]);
  assert.equal(events.length, 1);
  assert.equal(events[0].excerpts.length, 2);
  assert.equal(events[0].isUnfreeze, true);
  assert.equal(events[0].historicalProposalId, '123');
  const html = render([records[0], additional], stages);
  assert.match(html, /【解凍案】/);
  assert.match(html, /href="\/budget\/123"/);
  assert.equal((html.match(/<details/g) || []).length, 2);
});

test('case 181 defaults to a compact preview while retaining all 17 paragraphs and its original omission', () => {
  const long = require('../app/budget-detail/fixtures/discussion-long-preview.json').discussions;
  const entry = discussionEntries(long)[0], info = excerptReadingInfo(entry);
  assert.equal(info.paragraphCount, 17);
  assert.equal(info.isLong, true);
  assert.equal(info.previewText, entry.blocks.filter(block => block.type === 'paragraph').at(-1).text);
  const html = render(long);
  assert.doesNotMatch(html, /<details open/);
  assert.match(html, /展開完整討論（17 段）/);
  assert.match(html, /第181案、第182案、第183案、第184案/);
  assert.match(html, /（中略）/);
  assert.match(html, /收合討論 ↑/);
  for (const paragraph of entry.blocks.filter(block => block.type === 'paragraph')) {
    const escaped = renderToStaticMarkup(React.createElement('span', null, paragraph.text)).replace(/^<span>|<\/span>$/g, '');
    assert.ok(html.includes(escaped), 'source paragraph must remain intact');
  }
});
