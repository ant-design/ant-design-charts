import { posix } from 'node:path';
import { chartCatalogPath, exampleCategories, type Language } from '../content/index.ts';
import { prepareDocument, type DemoLink } from '../documents.ts';
import { renderGroupedGallery, type GalleryCard } from './gallery.ts';
import { markdownText, renderHomeMarkdown, renderMarkdown } from './markdown.ts';
import { alternates, escapeHtml as h, linkHref, localeRoot, siteHref } from './routes.ts';
import { renderSeo } from './seo.ts';
import type { Card, Image, Labels, Link, Page, SiteContext } from './types.ts';

const english: Labels = {
  home: 'Home', skip: 'Skip to content', navigation: 'Main navigation', menu: 'Menu', languages: 'Languages',
  source: 'Markdown source', onThisPage: 'On this page', browse: 'Browse pages', copy: 'Copy', copied: 'Copied',
  copyPage: 'Copy page', previous: 'Previous', next: 'Next', all: 'All', categories: 'Example categories',
  examples: 'Examples', demoSource: 'View code', demoNotes: 'Example notes', hideDemoSource: 'Hide code', preview: 'Chart preview', runDemo: 'Run', demoWide: 'Wide view', demoExitWide: 'Exit wide view', codeEditor: 'Code editor', search: 'Search', close: 'Close',
};
const globe = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
const github = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.36-1.18-3.36-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.59 9.59 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';

const homeDiagrams = [
  ['plot', 200, 124], ['ring', 108, 86], ['network', 166, 112], ['map', 178, 112],
] as const;

