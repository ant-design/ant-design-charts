import { globSync, readFileSync } from 'node:fs';
import { basename, dirname, extname, resolve } from 'node:path';
import { load } from 'js-yaml';
import type { Article, ArticleDemo, Locale, Redirect, Site } from '../viste/types.ts';

export const root = resolve(import.meta.dirname, '..');
export const chartCatalogPath = 'components/all/';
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
  case: { zh: '场景案例', en: 'Showcase' },
  statistics: { zh: '统计图表', en: 'Statistics' },
  relations: { zh: '关系图', en: 'Relations' },
  maps: { zh: '地理可视化', en: 'Maps' },
  manual: { zh: '教程', en: 'Manual' },
  components: { zh: '图表组件', en: 'Components' },
  options: { zh: '通用选项', en: 'Options' },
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

interface DemoCopy {
  title: Localized;
  description: Localized;
}

interface DemoEntry extends DemoCopy {
  filename: string;
  screenshot?: string;
}

interface Demo extends Omit<DemoEntry, 'filename'> {
  id: string;
  source: string;
  chartType: string;
}

interface Example {
  path: string;
  category: string;
  chartType: string;
  demos: Demo[];
  titles: Localized;
  order: number;
}

const examples = globSync('examples/*/*/demo/meta.json', { cwd: root }).map((file): Example => {
  const path = dirname(dirname(file));
  const metadata = JSON.parse(readFileSync(resolve(root, file), 'utf8')) as {
    title: Localized;
    demos: DemoEntry[];
  };
  const readIndex = (language: Language) => readMarkdown(`${path}/index.${language}.md`).meta;
  const category = path.split('/')[1];
  const chartType = path === 'examples/maps/map-view' ? 'dot-map' : docPath(basename(path)).slice(0, -1);
  const zh = readIndex('zh');
  const en = readIndex('en');
  return {
    path,
    category,
    chartType,
    titles: { zh: zh.title ?? metadata.title.zh, en: en.title ?? metadata.title.en },
    order: zh.order ?? 0,
    demos: metadata.demos.map(({ filename, ...copy }) => {
      const source = `${path}/demo/${filename}`;
      return { ...copy, id: basename(filename, extname(filename)), source, chartType };
    }),
  };
}).sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category)
  || a.order - b.order || a.path.localeCompare(b.path));

export const demosByPath = new Map(examples.flatMap(({ demos }) => demos.map((demo) => [demo.source, demo] as const)));
const graphDemosDir = 'docs/components/graphs-demos';
const graphDemos = JSON.parse(readFileSync(resolve(root, graphDemosDir, 'meta.json'), 'utf8')) as { demos: DemoEntry[] };
export const graphDemosByPath = new Map(graphDemos.demos.map(({ filename, ...copy }) => [
  `${graphDemosDir}/${filename}`, { ...copy, chartType: dirname(filename) },
]));

export function exampleCategories(lang: Language) {
  const types = new Map<string, string>();
  const components = componentCatalog(lang);
  const families = new Map(components.map(({ chartType, group }) => [chartType, group]));
  for (const [category, folder] of [['statistics', 'plots'], ['relations', 'graphs'], ['maps', 'maps'], ['case']]) {
    for (const { chartType, titles } of examples.filter((item) => item.category === category)) {
      const label = chartType === 'dot-map' ? (lang === 'zh' ? '点地图' : 'Dot Map') : titles[lang].trim();
      types.set(chartType, label);
    }
    for (const { chartType, title, path } of components) {
      if (folder && path.startsWith(`components/${folder}/`) && !types.has(chartType)) types.set(chartType, title);
    }
  }
  return [...types].map(([id, label]) => ({ id, label, family: families.get(id) }));
}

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
    group,
    chartType: group === 'maps' ? 'dot-map' : basename(path),
    title: meta.title ?? path,
    image: meta.cover ?? (group === 'maps' ? '/brand/map-amap.webp' : undefined),
    usage: meta.usage?.split(',').map((id) => id.trim()) ?? (group === 'maps' ? ['map'] : []),
  })).sort((a, b) => a.title.localeCompare(b.title));
}

