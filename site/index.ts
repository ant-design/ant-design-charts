import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { readMarkdown, root, site } from './content/index.ts';
import { buildPreviews } from './demos.ts';
import { checkLinks } from './viste/check.ts';
import { renderHomeMarkdown } from './viste/markdown.ts';
import { renderPage } from './viste/render.ts';
import { createSite, escapeHtml as h } from './viste/routes.ts';
import type { Redirect } from './viste/types.ts';
import { discoveryFiles } from './viste/seo.ts';

const context = createSite(site);
const files = discoveryFiles(context);
const output = resolve(root, 'dist');
const publicDir = resolve(root, 'static');
const alias = (href: string, fragments?: Redirect['fragments']) => `<!doctype html><html lang="zh"><head><meta charset="utf-8">
  <meta name="robots" content="noindex"><link rel="canonical" href="${h(site.siteUrl + href)}">
  <script>const fragments = ${JSON.stringify(fragments ?? null).replaceAll('<', '\\u003c')};
  const fragment = location.hash.slice(1);
  const match = fragments && Object.hasOwn(fragments, fragment) ? fragments[fragment] : undefined;
  const destination = new URL(match ?? ${JSON.stringify(href).replaceAll('<', '\\u003c')}, location.href);
  destination.search = location.search;
  if (!fragments && !destination.hash) destination.hash = location.hash;
  location.replace(destination);</script>
  <meta http-equiv="refresh" content="0;url=${h(href)}">
  <title>Ant Design Charts</title></head><body><a href="${h(href)}">Ant Design Charts</a></body></html>\n`;

for (const page of context.pages) {
  const folder = page.href.slice(context.base.length);
  if (page.kind === 'home') files.set(folder + 'index.md', renderHomeMarkdown(context, page.locale));
  if (page.kind === 'article') {
    const { text } = readMarkdown(page.article.source);
    files.set(folder + 'index.md', `# ${page.title}\n\n${text.trim()}\n`);
  }
  files.set(folder + 'index.html', renderPage(context, page));
}

for (const [path, { href, fragments }] of context.redirects) {
  files.set(path.slice(context.base.length) + 'index.html', alias(href, fragments));
}

for (const locale of site.locales) {
  const entries = context.pages.filter((page) => page.locale === locale).flatMap((page) => [
    { title: page.title, href: page.href, detail: page.kind === 'article' ? page.article.group : undefined },
    ...(page.kind === 'article' ? (page.article.demos ?? []).map((demo) => ({
      title: demo.title, href: page.href + '#' + demo.anchor, detail: page.title,
    })) : []),
  ]);
  files.set((locale.prefix ? locale.prefix + '/' : '') + 'search.json', JSON.stringify(entries));
}

files.set('zh/index.html', alias('/'));
files.set('404.html', `<!doctype html><html lang="zh"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex"><title>404 · Ant Design Charts</title>
  <link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/site.css"></head>
  <body><main class="container gallery"><h1>404</h1><p>页面未找到 / Page not found</p>
  <a href="/">Ant Design Charts</a></main></body></html>\n`);

await buildPreviews(files, alias);
const brokenLinks = await checkLinks(context, files, publicDir);
const linkReport = resolve(root, 'dead-links-report.log');
if (brokenLinks.length) {
  await writeFile(linkReport, brokenLinks.join('\n') + '\n');
  console.warn(`${brokenLinks.length} unresolved documentation links. See site/dead-links-report.log.`);
} else {
  await rm(linkReport, { force: true });
}
await rm(output, { recursive: true, force: true });
await cp(publicDir, output, { recursive: true });
await mkdir(resolve(output, 'fonts'), { recursive: true });
for (const family of ['dm-sans', 'jetbrains-mono']) {
  const font = `${family}-latin-wght-normal.woff2`;
  const packageName = `@fontsource-variable/${family}`;
  await cp(new URL(import.meta.resolve(`${packageName}/files/${font}`)), resolve(output, 'fonts', font));
  await cp(new URL(import.meta.resolve(`${packageName}/LICENSE`)), resolve(output, 'fonts', `${family}-LICENSE.txt`));
}
await Promise.all([...files].map(async ([file, contents]) => {
  const path = resolve(output, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents);
}));
console.log(`Built ${context.pages.length} localized pages at site/dist/.`);
