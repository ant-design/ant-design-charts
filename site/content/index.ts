import { globSync, readFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { load } from 'js-yaml';
import manifest from '../package.json' with { type: 'json' };
import type { Article, Locale, Site } from '../viste/types.ts';

export const root = resolve(import.meta.dirname, '..');
export const languages = ['zh', 'en'] as const;
export type Language = (typeof languages)[number];
type Localized = Record<Language, string>;

interface Frontmatter {
  title?: string;
  description?: string;
  order?: number;
  cover?: string;
  category?: string;
  usage?: string;
  showToc?: boolean;
}

export function readMarkdown(file: string) {
  const source = readFileSync(resolve(root, file), 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(source);
  return {
    meta: (frontmatter ? load(frontmatter[1]) : {}) as Frontmatter,
    text: frontmatter ? source.slice(frontmatter[0].length) : source,
  };
}

const sections: Record<string, Localized> = {
  case: { zh: '场景案例', en: 'Show Case' },
  statistics: { zh: '统计图表', en: 'Statistics' },
  relations: { zh: '关系图', en: 'Relations' },
  maps: { zh: '地理可视化', en: 'Maps' },
  manual: { zh: '教程', en: 'Manual' },
  components: { zh: '图表组件', en: 'Components' },
  options: { zh: '选项', en: 'Options' },
  plots: { zh: '统计图表', en: 'Statistical Charts' },
  graphs: { zh: '关系图', en: 'Relation Graphs' },
  'graphs-common': { zh: '图通用属性', en: 'Graph Configuration' },
  'graphs-demos': { zh: '关系图示例', en: 'Graph Demos' },
  interaction: { zh: '交互', en: 'Interaction' },
  scale: { zh: '比例尺', en: 'Scale' },
  animate: { zh: '动画', en: 'Animation' },
  theme: { zh: '主题', en: 'Theme' },
  data: { zh: '数据', en: 'Data' },
};

const categoryOrder = ['case', 'statistics', 'relations', 'maps'];
const groupOrder = ['plots', 'graphs', 'maps', 'graphs-common', 'graphs-demos', 'interaction', 'scale', 'animate', 'theme', 'data'];

export interface Demo {
  id: string;
  source: string;
  title: Localized;
  screenshot?: string;
}

interface Example {
  path: string;
  category: string;
  demos: Demo[];
  titles: Localized;
  order: number;
}

const mapThumbnails: Record<string, string> = {
  'examples/maps/dot-map/demo/table.js': '/brand/map-table.webp',
  'examples/maps/dot-map/demo/amap.js': '/brand/map-amap.webp',
  'examples/maps/map-view/demo/delivery-layers.js': '/brand/map-layers.webp',
};

const examples = globSync('examples/*/*/demo/meta.json', { cwd: root }).map((file): Example => {
  const path = dirname(dirname(file));
  const metadata = JSON.parse(readFileSync(resolve(root, file), 'utf8')) as {
    title: Localized;
    demos: { filename: string; title: Localized; screenshot?: string }[];
  };
  const readIndex = (language: Language) => readMarkdown(`${path}/index.${language}.md`).meta;
  const zh = readIndex('zh');
  const en = readIndex('en');
  return {
    path,
    category: path.split('/')[1],
    titles: { zh: zh.title ?? metadata.title.zh, en: en.title ?? metadata.title.en },
    order: zh.order ?? 0,
    demos: metadata.demos.map(({ filename, title, screenshot }) => {
      const source = `${path}/demo/${filename}`;
      return { id: basename(filename, extname(filename)), source, title, screenshot: screenshot ?? mapThumbnails[source] };
    }),
  };
}).sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category)
  || a.order - b.order || a.path.localeCompare(b.path));

export const demosByPath = new Map(examples.flatMap(({ demos }) => demos.map((demo) => [demo.source, demo] as const)));

export function docPath(file: string) {
  return file.replace(/^docs\//, '').replace(/(?:\.(?:zh|en))?\.md$/, '')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase() + '/';
}

const documents = globSync('docs/**/*.md', { cwd: root }).map((source) => {
  const { meta } = readMarkdown(source);
  const path = docPath(source);
  const [section, group, subsection] = path.split('/');
  const locale = source.endsWith('.en.md') ? 'en' : 'zh';
  return { source, path, section, group, subsection, locale, meta };
}).sort((a, b) => a.section.localeCompare(b.section)
  || groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group)
  || groupOrder.indexOf(a.subsection) - groupOrder.indexOf(b.subsection)
  || (a.meta.order ?? 0) - (b.meta.order ?? 0) || a.path.localeCompare(b.path));

export function componentCatalog(language: Language) {
  return documents.filter(({ locale, section, meta }) =>
    locale === language && section === 'components' && meta.category === 'Components',
  ).map(({ group, path, meta }) => ({
    path,
    title: meta.title ?? path,
    image: meta.cover ?? (group === 'maps' ? mapThumbnails['examples/maps/dot-map/demo/amap.js'] : undefined),
    usage: meta.usage?.split(',').map((id) => id.trim()) ?? (group === 'maps' ? ['map'] : []),
  })).sort((a, b) => a.title.localeCompare(b.title));
}