function mergeComponentDemos(articles: Article[], language: Language) {
  const byPath = new Map(articles.map((article) => [article.path, article]));
  const galleryFragments: Record<string, string> = {};
  const redirects: Record<string, Redirect> = {
    'examples/': { href: chartCatalogPath, fragments: galleryFragments },
    'examples/all/': { href: chartCatalogPath },
  };
  for (const { path, category, titles, demos } of examples) {
    const name = path.split('/').at(-1)!;
    const slug = docPath(name).slice(0, -1);
    const group = category === 'relations' ? 'graphs' : 'plots';
    const component = category === 'maps' ? 'components/maps/map/' : docPath(`components/${group}/${name}`);
    let article = byPath.get(component);
    if (!article) {
      const target = docPath(`components/examples/${name}`);
      article = {
        id: target, path: target, source: `${path}/index.${language}.md`, title: titles[language],
        kind: 'doc', section: 'components', group: sections.case[language], description: '',
      };
      articles.push(article);
    }
    const cards: ArticleDemo[] = demos.map(({ id, source, title }) => ({
      anchor: `example-${slug}-${id}`,
      source,
      title: title[language],
    }));
    article.demos = [...(article.demos ?? []), ...cards];
    const target = (anchor: string) => `${article.path}#${anchor}`;
    const href = target(cards[0].anchor);
    redirects[`${path}/`] = { href, fragments: Object.fromEntries(demos.map(({ id }, index) => [id, target(cards[index].anchor)])) };
    galleryFragments[`${category}-${name}`] = href;
    galleryFragments[category] ??= href;
    if (path === 'examples/statistics/events') galleryFragments['interaction-event'] = href;
  }
  return redirects;
}

const logoUrl = '/brand/antv.svg';
const heroArtwork = {
  src: 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*wi05Q7Za5ZIAAAAAAAAAAAAADmJ7AQ/original',
  alt: '', width: 1756, height: 1734,
};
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
    { label: sections.options[lang], href: 'options/plots/axis/', section: 'options' },
  ];
  const redirects = mergeComponentDemos(articles, lang);
  return {
    lang, prefix: zh ? '' : 'en', label: zh ? '中文' : 'English',
    labels: zh ? {
      home: '首页', skip: '跳到正文', navigation: '主导航', menu: '菜单', languages: '语言',
      source: 'Markdown 源文', onThisPage: '本页目录', browse: '浏览页面', copy: '复制',
      copied: '已复制', copyPage: '复制全文', previous: '上一篇', next: '下一篇',
      all: '全部', categories: '示例分类', examples: '代码演示', demoSource: '查看代码', demoNotes: '示例说明', hideDemoSource: '收起代码',
      preview: '图表预览', runDemo: '运行', demoWide: '宽屏', demoExitWide: '退出宽屏', codeEditor: '代码编辑器', search: '搜索', close: '关闭',
    } : undefined,
    navigation,
    home: {
      title: zh ? 'React 数据可视化组件库' : 'Data Visualization for React',
      tagline: zh ? '看见数据的全貌' : 'See the whole picture',
      headline: zh ? 'React 数据可视化组件库' : 'Data Visualization for React',
      description: zh ? '用统计图表发现趋势，用关系图理清联系，用地图探索空间分布。' :
        'Spot trends in charts, trace connections in graphs, and explore spatial patterns on maps.',
      artwork: heroArtwork,
      actions: [
        { label: zh ? '快速开始' : 'Quick start', href: 'manual/getting-started/' },
        { label: zh ? '探索组件' : 'Components', href: 'components/overview/' },
      ],
      features: {
        title: zh ? '选择图表类型' : 'Explore chart types',
        cards: categoryOrder.slice(1).map((category, index) => ({
          title: sections[category][lang],
          description: (zh
            ? ['折线图、柱状图与其他统计图表。', '流程图、思维导图与组织架构图。', '在底图上绘制经纬度数据和多图层。']
            : ['Line charts, bar charts, and other statistical plots.', 'Flow diagrams, mind maps, and organizational charts.', 'Plot coordinates and layer geographic data on a basemap.'])[index],
          href: ['components/plots/overview/', 'components/graphs/overview/', 'components/maps/map/'][index],
          image: { src: featureImages[index], alt: '', width: 700, height: 420 },
        })),
      },
    },
    articles,
    redirects,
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
  googleAnalyticsId: 'G-59GRRXNS00',
  repository: { label: 'GitHub', href: repository },
  logo: { src: logoUrl, alt: '', width: 38, height: 34 },
  socialImage: { src: '/brand/hero.png', alt: 'Ant Design Charts', width: 640, height: 640 },
  locales: [locale('zh'), locale('en')],
};
