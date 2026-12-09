import type { Token, Tokens } from 'marked';

export interface DemoCaption {
  heading?: (title?: string) => string;
  notes: string;
}

export interface DemoCardToken extends Tokens.Generic {
  type: 'demoCard';
  marker: string;
  tokens: Token[];
}

export const htmlToken = (text: string): Tokens.HTML => ({ type: 'html', text, raw: text, block: true, pre: false });

const exampleHeading = /^(?:代码演示|示例|Examples?|Code Examples?)$/i;

export function layoutDemoCards(tokens: Token[], markers: ReadonlyMap<string, unknown>, extra: string[], heading: string) {
  if (extra.length) {
    const section = tokens.findIndex((token) => token.type === 'heading' && token.depth === 2 && exampleHeading.test(token.text));
    const end = tokens.findIndex((token, index) => index > section && token.type === 'heading' && token.depth <= 2);
    const additional: Token[] = extra.map(htmlToken);
    if (section === -1) {
      additional.unshift({ type: 'heading', raw: heading, text: heading, depth: 2, tokens: [{ type: 'text', raw: heading, text: heading }] });
    }
    tokens.splice(section !== -1 && end !== -1 ? end : tokens.length, 0, ...additional);
  }

  const result: Token[] = [];
  let gridOpen = false;
  const closeGrid = () => {
    if (gridOpen) result.push(htmlToken('</div>'));
    gridOpen = false;
  };
  const writeText = (content: Token[]) => {
    if (content.every(({ type }) => type === 'space')) return;
    closeGrid();
    result.push(...content);
  };
  let start = 0;
  for (let end = 1; end <= tokens.length; end++) {
    if (end < tokens.length && tokens[end].type !== 'heading') continue;
    const section = tokens.slice(start, end);
    start = end;
    let cursor = 0;
    for (const [index, token] of section.entries()) {
      if (token.type !== 'html' || !markers.has(token.text.trim())) continue;
      let caption = section.slice(cursor, index);
      const first = caption[0];
      if (first?.type !== 'heading' || first.depth <= 2 || exampleHeading.test(first.text)) {
        writeText(caption);
        caption = [];
      }
      if (!gridOpen) result.push(htmlToken('<div class="component-demo-grid">'));
      gridOpen = true;
      const card: DemoCardToken = { type: 'demoCard', raw: token.raw, marker: token.text.trim(), tokens: caption };
      result.push(card);
      cursor = index + 1;
    }
    writeText(section.slice(cursor));
  }
  closeGrid();
  tokens.splice(0, tokens.length, ...result);
  return tokens;
}
