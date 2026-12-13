const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const page = name => fs.readFileSync('dist/' + name + '.html', 'utf8');
const join = page('join');

test('video invitation and email draft agree on permission and address', () => {
  const href = join.match(/href="(mailto:[^"]+)"/)[1].replaceAll('&amp;', '&');
  const draft = new URL(href);
  const permission = join.match(/<blockquote>“(.+?)”<\/blockquote>/)[1];
  assert.match(permission, /train and evaluate/);
  assert.equal(draft.pathname, 'submit@starpeople.ai');
  assert.ok(draft.searchParams.get('body').startsWith(permission));
  assert.match(join, /one MP4 or MOV, up to 24 MB and 60 seconds/);
  assert.match(page('privacy'), /id="video-submissions"/);
});

test('station setup is separate and reachable from both entry points', () => {
  assert.doesNotMatch(join, /hardware-budget|\$7,307|setup\.js/);
  assert.match(page('index'), /href="join.html">Submit a video/);
  for (const html of [join, page('field-station')]) assert.match(html, /href="station-setup.html"/);
  const guide = page('station-setup');
  assert.match(guide, /id="setupPrompt"/);
  assert.match(guide, /src="setup.js"/);
  assert.match(guide, /href="join.html">contribute a video/);
});
