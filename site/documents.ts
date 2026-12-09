import { dirname, posix } from 'node:path';
import type { Token } from 'marked';
import { layoutDemoCards, type DemoCaption } from './demo-layout.ts';
import { componentCatalog, demosByPath, docPath, readMarkdown, type Language } from './content/index.ts';
import { graphDemoId, redirectPreview, renderDemo, type DemoInput, type DemoPage } from './demos.ts';
import { GRAPH_USAGES } from './docs/components/demos/constants.ts';
import { renderGallery } from './viste/gallery.ts';
import { escapeHtml as h, localeRoot } from './viste/routes.ts';
import type { Labels, Page, SiteContext } from './viste/types.ts';

const attribute = (html: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(html)?.[1];
const resolveSource = (file: string, path: string) => path.startsWith('@/')
  ? path.slice(2)
  : posix.join(dirname(file), path);

export function prepareDocument(context: SiteContext, page: Extract<Page, { kind: 'article' }>, labels: Labels) {
  const { article, locale } = page;
  const language = locale.lang as Language;
  const index = new Map<string, string>();
  const embedded = new Map<string, string>();
  const cards = new Map<string, (caption: DemoCaption) => string>();
  const available = new Map(article.demos?.map((demo) => [demo.source, demo]));
  const isComponent = article.section === 'components';

  const embed = (html: string) => {
    const marker = `<div data-viste-demo="${embedded.size}"></div>`;
    embedded.set(marker, html);
    return marker;
  };
  const preview = (input: DemoInput, title: string, anchor?: string) => {
    if (!isComponent) return embed(renderDemo(input, title, labels, { href: page.href, anchor }));
    const matched = available.get(input.source);
    if (matched) available.delete(input.source);
    const location: DemoPage = {
      href: page.href, anchor: matched?.anchor ?? anchor,
      alias: matched && anchor !== matched.anchor ? anchor : undefined,
      preferred: Boolean(matched), card: true,
      description: demosByPath.get(input.source)?.description?.[language]?.trim(),
    };
    const marker = `<div data-demo-card="${cards.size}"></div>`;
    cards.set(marker, (caption) => renderDemo(input, title, labels, { ...location, caption }));
    return marker;
  };

  const read = (file: string): string => {
    const { text } = readMarkdown(file);
    // Unwrap the legacy band-scale diagram so the next runnable fence can open normally.
    const markdown = text.replace(/^```js\r?\n(^```plain\r?\n[\s\S]*?^```\r?\n)^```\r?$/m, '$1');
    return markdown.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$|<embed\b[^>]*>\s*<\/embed>|<Playground\b[^>]*>\s*<\/playground>|<code\s+src="[^"]+"[^>]*>[\s\S]*?<\/code>/gim, (tag) => {
      if (/^<embed\b/i.test(tag)) return '\n\n' + read(resolveSource(file, attribute(tag, 'src')!)) + '\n\n';
      let html: string;
      if (/^<Playground\b/i.test(tag)) {
        const path = attribute(tag, 'path');
        const source = 'examples' + (path === '/statistics/violin/demo/violin.js' ? '/statistics/violin/demo/basic.js' : path);
        const demo = demosByPath.get(source);
        if (!demo) throw new Error(`Unknown example ${source} in ${file}`);
        return '\n\n' + preview({ source }, demo.title[language], attribute(tag, 'rid')) + '\n\n';
      } else if (tag.startsWith('<code')) {
        const source = resolveSource(file, attribute(tag, 'src')!);
        const title = tag.slice(tag.indexOf('>') + 1, -'</code>'.length);
        if (source === 'docs/components/demos/components-list.tsx') {
          const categories = GRAPH_USAGES.filter(({ id }) => id !== 'all')
            .map(({ id, nameZh, nameEn }) => ({ id, label: language === 'zh' ? nameZh : nameEn }));
          const cards = componentCatalog(language).map(({ path, title, image, usage }) => ({
            title, image, category: usage.join(' '), href: context.base + localeRoot(locale) + path,
            tags: categories.filter(({ id }) => usage.includes(id)).map(({ label }) => label),
          }));
          redirectPreview({ source, component: true, language }, page.href);
          html = renderGallery(labels, categories, cards, language === 'zh' ? '没有符合所选分类的图表。' : 'No charts match the selected categories.');
        } else {
          return '\n\n' + preview({ source, component: true }, title, graphDemoId(source)) + '\n\n';
        }
      } else {
        const opening = /^(?:`{3,}|~{3,})(\w+)\s+\|\s+ob\b[^\n]*\n/.exec(tag);
        if (!opening) return tag;
        const code = tag.slice(opening[0].length, tag.lastIndexOf('\n') + 1);
        return '\n\n' + preview({ source: `example.${opening[1]}`, code }, '') + '\n\n';
      }
      return '\n\n' + embed(html) + '\n\n';
    });
  };

  const localPrefix = locale.prefix ? `/${locale.prefix}` : '';
  const link = (href: string) => {
    const cached = index.get(href);
    if (cached !== undefined) return cached;
    let result = href;
    if (href && !/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) {
      const [pathname, suffix] = /^([^?#]*)(.*)$/.exec(href)!.slice(1);
      if (pathname.endsWith('.md')) {
        const source = pathname.startsWith('/') ? `docs${pathname}` : resolveSource(article.source, pathname);
        result = localPrefix + '/' + docPath(source) + suffix;
      } else {
        const target = new URL(pathname, `https://site.invalid${page.href.slice(0, -1)}`).pathname;
        const unlocalized = target.replace(/^\/en(?=\/)/, '');
        const original = unlocalized.endsWith('/') ? unlocalized : unlocalized + '/';
        const normalized = original.replace(/^\/options\/plots\/core\//, '/options/plots/');
        const candidates = [normalized, docPath(normalized.slice(1, -1))].map((path) => path.startsWith('/') ? path : '/' + path);
        const explicitlyEnglish = pathname.startsWith('/en/');
        const chineseAnchor = /[\p{Script=Han}]/u.test(decodeURIComponent(suffix));
        const ordered = candidates.flatMap((path) => {
          if (explicitlyEnglish) return ['/en' + path];
          return chineseAnchor && localPrefix ? [path, localPrefix + path] : [localPrefix + path, path];
        });
        const existing = ordered.find((candidate) => context.pages.some((item) => item.href === candidate));
        const legacyPath = ordered.find((path) => context.redirects.has(path));
        if (existing) result = existing + suffix;
        else if (legacyPath) {
          const { href, fragments } = context.redirects.get(legacyPath)!;
          const fragment = suffix.startsWith('#') ? decodeURIComponent(suffix.slice(1)) : '';
          if (!fragment) result = href;
          else result = Object.hasOwn(fragments ?? {}, fragment) ? fragments![fragment] : legacyPath + suffix;
        } else if (!pathname.startsWith('/')) result = target + suffix;
      }
    }
    index.set(href, result);
    return result;
  };

  const html = (text: string) => {
    // Unwrap the legacy band-scale diagram so the next runnable fence can open normally.
    const markdown = text.replace(/^```js\r?\n(^```plain\r?\n[\s\S]*?^```\r?\n)^```\r?$/m, '$1');
    return markdown.replace(/<Badge\b[^>]*>/gi, (tag) => `<span class="doc-badge ${h(attribute(tag, 'type') ?? '')}">`)
      .replace(/<\/Badge>/gi, '</span>')
      .replace(/(?:href|src)="([^"]+)"/g, (value, href: string) => value.replace(href, () => h(link(href))));
  };

  const source = read(article.source).replace(/^更多示例详见\[[^\n\]]+\]\((\/examples#[^\n)]+)\)[ \t]*$/gm,
    (line, href: string) => link(href).startsWith(`${page.href}#example-`) ? '' : line,
  );
  const extra = [...available.values()].map((demo) => preview({ source: demo.source }, demo.title));
  const layout = cards.size ? (tokens: Token[]) => layoutDemoCards(tokens, cards, extra, labels.examples) : undefined;
  const renderCard = (marker: string, caption: DemoCaption) => cards.get(marker)!(caption);
  const expand = (html: string) => html.replace(/<div data-viste-demo="\d+"><\/div>/g, (marker) => embedded.get(marker) ?? marker);
  return { source, link, html, expand, layout, renderCard };
}