export function renderPage(context: SiteContext, page: Page, galleryCards: GalleryCard[] = []) {
  const { site, base } = context;
  const { locale } = page;
  const t = { ...english, ...locale.labels };
  const { home } = locale;
  const root = base + localeRoot(locale);
  const href = (link: Link) => h(linkHref(context, locale, link));
  const publicHref = (path: string) => h(path.startsWith('/') && !path.startsWith('//')
    ? posix.relative(page.href, siteHref(context, path)) : path);
  const link = (item: Link, className = '', current = false) =>
    `<a href="${href(item)}"${className ? ` class="${className}"` : ''}${current ? ' aria-current="page"' : ''}>${h(item.label)}</a>`;
  const image = (item: Image, lazy = true) =>
    `<img src="${publicHref(item.src)}" alt="${h(item.alt)}" width="${item.width}" height="${item.height}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  const heading = (text: string, id: string) => `<h2 id="${id}" class="section-title">${h(text)}</h2>`;
  const brand = `<a class="brand" href="${h(root)}">${site.logo ? image(site.logo, false) : ''}${h(site.name)}</a>`;
  const nav = locale.navigation.map((item) => {
    const section = page.kind === 'article' ? page.article.section : '';
    return link(item, '', item.section === section);
  }).join('');
  const translations = alternates(context, page).filter((item) => item !== page);
  const languages = translations.map((item) => `<a href="${h(item.href)}" lang="${h(item.locale.lang)}" hreflang="${h(item.locale.lang)}">${h(item.locale.label)}</a>`).join('');
  const translation = translations[0];
  const languageNav = translations.length === 1
    ? `<a class="header-icon" data-language href="${h(translation.href)}" lang="${h(translation.locale.lang)}" hreflang="${h(translation.locale.lang)}" aria-label="${h(translation.locale.label)}" title="${h(translation.locale.label)}">${globe}</a>`
    : translations.length ? `<details class="language-menu"><summary class="header-icon" aria-label="${h(t.languages)}">${globe}</summary><nav aria-label="${h(t.languages)}">${languages}</nav></details>` : '';
  const repo = site.repository;
  const header = `<a class="skip-link" href="#main">${h(t.skip)}</a>
<header class="site-header">
  <div class="header-inner container">
    ${brand}
    <nav class="desktop-nav" aria-label="${h(t.navigation)}">${nav}</nav>
    <div class="header-actions">
      <button class="header-icon search-toggle" type="button" data-search-toggle hidden>${h(t.search)}</button>
      ${languageNav}
      ${repo?.href.startsWith('https://github.com/') ? `<a class="header-icon" href="${href(repo)}" aria-label="${h(repo.label)}" title="${h(repo.label)}">${github}</a>` : repo ? link(repo) : ''}
      <details class="mobile-nav"><summary class="header-icon" aria-label="${h(t.menu)}"><span aria-hidden="true"></span></summary><nav aria-label="${h(t.navigation)}">${nav}</nav></details>
    </div>
  </div>
</header>`;
  const footer = `<footer class="site-footer"><div class="container">
  <div class="footer-grid">
    <div>${brand}</div>
    ${(locale.footer ?? []).map((group) => `<nav aria-label="${h(group.title)}"><h2>${h(group.title)}</h2><ul>${group.links.map((item) => `<li>${link(item)}</li>`).join('')}</ul></nav>`).join('')}
  </div>
  <div class="footer-bottom"><a href="${publicHref('/llms.txt')}">llms.txt</a>${repo ? link(repo) : ''}</div>
</div></footer>`;
  const feature = (item: Card) => `<article class="feature-card">
  <div><h3>${item.href ? link({ label: item.title, href: item.href }) : h(item.title)}</h3><p>${h(item.description)}</p></div>
  ${item.image ? image(item.image) : ''}
</article>`;
  let body: string;
  let markdown: string;
  let demoLinks: DemoLink[] = [];
  if (page.kind === 'home') {
    markdown = renderHomeMarkdown(context, locale);
    body = `<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-content container">
      <div class="hero-brandline">
        <h1 id="hero-title">${h(site.name)}</h1>
        ${home.tagline ? `<p class="hero-tagline">${h(home.tagline)}</p>` : ''}
      </div>
      <p class="hero-headline">${h(home.headline)}</p>
      <p class="hero-description">${h(home.description)}</p>
      <div class="hero-actions">${home.actions.map((item, index) => item ? link(item, index ? 'button' : 'button primary') : '').join('')}</div>
    </div>
    <div class="hero-stage" aria-hidden="true">
      ${homeDiagrams.map(([name, width, height]) => `<img class="hero-diagram hero-diagram-${name}" src="${publicHref(`/brand/home-${name}.svg`)}" alt="" width="${width}" height="${height}">`).join('')}
      ${home.artwork ? `<div class="hero-art">${image(home.artwork, false)}</div>` : ''}
    </div>
  </section>
  ${home.features?.cards.length ? `<section class="container features" aria-labelledby="features">
    ${heading(home.features.title, 'features')}
    <div class="feature-grid">${home.features.cards.map(feature).join('')}</div>
  </section>` : ''}
</main>`;
  } else {
    const { article } = page;
    const isCatalog = article.path === chartCatalogPath;
    let description = page.description;
    let rendered: ReturnType<typeof renderMarkdown>;
    if (isCatalog) {
      const represented = new Set(galleryCards.map(({ category }) => category));
      const categories = exampleCategories(locale.lang as Language).filter(({ id }) => represented.has(id));
      const count = (family: string) => categories.filter((category) => category.family === family).length;
      const countLabel = (family: string, name: string) => {
        const total = count(family);
        return `${total} ${name} type${total === 1 ? '' : 's'}`;
      };
      description = locale.lang === 'zh'
        ? `收录 ${count('plots')} 种统计图表、${count('graphs')} 种关系图和 ${count('maps')} 种地图。`
        : `Explore ${countLabel('plots', 'statistical chart')}, ${countLabel('graphs', 'relation graph')}, and ${countLabel('maps', 'map')}.`;
      rendered = { html: renderGroupedGallery(categories, galleryCards), headings: [] };
      markdown = [`# ${markdownText(page.title)}`, `\n${markdownText(description)}`, ...categories.flatMap(({ id, label }) => [
        `\n## ${markdownText(label)}\n`,
        ...galleryCards.filter(({ category }) => category === id).map(({ title, href }) =>
          `- [${markdownText(title)}](<${href}>)`),
      ])].join('\n') + '\n';
    } else {
      const document = prepareDocument(context, page, t);
      markdown = document.markdown;
      demoLinks = document.demoLinks;
      rendered = renderMarkdown(context, document.source, t, document);
    }
    const groups = new Map<string, Page[]>();
    const siblings: Page[] = [];
    for (const item of context.pages) {
      if (item.kind !== 'article' || item.locale !== locale || item.article.section !== article.section || (item.article.kind === 'page' && item !== page)) continue;
      siblings.push(item);
      const group = item.article.group ?? '';
      groups.set(group, [...(groups.get(group) ?? []), item]);
    }
    const contents = (article.showToc === false ? [] : rendered.headings).map(({ id, text, depth }) =>
      `<a href="#${id}"${depth === 3 ? ' class="nested"' : ''}>${h(text)}</a>`).join('');
    const position = siblings.indexOf(page);
    const pagination = [[siblings[position - 1], t.previous], [siblings[position + 1], t.next]] as const;
    const chapterHome = locale.navigation.find((item) => item.section === article.section);
    const isComponentSection = article.section === 'components';
    const sidebarHeading = chapterHome && (isComponentSection
      ? `<p class="chapter-section-title">${h(chapterHome.label)}</p>`
      : `<a class="chapter-home" href="${href(chapterHome)}"><span class="chapter-icon" aria-hidden="true"></span> ${h(chapterHome.label)}</a>`);
    body = `<div class="container docs-layout">
  <aside class="chapter-sidebar${isComponentSection ? ' component-sidebar' : ''}">
    ${sidebarHeading ?? ''}
    <details open data-chapters><summary>${h(t.browse)} <span class="chapter-current">${h(page.title)}</span></summary>
      <nav aria-label="${h(isComponentSection && chapterHome ? chapterHome.label : t.browse)}">${[...groups.entries()].map(([group, items], index) => {
        const chapterLinks = items.map((item) => `<a href="${h(item.href)}"${item === page ? ' aria-current="page"' : ''}>${h(item.title)}</a>`).join('');
        if (isComponentSection && group) return `<div class="chapter-group" role="group" aria-labelledby="chapter-group-${index}">
          <p id="chapter-group-${index}">${h(group)}</p>
          <div class="chapter-links">${chapterLinks}</div>
        </div>`;
        return `<div class="chapter-group">
          ${group ? `<p>${h(group)}</p>` : ''}
          ${chapterLinks}
        </div>`;
      }).join('')}</nav>
    </details>
  </aside>
  <main class="doc-main" id="main">
    <div class="doc-toolbar">
      ${article.group ? `<span class="doc-group">${h(article.group)}</span>` : ''}
      <div class="doc-actions"><a href="index.md">${h(t.source)}</a><button type="button" data-copy-markdown data-copied="${h(t.copied)}" hidden>${h(t.copyPage)}</button></div>
    </div>
    <h1>${h(page.title)}</h1>
    ${description ? `<p class="doc-description">${h(description)}</p>` : ''}
    ${contents ? `<details class="inline-toc"><summary>${h(t.onThisPage)}</summary><nav aria-label="${h(t.onThisPage)}">${contents}</nav></details>` : ''}
    ${isCatalog ? rendered.html : rendered.html.trim() ? `<article class="prose">${rendered.html}</article>` : ''}
    ${siblings.length > 1 ? `<nav class="doc-pagination" aria-label="${h(t.browse)}">${pagination.map(([item, label]) =>
      item ? `<a href="${h(item.href)}"><span>${h(label)}</span><strong>${h(item.title)}</strong></a>` : '<span></span>').join('')}</nav>` : ''}
  </main>
  ${contents ? `<aside class="page-toc"><nav aria-label="${h(t.onThisPage)}"><p>${h(t.onThisPage)}</p>${contents}</nav></aside>` : ''}
</div>`;
  }

  const { googleAnalyticsId } = site;
  const analytics = googleAnalyticsId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAnalyticsId)}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', ${JSON.stringify(googleAnalyticsId).replaceAll('<', '\\u003c')});
