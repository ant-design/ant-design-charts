import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { componentSidebar, root, type Language } from './content/index.ts';
import { renderCode } from './viste/markdown.ts';
import { escapeHtml as h } from './viste/routes.ts';
import type { Labels } from './viste/types.ts';

interface DemoInput {
  source: string;
  code?: string;
  component?: boolean;
  language?: Language;
}

const previews = new Map<string, DemoInput & { code: string; extension: string }>();
const legacyPreviews = new Map<string, string>();

export function registerDemo(input: DemoInput) {
  const code = input.code ?? readFileSync(resolve(root, input.source), 'utf8');
  const extension = extname(input.source).slice(1);
  const key = JSON.stringify([input.code === undefined ? input.source : code, input.language, input.component]);
  const id = createHash('sha256').update(key).digest('hex').slice(0, 16);
  previews.set(id, { ...input, code, extension });
  return {
    id,
    code,
    extension,
    href: `/previews/${id}/`,
    download: `/previews/${id}/${encodeURIComponent(basename(input.source))}`,
  };
}

export function graphDemoId(source: string) {
  return source.replace(/\/graphs-demos\//, '/graphs/').replace(/\/([^/]+)\.tsx$/, '-demo-$1').replaceAll('/', '-');
}

export function renderDemo(input: DemoInput, title: string, labels: Labels, anchor?: string, workbench = false) {
  const demo = registerDemo(input);
  if (input.source.startsWith('docs/components/graphs-demos/')) legacyPreviews.set(graphDemoId(input.source), demo.id);
  const media = `<iframe class="example-preview" src="${h(demo.href)}" title="${h(title || labels.openPreview)}" loading="lazy"${input.language ? ' data-fit-preview' : ''}></iframe>
    <div class="demo-actions">
      <a class="text-link" href="${h(demo.href)}" target="_blank" rel="noopener">${h(labels.openPreview)}</a>
      <a class="text-link" href="${h(demo.download)}" download>${h(labels.download)}</a>
    </div>`;
  const source = `<div class="docs-code demo-source">
    <div class="docs-code-toolbar"><span>${h(demo.extension)}</span>
      <button type="button" data-copy-url="${h(demo.download)}" data-copied="${h(labels.copied)}" hidden>${h(labels.copy)}</button>
    </div>
    ${input.language ? '' : renderCode(demo.code, demo.extension, 'github-light')}
  </div>`;
  return `<section class="live-demo"${anchor ? ` id="${h(anchor)}"` : ''}>
    ${title ? `<h2>${h(title)}</h2>` : ''}
    ${workbench
      ? `<div class="example-workbench"><div class="example-media">${media}</div><div class="prose">${source}</div></div>`
      : `${media}${input.language ? '' : `<details class="demo-code"><summary>${h(labels.source)}</summary>${source}</details>`}`}
  </section>`;
}

const packages = { charts: 'charts', plots: 'plots', graphs: 'graphs', maps: 'maps', 'charts-util': 'util' };

export async function buildPreviews(files: Map<string, string>) {
  const result = await build({
    absWorkingDir: root,
    entryPoints: Object.fromEntries([...previews.keys()].map((id) => [id, `demo:${id}`])),
    outdir: 'assets',
    bundle: true,
    splitting: true,
    format: 'esm',
    jsx: 'automatic',
    loader: { '.js': 'jsx' },
    target: 'es2022',
    minify: true,
    write: false,
    define: { 'process.env.NODE_ENV': '"production"' },
    alias: Object.fromEntries(Object.entries(packages).map(([name, folder]) => [
      `@ant-design/${name}`, resolve(root, '../packages', folder, 'src/index.ts'),
    ])),
    plugins: [{
      name: 'viste-previews',
      setup(builder) {
        builder.onResolve({ filter: /^demo:/ }, ({ path }) => ({ path: path.slice(5), namespace: 'demo-entry' }));
        builder.onResolve({ filter: /^demo-source:/ }, ({ path }) => ({ path: path.slice(12), namespace: 'demo-source' }));
        // G6's React renderer dynamically imports these named exports from the CommonJS client.
        builder.onResolve({ filter: /^react-dom\/client$/ }, () => ({ path: 'react-dom/client', namespace: 'demo-compat' }));
        builder.onResolve({ filter: /^react-dom-client:cjs$/ }, () => ({
          path: fileURLToPath(import.meta.resolve('react-dom/client')),
        }));
        builder.onLoad({ filter: /^react-dom\/client$/, namespace: 'demo-compat' }, () => ({
          contents: `import client from 'react-dom-client:cjs';
            export const { createRoot, hydrateRoot } = client;
            export default client;`,
        }));
        builder.onResolve({ filter: /^dumi$/, namespace: 'demo-source' }, () => ({ path: 'dumi', namespace: 'demo-compat' }));
        builder.onLoad({ filter: /^dumi$/, namespace: 'demo-compat' }, () => ({
          contents: `
            const language = document.documentElement.lang;
            const sidebar = ${JSON.stringify({ zh: componentSidebar('zh'), en: componentSidebar('en') })};
            export const useLocale = () => ({ id: language });
            export const useFullSidebarData = () => sidebar[language];
            export const useNavigate = () => (link) => parent.location.assign(link);
          `,
        }));
        builder.onLoad({ filter: /.*/, namespace: 'demo-entry' }, ({ path }) => {
          const demo = previews.get(path)!;
          return {
            resolveDir: root,
            loader: 'jsx',
            contents: demo.component
              ? `import Demo from 'demo-source:${path}'; import { createRoot } from 'react-dom/client';
                 createRoot(document.getElementById('container')).render(<Demo />);`
              : `import 'demo-source:${path}';`,
          };
        });
        builder.onLoad({ filter: /.*/, namespace: 'demo-source' }, ({ path }) => {
          const { code, extension, source } = previews.get(path)!;
          return {
            resolveDir: resolve(root, dirname(source)),
            loader: extension === 'tsx' || extension === 'ts' ? 'tsx' : 'jsx',
            contents: code
              .replace(/(import\s*\{\s*createRoot\s*\}\s*from\s*['"])react-dom(['"])/, '$1react-dom/client$2')
              // The legacy Poptip preview repeats an unused declaration before the populated data.
              .replace(/^  const data = \[\];\n(?=  const groups = [^\n]*\n  const centers = \[\n(?:[^\n]*\n){5}  const data = generateScatterData\(\);)/m, ''),
          };
        });
      },
    }],
  });
  for (const file of result.outputFiles) files.set(`assets/${basename(file.path)}`, file.text);

  function previewPage(id: string, language: Language = 'zh') {
    const css = files.has(`assets/${id}.css`) ? `<link rel="stylesheet" href="/assets/${id}.css">` : '';
    return `<!doctype html><html lang="${language}"><head><meta charset="utf-8">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="robots" content="noindex">
      <title>Ant Design Charts</title>${css}
      <style>html,body{margin:0}body{font:14px system-ui,sans-serif}#container{position:relative;height:100vh}
      [data-inline] #container{height:auto;min-height:100vh}</style>
      <script type="module" src="/assets/${id}.js"></script>
      </head><body${previews.get(id)?.language ? ' data-inline' : ''}><div id="container"></div></body></html>\n`;
  }

  for (const [id, demo] of previews) {
    files.set(`previews/${id}/index.html`, previewPage(id, demo.language));
    files.set(`previews/${id}/${basename(demo.source)}`, demo.code);
  }
  for (const [id, preview] of legacyPreviews) files.set(`~demos/${id}/index.html`, previewPage(preview));
  console.log(`Bundled ${previews.size} live previews and ${legacyPreviews.size} legacy embeds.`);
}
