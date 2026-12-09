import { dirname, extname, posix } from 'node:path';
import type { Token } from 'marked';
import { layoutDemoCards, type DemoCaption } from './demo-layout.ts';
import { componentCatalog, demosByPath, docPath, graphDemosByPath, readMarkdown, type Language } from './content/index.ts';
import { graphDemoId, readDemoSource, redirectPreview, renderDemo, type DemoInput, type DemoPage } from './demos.ts';
import { GRAPH_USAGES } from './docs/components/demos/constants.ts';
import { renderGallery, type GalleryCard } from './viste/gallery.ts';
import { markdownText } from './viste/markdown.ts';
import { absoluteHref, escapeHtml as h, localeRoot } from './viste/routes.ts';
import type { Labels, Page, SiteContext } from './viste/types.ts';

const attribute = (html: string, name: string) => new RegExp(`\\b${name}="([^"]*)"`).exec(html)?.[1];
const resolveSource = (file: string, path: string) => path.startsWith('@/')
  ? path.slice(2)
  : posix.join(dirname(file), path);

export type DemoLink = GalleryCard & { key: string; preferred: boolean };

function demoMarkdown(input: DemoInput, title: string, description?: string) {
  const code = readDemoSource(input);
  const extension = extname(input.source).slice(1);
  let length = 3;
  for (const [ticks] of code.matchAll(/`{3,}/g)) length = Math.max(length, ticks.length + 1);
  const fence = '`'.repeat(length);
  const info = ['playground', extension === 'js' ? '' : extension, input.component ? 'component' : ''].filter(Boolean).join(' ');
  return [title && `**${markdownText(title)}**`, description && markdownText(description),
    `${fence}${info}\n${code}${code.endsWith('\n') ? '' : '\n'}${fence}`,
  ].filter(Boolean).join('\n\n');
}

export function prepareDocument(context: SiteContext, page: Extract<Page, { kind: 'article' }>, labels: Labels) {
  const { article, locale } = page;
  const language = locale.lang as Language;
  const index = new Map<string, string>();
  const embedded = new Map<string, string>();
  const cards = new Map<string, (caption: DemoCaption) => string>();
  const markdownBlocks = new Map<string, string>();
  const demoLinks: DemoLink[] = [];
  const available = new Map(article.demos?.map((demo) => [demo.source, demo]));
  const isComponent = article.section === 'components';

  const embed = (html: string, markdown: string) => {
    const marker = `<div data-viste-demo="${embedded.size}"></div>`;
    embedded.set(marker, html);
    markdownBlocks.set(marker, markdown);
    return marker;
  };
  const preview = (input: DemoInput, title: string, anchor?: string, description?: string) => {
    const copy = demosByPath.get(input.source) ?? graphDemosByPath.get(input.source);
    const demoTitle = copy?.title[language] ?? title;
    const summary = copy?.description[language] ?? description;
    const markdown = demoMarkdown(input, demoTitle, summary);
    const matched = available.get(input.source);
    if (matched) available.delete(input.source);
    const id = matched?.anchor ?? anchor ?? `example-inline-${demoLinks.length + 1}`;
    demoLinks.push({
      key: input.code ?? input.source,
      title: demoTitle || `${page.title} ${demoLinks.length + 1}`,
      href: `${page.href}#${id}`,
      category: copy?.category ?? 'docs',
      image: copy?.screenshot,
      tags: [page.title],
      preferred: Boolean(matched),
    });
    if (!isComponent) return embed(renderDemo(input, demoTitle, labels, { href: page.href, anchor: id }), markdown);
    const location: DemoPage = {
      href: page.href, anchor: id,
      alias: matched && anchor !== matched.anchor ? anchor : undefined,
      preferred: Boolean(matched), card: true,
      description: summary,
    };
    const marker = `<div data-demo-card="${cards.size}"></div>`;
    cards.set(marker, (caption) => renderDemo(input, demoTitle, labels, { ...location, caption }));
    markdownBlocks.set(marker, markdown);
    return marker;
  };
  const referencedDemo = (path: string, file: string, anchor?: string) => {
    const source = 'examples' + (path === '/statistics/violin/demo/violin.js' ? '/statistics/violin/demo/basic.js' : path);
    const demo = demosByPath.get(source);
    if (!demo) throw new Error(`Unknown example ${source} in ${file}`);
    return preview({ source }, demo.title[language], anchor);
  };

  const read = (file: string): string => {
    const { text } = readMarkdown(file);
    return text.replace(/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$|<embed\b[^>]*>\s*<\/embed>|<Playground\b[^>]*>\s*<\/playground>|<code\s+src="[^"]+"[^>]*>[\s\S]*?<\/code>/gim, (tag) => {
      if (/^<embed\b/i.test(tag)) return '\n\n' + read(resolveSource(file, attribute(tag, 'src')!)) + '\n\n';
      if (/^<Playground\b/i.test(tag)) {
        return '\n\n' + referencedDemo(attribute(tag, 'path')!, file, attribute(tag, 'rid')) + '\n\n';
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
          const html = renderGallery(labels, categories, cards, language === 'zh' ? '没有符合所选分类的图表。' : 'No charts match the selected categories.');
          const links = cards.map((card) => `- [${markdownText(card.title)}](<${absoluteHref(context, card.href)}>)`).join('\n');
          return '\n\n' + embed(html, links) + '\n\n';
        } else {
          return '\n\n' + preview({ source, component: true }, title, graphDemoId(source)) + '\n\n';
        }
      } else {
        const opening = /^(?:`{3,}|~{3,})(?:playground\b([^\r\n]*)|(\w+)[ \t]+\|[ \t]+ob\b([^\r\n]*))\r?\n/.exec(tag);
        if (!opening) return tag;
        const [, playgroundInfo, legacyExtension, legacyInfo] = opening;
        const info = playgroundInfo ?? legacyInfo;
        const path = playgroundInfo !== undefined && attribute(info, 'path');
        const anchor = attribute(info, 'rid');
        if (path) return '\n\n' + referencedDemo(path, file, anchor) + '\n\n';
        const [, extension, component] = /^\s*(?:(js|jsx|ts|tsx)\b)?\s*(component\b)?/.exec(info)!;
        const code = tag.slice(opening[0].length, tag.lastIndexOf('\n') + 1);
        const input = { source: `example.${legacyExtension ?? extension ?? 'js'}`, code, component: component ? true : undefined };
        return '\n\n' + preview(input, attribute(info, 'title') ?? '', anchor, attribute(info, 'description')) + '\n\n';
      }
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
    return text.replace(/<Badge\b[^>]*>/gi, (tag) => `<span class="doc-badge ${h(attribute(tag, 'type') ?? '')}">`)
      .replace(/<\/Badge>/gi, '</span>')
      .replace(/(?:href|src)="([^"]+)"/g, (value, href: string) => value.replace(href, () => h(link(href))));
  };

  const source = read(article.source).replace(/^更多示例详见\[[^\n\]]+\]\((\/examples#[^\n)]+)\)[ \t]*$/gm,
    (line, href: string) => link(href).startsWith(`${page.href}#example-`) ? '' : line,
  );
  const extraHeading = cards.size ? (language === 'zh' ? '更多示例' : 'More examples') : labels.examples;
  const extra = [...available.values()].map((demo) => preview({ source: demo.source }, demo.title));
  const markdown = [`# ${markdownText(page.title)}`, source.trim(), ...(extra.length ? [`## ${extraHeading}`, ...extra] : [])]
    .filter(Boolean).join('\n\n')
    .replace(/^<div data-(?:viste-demo|demo-card)="\d+"><\/div>$/gm, (marker) => markdownBlocks.get(marker) ?? marker) + '\n';
  const layout = cards.size ? (tokens: Token[]) => layoutDemoCards(tokens, cards, extra, labels.examples) : undefined;
  const renderCard = (marker: string, caption: DemoCaption) => cards.get(marker)!(caption);
  const expand = (html: string) => html.replace(/<div data-viste-demo="\d+"><\/div>/g, (marker) => embedded.get(marker) ?? marker);
  return { source, markdown, demoLinks, link, html, expand, layout, renderCard };
}
