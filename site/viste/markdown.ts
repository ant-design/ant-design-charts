import GithubSlugger from 'github-slugger';
import { Marked, Renderer, TextRenderer, type Parser, type Token, type Tokens } from 'marked';
import type { DemoCaption, DemoCardToken } from '../demo-layout.ts';
import { createHighlighter } from 'shiki';
import { absoluteHref, escapeHtml, linkHref, localeRoot, siteHref } from './routes.ts';
import type { Labels, Link, Locale, SiteContext } from './types.ts';

const highlighter = await createHighlighter({
  themes: ['github-light', 'github-dark'],
  langs: ['bash', 'css', 'html', 'javascript', 'json', 'jsx', 'tsx', 'typescript', 'yaml'],
});
const languages = new Set<string>(highlighter.getLoadedLanguages());

export function renderCode(code: string, language: string, theme: 'github-light' | 'github-dark'): string {
  const lang = languages.has(language) ? language : 'text';
  return highlighter.codeToHtml(code, {
    lang,
    theme,
    transformers: [{ pre(node) {
      delete node.properties.style;
      node.properties.tabindex = 0;
    } }],
  });
}

export const markdownText = (value: string) => value.trim().replace(/\s+/g, ' ').replace(/[\\`*_\[\]<>]/g, '\\$&');

export function renderHomeMarkdown(context: SiteContext, locale: Locale): string {
  const { home } = locale;
  const { features } = home;
  const link = (item: Link) => {
    const href = linkHref(context, locale, item);
    const target = href.startsWith('#') ? context.base + localeRoot(locale) + href : href;
    return `[${markdownText(item.label)}](<${absoluteHref(context, target)}>)`;
  };
  const parts = [`# ${markdownText(context.site.name)} · ${markdownText(home.headline)}`, markdownText(home.description)];
  const destinations = [...home.actions, context.site.repository].flatMap((item) => item ? [`- ${link(item)}`] : []);
  parts.push(destinations.join('\n'));
  if (features?.cards.length) {
    parts.push(`## ${markdownText(features.title)}`, features.cards.map((item) =>
      `- ${item.href ? link({ label: item.title, href: item.href }) : markdownText(item.title)} — ${markdownText(item.description)}`).join('\n'));
  }
  return parts.join('\n\n') + '\n';
}

export function renderMarkdown(context: SiteContext, source: string, labels: Labels, transforms: {
  link: (href: string) => string;
  html: (text: string) => string;
  expand: (html: string) => string;
  layout?: (tokens: Token[]) => Token[];
  renderCard?: (marker: string, caption: DemoCaption) => string;
}) {
  const headings: { id: string; text: string; depth: number }[] = [];
  const slugger = new GithubSlugger();
  const textRenderer = new TextRenderer();
  const renderHeading = (parser: Parser, { depth, tokens }: Tokens.Heading, title?: string) => {
    const original = parser.parseInline(tokens, textRenderer);
    // Keep incoming links to the original Markdown heading working.
    const id = escapeHtml(slugger.slug(original));
    const level = Math.max(2, depth);
    const text = title ?? original;
    if (level <= 3) headings.push({ id, text, depth: level });
    return `<h${level} id="${id}">${title ? escapeHtml(title) : parser.parseInline(tokens)}<a class="heading-anchor" href="#${id}" aria-label="${escapeHtml(text)}">#</a></h${level}>\n`;
  };
  const markdown = new Marked({
    hooks: transforms.layout ? { processAllTokens: transforms.layout } : null,
    extensions: [{
      name: 'demoCard',
      level: 'block',
      childTokens: ['tokens'],
      renderer(token) {
        const { marker, tokens } = token as DemoCardToken;
        const [heading] = tokens;
        return transforms.renderCard!(marker, {
          heading: heading?.type === 'heading' ? (title) => renderHeading(this.parser, heading as Tokens.Heading, title) : undefined,
          notes: this.parser.parse(heading?.type === 'heading' ? tokens.slice(1) : tokens).trim(),
        });
      },
    }],
    walkTokens(token) {
      if (token.type === 'link' || token.type === 'image') token.href = siteHref(context, transforms.link(token.href));
    },
    renderer: {
      html: ({ text }) => transforms.html(text).replace(/<h([1-6])([^>]*)>([^<]+)<\/h\1>/g, (heading, level: string, attributes: string, title: string) =>
        /\bid=/.test(attributes) ? heading : `<h${level}${attributes} id="${escapeHtml(slugger.slug(title))}">${title}</h${level}>`),
      heading(token) {
        return renderHeading(this.parser, token);
      },
      table(token) {
        return `<div class="docs-table">${Renderer.prototype.table.call(this, token)}</div>\n`;
      },
      code({ text, lang }) {
        const language = lang?.split(/\s+/)[0] ?? 'text';
        return `<div class="docs-code">
  <div class="docs-code-toolbar"><span>${escapeHtml(language)}</span><button type="button" data-copy-code data-copied="${escapeHtml(labels.copied)}" hidden>${escapeHtml(labels.copy)}</button></div>
  ${renderCode(text, language, 'github-light')}
</div>\n`;
      },
    },
  });
  return { html: transforms.expand(markdown.parse(source, { async: false })), headings };
}
