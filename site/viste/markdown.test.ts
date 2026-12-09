import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { Lexer, type Tokens } from 'marked';
import { root, site } from '../content/index.ts';
import { renderPage } from './render.ts';
import { createSite } from './routes.ts';

const context = createSite(site);
const readSource = (source: string) => readFileSync(resolve(root, source), 'utf8').trimEnd();
const render = (href: string) => {
  const page = context.pages.find((item) => item.href === href);
  assert.ok(page, href);
  const { html, markdown } = renderPage(context, page);
  assert.doesNotMatch(markdown, /<(?:playground\b|embed\b|code\s+src=)|data-(?:demo-card|viste-demo)=/i);
  const previews = Lexer.lex(markdown).filter((token): token is Tokens.Code =>
    token.type === 'code' && /^playground\b/.test(token.lang ?? ''));
  return { html, markdown, previews };
};

test('chart docs export embedded and automatically listed examples exactly once', () => {
  const { html, markdown, previews } = render('/components/plots/line/');
  assert.match(html, /id="example-line-basic"/);
  assert.match(html, /id="line-basic"/);
  assert.match(markdown, /^## 配置项$/m);
  for (const name of ['basic', 'sketchy']) {
    const code = readSource(`examples/statistics/line/demo/${name}.js`);
    assert.equal(previews.filter(({ text, lang }) => text.trimEnd() === code && lang === 'playground').length, 1);
  }
});

test('localized embeds resolve legacy example aliases', () => {
  const { previews } = render('/en/components/plots/violin/');
  const code = readSource('examples/statistics/violin/demo/basic.js');
  assert.ok(previews.some(({ text }) => text.trimEnd() === code));
});

test('component-file examples retain their TSX source and render mode', () => {
  const { html, previews } = render('/en/components/graphs/flow-graph/');
  assert.match(html, /data-demo-component/);
  const code = readSource('docs/components/graphs-demos/flow-graph/default.tsx');
  assert.ok(previews.some(({ text, lang }) => text.trimEnd() === code && lang === 'playground tsx component'));
});

test('new inline playgrounds and legacy runnable fences still render as demos', () => {
  const { html, markdown, previews } = render('/options/plots/interaction/overview/');
  assert.equal(previews.length, 3);
  assert.equal([...html.matchAll(/data-demo-mount/g)].length, 3);
  assert.match(previews[0].text, /elementSelect/);
  assert.match(previews[1].text, /brushHistory/);
  assert.doesNotMatch(markdown, /\| ob\b/);
  assert.match(markdown, /^```js\nchart\.on\(/m);
});

test('the component gallery exports links, not the site widget source', () => {
  const { html, markdown, previews } = render('/components/overview/');
  assert.match(html, /data-component-gallery/);
  assert.match(markdown, /^- \[Line 折线图\]\(<[^>]*\/components\/plots\/line\/>\)/m);
  assert.equal(previews.length, 0);
});

test('options use the editable workbench but leave configuration snippets as code', () => {
  const { html, markdown, previews } = render('/options/plots/interaction/brush-highlight/');
  assert.equal(previews.length, 6);
  assert.equal([...html.matchAll(/data-demo-editor/g)].length, previews.length);
  assert.match(html, /id="example-brush-highlight-custom-handle"/);
  assert.match(markdown, /^```js\nchart\.emit\(/m);
});

test('the ordinal page renders a semantic table and the snippet without a nested fence', () => {
  const { html, markdown, previews } = render('/options/plots/scale/ordinal/');
  assert.match(html, /<div class="docs-table"><table>/);
  assert.match(html, /aria-current="page">ordinal<\/a>/);
  assert.match(markdown, /```js\nscale: \{/);
  assert.doesNotMatch(markdown, /```js\n```js/);
  assert.equal(previews.length, 3);
});
