import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { root, type Language } from './content/index.ts';
import type { DemoCaption } from './demo-layout.ts';
import { escapeHtml as h } from './viste/routes.ts';
import type { Labels } from './viste/types.ts';
import { compileDemo, demoImports } from './workbench/compile.ts';

export interface DemoInput {
  source: string;
  code?: string;
  component?: boolean;
  language?: Language;
}

export interface DemoPage {
  href: string;
  anchor?: string;
  alias?: string;
  card?: boolean;
  preferred?: boolean;
  caption?: DemoCaption;
  description?: string;
}

const previews = new Map<string, DemoInput & { code: string; destination: string; editable?: boolean; preferred?: boolean; redirectOnly: boolean }>();
const legacyPreviews = new Map<string, string>();

export function graphDemoId(source: string) {
  return source.replace(/\/graphs-demos\//, '/graphs/').replace(/\/([^/]+)\.tsx$/, '-demo-$1').replaceAll('/', '-');
}

export function redirectPreview(input: DemoInput, href: string) {
  registerPreview(input, { href }, true);
}

export function readDemoSource(input: DemoInput) {
  return input.code ?? readFileSync(resolve(root, input.source), 'utf8');
}

function registerPreview(input: DemoInput, { href, anchor, card, preferred }: DemoPage, redirectOnly = false) {
  const code = readDemoSource(input);
  // Keep the preview URLs generated before the inline snippets switched to the main package.
  const identity = input.code?.replace(/(\bfrom\s+['"])@ant-design\/charts(['"])/g, '$1@ant-design/plots$2') ?? input.source;
  const key = JSON.stringify([identity, input.language, input.component]);
  const id = createHash('sha256').update(key).digest('hex').slice(0, 16);
  const destination = href + (anchor ? '#' + anchor : '');
  const previous = previews.get(id);
  if (!previous || (preferred && !previous.preferred)) {
    previews.set(id, { ...input, code, destination, editable: card, preferred, redirectOnly });
  } else if (card) previous.editable = true;
  if (input.source.startsWith('docs/components/graphs-demos/')) {
    const legacyId = graphDemoId(input.source);
    if (!legacyPreviews.has(legacyId)) legacyPreviews.set(legacyId, destination);
  }

  return { id, code };
}

export function renderDemo(input: DemoInput, title: string, labels: Labels, page: DemoPage) {
  const { anchor, alias, card, caption, description } = page;
  const { id, code } = registerPreview(input, page);
  const extension = extname(input.source).slice(1);
  const editorAttributes = card ? ` data-demo-editor data-editor-label="${h(labels.codeEditor)}"${input.component ? ' data-demo-component' : ''}` : '';
  const source = `<div class="docs-code demo-source"${editorAttributes}>
    ${card ? '' : `<div class="docs-code-toolbar"><span>${h(extension)}</span>
      <button type="button" data-copy-code data-copied="${h(labels.copied)}" hidden>${h(labels.copy)}</button>
    </div>`}
    <pre tabindex="0"><code class="language-${h(extension)}">${h(code)}</code></pre>
  </div>`;
  const stage = `<div class="demo-stage">
    <div class="demo-preview" data-demo-mount data-demo-module="/assets/${id}.js" aria-label="${h(title || labels.preview)}"></div>
    <pre class="demo-error" data-demo-error role="alert" hidden></pre>
  </div>`;
  const heading = caption?.heading?.(title || undefined) || (title ? (card ? `<h3>${h(title)}</h3>` : `<h2>${h(title)}</h2>`) : '');
  const summary = description ? `<p>${h(description)}</p>` : caption?.notes ?? '';
  const notes = description && caption?.notes
    ? `<details class="demo-notes"><summary>${h(labels.demoNotes)}</summary><div>${caption.notes}</div></details>`
    : '';
  const details = `<details class="demo-code"><summary>${h(labels.demoSource)}</summary>${source}</details>`;
  const cardControls = `<div class="demo-card-controls">
    <div class="demo-card-toolbar" hidden>
      <button type="button" data-demo-copy data-copied="${h(labels.copied)}" hidden>${h(labels.copy)}</button>
      <button type="button" data-demo-run title="Ctrl / ⌘ + Enter">${h(labels.runDemo)}</button>
      <button type="button" data-demo-wide aria-pressed="false">${h(labels.demoWide)}</button>
      <button type="button" data-demo-toggle aria-expanded="false" data-collapse-label="${h(labels.hideDemoSource)}">${h(labels.demoSource)}</button>
    </div>
    ${details}${notes}
  </div>`;
  return `<section class="live-demo${card ? ' demo-card' : ''}"${anchor ? ` id="${h(anchor)}"` : ''}>
    ${alias ? `<span class="demo-anchor" id="${h(alias)}"></span>` : ''}
    ${card
      ? `${heading || summary ? `<div class="demo-caption">${heading}${summary}</div>` : ''}${stage}${cardControls}`
      : `${heading}${stage}${details}`}
  </section>`;
}

const chartsModule = '@ant-design/charts';
const chartsNamespaceImport = `import * as charts from '${chartsModule}';`;
const packages = { charts: 'charts', plots: 'plots', graphs: 'graphs', maps: 'maps', 'charts-util': 'util' };
function libraryObject(names: Iterable<string>, chartExports: string[] = []) {
  const libraries = [...names].filter((name) => name !== 'insert-css').map((name) => {
    const module = JSON.stringify(name);
    const value = name === chartsModule
      ? (chartExports.length ? `{ ${chartExports.join(', ')} }` : 'charts')
      : `require(${module})`;
    return `${module}: ${value}`;
  });
  return `{ ${libraries.join(', ')} }`;
}

export async function buildPreviews(files: Map<string, string>, redirect: (href: string) => string) {
  const editableImports = new Set([
    'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', chartsModule,
  ]);
  const entries = new Map([...previews].filter(([, demo]) => !demo.redirectOnly).map(([id, demo]) => {
    const compatibleSource = demo.code
      .replace(/(import\s*\{\s*createRoot\s*\}\s*from\s*['"])react-dom(['"])/, '$1react-dom/client$2')
      // The legacy Poptip preview repeats an unused declaration before the populated data.
      .replace(/^  const data = \[\];\n(?=  const groups = [^\n]*\n  const centers = \[\n(?:[^\n]*\n){5}  const data = generateScatterData\(\);)/m, '');
    const code = compileDemo(compatibleSource);
    const { imports, namedExports } = demoImports(code, chartsModule);
    if (demo.component) {
      imports.add('react');
      imports.add('react-dom/client');
    }
    if (demo.editable) for (const item of imports) editableImports.add(item);
    return [id, { code, imports, namedExports }];
  }));
  const result = await build({
    absWorkingDir: root,
    entryPoints: {
      ...Object.fromEntries([...entries.keys()].map((id) => [id, `demo:${id}`])),
      'demo-editor': './workbench/editor.js',
      'demo-compiler': './workbench/compile.ts',
      'demo-modules': 'demo:modules',
    },
    outdir: 'assets',
    external: ['/assets/*', '/demo-preview.js'],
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
        builder.onLoad({ filter: /^modules$/, namespace: 'demo-entry' }, () => ({
          resolveDir: root,
          contents: `${chartsNamespaceImport}
            export default ${libraryObject(editableImports)};`,
        }));
        builder.onLoad({ filter: /.*/, namespace: 'demo-entry' }, ({ path }) => {
          const demo = previews.get(path)!;
          const { code, imports, namedExports } = entries.get(path)!;
          const chartImport = namedExports.length
            ? `import { ${namedExports.join(', ')} } from ${JSON.stringify(chartsModule)};`
            : imports.has(chartsModule) ? chartsNamespaceImport : '';
          return {
            resolveDir: resolve(root, dirname(demo.source)),
            contents: `${chartImport}
              const dependencies = ${libraryObject(imports, namedExports)};
              export default (session) => session.execute(dependencies, (require, exports, module, document) => {
                ${code}
              }, ${Boolean(demo.component)});`,
          };
        });
      },
    }],
  });
  for (const file of result.outputFiles) files.set(`assets/${basename(file.path)}`, file.text);

  for (const [id, demo] of previews) {
    files.set(`previews/${id}/index.html`, redirect(demo.destination));
  }
  for (const [id, destination] of legacyPreviews) files.set(`~demos/${id}/index.html`, redirect(destination));
  console.log(`Bundled ${entries.size} in-page previews and ${legacyPreviews.size} legacy redirects.`);
}
