import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { chartCatalogPath, componentCatalog, root, site, type Language } from './content/index.ts';
import { buildPreviews } from './demos.ts';
import type { DemoLink } from './documents.ts';
import { checkLinks } from './viste/check.ts';
import { renderPage } from './viste/render.ts';
import { createSite, escapeHtml as h, localeRoot } from './viste/routes.ts';
import type { Locale, Page, Redirect } from './viste/types.ts';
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

const catalogs = new Map<Locale, Map<string, DemoLink>>();
const galleries: Page[] = [];
for (const page of context.pages) {
  if (page.kind === 'article' && page.article.path === chartCatalogPath) {
    galleries.push(page);
    continue;
  }
  const folder = page.href.slice(context.base.length);
  const { html, markdown, demoLinks } = renderPage(context, page);
  files.set(folder + 'index.md', markdown);
  files.set(folder + 'index.html', html);
  const catalog = catalogs.get(page.locale) ?? new Map<string, DemoLink>();
  for (const entry of demoLinks) {
    const previous = catalog.get(entry.key);
    if (!previous || (entry.preferred && !previous.preferred)) catalog.set(entry.key, entry);
  }
  catalogs.set(page.locale, catalog);
}

for (const page of galleries) {
  const folder = page.href.slice(context.base.length);
  const catalog = componentCatalog(page.locale.lang as Language);
  const components = new Map(catalog.map((item) => [item.path, item]));
  const covers = new Map(catalog.map((item) => [item.chartType, item.image]));
  const localeBase = context.base + localeRoot(page.locale);
  const cards = [...(catalogs.get(page.locale)?.values() ?? [])].flatMap((card) => {
    const component = components.get(card.href.slice(localeBase.length).split('#')[0]);
    const category = card.category === 'docs' ? component?.chartType ?? 'docs' : card.category;
    return category === 'docs' ? [] : [{
      ...card,
      category,
      image: card.image ?? component?.image ?? covers.get(category),
    }];
  }).sort((a, b) => Number(!a.image) - Number(!b.image));
  const { html, markdown } = renderPage(context, page, cards);
  files.set(folder + 'index.md', markdown);
  files.set(folder + 'index.html', html);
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
