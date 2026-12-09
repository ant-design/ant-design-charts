import type { Link, Locale, Page, Redirect, Site, SiteContext } from './types.ts';

export function createSite(site: Site): SiteContext {
  const url = site.siteUrl ? new URL(site.siteUrl) : undefined;
  if (url && (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash)) {
    throw new Error('siteUrl must be a public HTTP(S) URL with no credentials, query, or fragment.');
  }
  const base = url?.pathname.replace(/\/?$/, '/') ?? '/';
  const pages: Page[] = [];
  const redirects = new Map<string, Redirect>();
  const paths = new Set<string>();
  const languages = new Set<string>();
  if (site.locales[0].prefix !== '') throw new Error('The first locale must use an empty prefix.');
  for (const locale of site.locales) {
    if (!/^(?:[a-z0-9-]+)?$/.test(locale.prefix) || languages.has(locale.lang.toLowerCase())) {
      throw new Error(`Invalid locale prefix or repeated language: ${locale.lang}`);
    }
    languages.add(locale.lang.toLowerCase());
    const root = base + localeRoot(locale);
    const localized: Page[] = [
      { kind: 'home', id: 'home', href: root, locale, title: locale.home.title, description: locale.home.description },
    ];
    for (const [path, { href, fragments }] of Object.entries(locale.redirects ?? {})) {
      const redirect = {
        href: root + href,
        fragments: fragments && Object.fromEntries(Object.entries(fragments).map(([key, target]) => [key, root + target])),
      };
      redirects.set(root + path, redirect);
      if (!locale.prefix) redirects.set(root + 'zh/' + path, redirect);
    }
    for (const article of locale.articles) {
      if (!/^(?:[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\/)+$/.test(article.path)) {
        throw new Error(`Use a relative, trailing-slash path for the article: ${article.path}`);
      }
      localized.push({ ...article, kind: 'article', href: root + article.path, locale, article });
    }
    const ids = new Set<string>();
    for (const page of localized) {
      if (ids.has(page.id) || paths.has(page.href)) throw new Error(`Duplicate page ID or path: ${page.id} (${page.href})`);
      ids.add(page.id);
      paths.add(page.href);
      pages.push(page);
    }
  }
  return { site, url, base, pages, redirects };
}

export function localeRoot(locale: Locale): string {
  return locale.prefix ? locale.prefix + '/' : '';
}

export function siteHref(context: SiteContext, href: string): string {
  return href.startsWith('/') && !href.startsWith('//') ? context.base + href.slice(1) : href;
}

export function linkHref(context: SiteContext, locale: Locale, { href }: Link): string {
  if (/^(?:\/|#|[a-z][a-z0-9+.-]*:)/i.test(href)) return siteHref(context, href);
  return context.base + localeRoot(locale) + href.replace(/^\.\//, '');
}

export function alternates(context: SiteContext, page: Page): Page[] {
  return context.pages.filter((candidate) => candidate.id === page.id && candidate.kind === page.kind);
}

export function absoluteHref(context: SiteContext, href: string): string {
  return context.url ? new URL(href, context.url.origin).href : href;
}

export function escapeHtml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
