import { absoluteHref, alternates, escapeHtml as h, linkHref, siteHref } from './routes.ts';
import type { Page, SiteContext } from './types.ts';

export function renderSeo(context: SiteContext, page: Page): string {
  const { site, url } = context;
  const title = page.kind === 'home' ? `${site.name} · ${page.title}` : `${page.title} · ${site.name}`;
  const canonical = absoluteHref(context, page.href);
  const image = (page.kind === 'article' && page.article.image) || site.socialImage;
  const translations = alternates(context, page);
  const defaultPage = translations.find((item) => !item.locale.prefix);
  const socialImage = url && image ? absoluteHref(context, siteHref(context, image.src)) : undefined;
  const breadcrumbs = context.pages
    .filter((item) => item.locale === page.locale && page.href.startsWith(item.href))
    .sort((a, b) => a.href.length - b.href.length);
  const data = page.kind === 'home'
    ? {
      '@type': 'WebSite', name: site.name, description: page.description, url: canonical, inLanguage: page.locale.lang,
      about: site.repository ? {
        '@type': 'SoftwareSourceCode',
        name: site.name,
        codeRepository: absoluteHref(context, linkHref(context, page.locale, site.repository)),
      } : undefined,
    }
    : { '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map(({ kind, title, href }, index) => ({
      '@type': 'ListItem', position: index + 1, name: kind === 'home' ? site.name : title, item: absoluteHref(context, href),
    })) };
  return `<title>${h(title)}</title>
<meta name="description" content="${h(page.description)}">
<meta name="robots" content="${url ? 'index, follow, max-image-preview:large' : 'noindex'}">
${url ? `<link rel="canonical" href="${h(canonical)}">
${translations.length > 1 ? translations.map((item) => `<link rel="alternate" hreflang="${h(item.locale.lang)}" href="${h(absoluteHref(context, item.href))}">`).join('\n') : ''}
${translations.length > 1 && defaultPage ? `<link rel="alternate" hreflang="x-default" href="${h(absoluteHref(context, defaultPage.href))}">` : ''}
<meta property="og:url" content="${h(canonical)}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c')}</script>` : ''}
<meta property="og:site_name" content="${h(site.name)}">
<meta property="og:type" content="${page.kind === 'article' ? 'article' : 'website'}">
<meta property="og:title" content="${h(title)}">
<meta property="og:description" content="${h(page.description)}">
${socialImage && image ? `<meta property="og:image" content="${h(socialImage)}">
<meta property="og:image:alt" content="${h(image.alt)}">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="twitter:card" content="summary">'}`;
}

export function discoveryFiles(context: SiteContext): Map<string, string> {
  const { site, base, url, pages } = context;
  const text = (value: string) => value.trim().replace(/\s+/g, ' ').replace(/[\\[\]]/g, '\\$&');
  const entry = (label: string, href: string, description: string) =>
    `- [${text(label)}](${absoluteHref(context, href)}): ${text(description)}`;
  const llms = [
    `# ${text(site.name)}`,
    `> ${text(site.locales[0].home.description)}`,
    ...site.locales.map((locale) => [
      `## ${text(locale.label)}`,
      ...pages.filter((page) => page.locale === locale).map((page) =>
        entry(page.title, page.href + (page.kind === 'gallery' ? '' : 'index.md'), page.description)),
    ].join('\n\n')),
  ].join('\n\n') + '\n';
  const robots = `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${absoluteHref(context, base + 'sitemap.xml')}\n` : ''}`;
  const files = new Map([['llms.txt', llms], ['robots.txt', robots]]);
  if (url) {
    const entries = pages.map((page) => `  <url><loc>${h(absoluteHref(context, page.href))}</loc></url>`);
    files.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
  }
  return files;
}