</script>` : '';
  const html = `<!doctype html>
<html lang="${h(locale.lang)}" class="${page.kind === 'home' ? 'home-page' : 'inner-page'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${renderSeo(context, page)}
${analytics}
<link rel="alternate" type="text/markdown" href="index.md">
<link rel="stylesheet" href="${publicHref('/theme.css')}">
<link rel="stylesheet" href="${publicHref('/site.css')}">
<link rel="stylesheet" href="${publicHref('/charts.css')}">
<script type="module" src="${publicHref('/site.js')}"></script>
<script type="module" src="${publicHref('/charts.js')}"></script>
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"selector_matches":".site-header nav a, .chapter-sidebar a, .doc-pagination a, .gallery-card > a"}]},"eagerness":"moderate"}]}</script>
${site.logo ? `<link rel="icon" href="${publicHref(site.logo.src)}">` : ''}
</head>
<body>
${header}
${body}
${footer}
${demoLinks.length ? `<dialog class="demo-dialog" data-demo-dialog aria-label="${h(t.demoWide)}">
  <form method="dialog"><button type="submit" autofocus title="${h(t.demoExitWide)} (Esc)" aria-label="${h(t.demoExitWide)}">&#215;</button></form>
  <div data-demo-dialog-body></div>
</dialog>` : ''}
<dialog class="search-dialog" data-search data-index="${publicHref('/' + localeRoot(locale) + 'search.json')}">
  <form method="dialog"><button aria-label="${h(t.close)}">×</button></form>
  <label>${h(t.search)}<input type="search" data-search-input autofocus></label>
  <ul data-search-results></ul>
</dialog>
</body>
</html>\n`;
  return { html, markdown, demoLinks };
}