const logoUrl = '/brand/logo.png';
const heroUrl = '/brand/hero.png';
const featureImages = ['/brand/statistics.webp', '/brand/relations.webp', '/brand/map-layers.webp'];
const repository = 'https://github.com/ant-design/ant-design-charts';

function locale(lang: Language): Locale {
  const zh = lang === 'zh';
  const articles: Article[] = documents.filter((doc) => doc.locale === lang).map((doc) => {
    const { path, meta, source, section, group, subsection } = doc;
    const names = [sections[group]?.[lang], sections[subsection]?.[lang]].filter(Boolean);
    const title = meta.title ?? basename(path.slice(0, -1));
    return {
      id: path, path, source, title, description: meta.description ?? '',
      kind: group === 'graphs-demos' || group === 'graphs-common' ? 'page' : 'doc',
      section, group: names.join(' / ') || undefined, showToc: meta.showToc,
    };
  });
  const navigation = [
    { label: sections.manual[lang], href: 'manual/introduction/', section: 'manual' },
    { label: sections.components[lang], href: 'components/overview/', section: 'components' },
    { label: zh ? '图表示例' : 'Examples', href: 'examples/', section: 'examples' },
    { label: sections.options[lang], href: 'options/plots/axis/', section: 'options' },
  ];
  return {
    lang, prefix: zh ? '' : 'en', label: zh ? '中文' : 'English',
    labels: zh ? {
      home: '首页', skip: '跳到正文', navigation: '主导航', menu: '菜单', languages: '语言',
      source: 'Markdown 源文', onThisPage: '本页目录', browse: '浏览页面', copy: '复制',
      copied: '已复制', copyPage: '复制全文', previous: '上一篇', next: '下一篇',
      all: '全部', categories: '示例分类', backToExamples: '全部示例',
      download: '下载源码', preview: '图表预览', editDemo: '编辑', runDemo: '运行', resetDemo: '重置', codeEditor: '代码编辑器', search: '搜索', close: '关闭',
    } : undefined,
    navigation,
    home: {
      title: zh ? 'React 可视化组件库' : 'React Visualization Library',
      headline: zh ? 'React 可视化组件库' : 'React Visualization Library',
      description: zh ? '用简洁的 React API 创建统计图表、关系图和地图。' :
        'Build statistical charts, graphs, and maps with a straightforward React API.',
      artwork: { src: '/brand/hero-cover.webp', alt: '', width: 1440, height: 760 },
      actions: [
        { label: zh ? '开始使用' : 'Get started', href: 'manual/getting-started/' },
        { label: zh ? '图表示例' : 'Examples', href: 'examples/' },
      ],
      features: {
        title: zh ? '选择图表类型' : 'Explore chart types',
        cards: categoryOrder.slice(1).map((category, index) => ({
          title: sections[category][lang],
          description: (zh
            ? ['折线图、柱状图与其他统计图表。', '流程图、思维导图与组织架构图。', '在底图上绘制经纬度数据和多图层。']
            : ['Line charts, bar charts, and other statistical plots.', 'Flow diagrams, mind maps, and organizational charts.', 'Plot coordinates and layer geographic data on a basemap.'])[index],
          href: `examples/#${category}`,
          image: { src: featureImages[index], alt: '', width: 700, height: 420 },
        })),
      },
    },
    gallery: {
      title: zh ? '图表示例' : 'Examples',
      description: zh ? '浏览 Ant Design Charts 的 React 统计图表、关系图和地理可视化示例，查看和运行源码。' :
        'Explore React examples for statistical charts, graphs, and maps in Ant Design Charts, with source code and live previews.',
    },
    articles: articles.concat(examples.map(({ path, category, titles, demos }) => ({
      id: path, path: path + '/', source: `${path}/index.${lang}.md`, title: titles[lang],
      kind: 'example', section: 'examples', group: sections[category][lang], category,
      description: zh
        ? `查看 ${titles[lang]}的 React 示例和源码，包括${demos.slice(0, 4).map((demo) => demo.title[lang]).join('、')}。`
        : `React examples and source code for ${titles[lang]} in Ant Design Charts, featuring ${demos.slice(0, 4).map((demo) => demo.title[lang]).join(', ')}.`,
      demos: demos.map((demo) => ({ ...demo, title: demo.title[lang] })),
    }))),
    footer: [
      { title: zh ? '文档' : 'Documentation', links: navigation },
      { title: zh ? '项目' : 'Project', links: [{ label: 'AntV', href: 'https://antv.antgroup.com/' }, { label: 'GitHub', href: repository }] },
      { title: zh ? '版本' : 'Versions', links: [
        { label: '1.x', href: 'https://ant-design-charts-v1.antgroup.com/' },
        { label: '0.x', href: 'https://v0-charts.ant.design/' },
      ] },
    ],
  };
}

export const site: Site = {
  name: 'Ant Design Charts',
  siteUrl: 'https://ant-design-charts.antgroup.com',
  repository: { label: 'GitHub', href: repository },
  versionLink: { label: manifest.version, href: repository + '/releases' },
  logo: { src: logoUrl, alt: '', width: 32, height: 32 },
  socialImage: { src: heroUrl, alt: 'Ant Design Charts', width: 640, height: 640 },
  locales: [locale('zh'), locale('en')],
};
