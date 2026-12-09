export interface Link {
  label: string;
  href: string;
}

export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Card {
  title: string;
  description: string;
  href?: string;
  image?: Image;
}

export interface Section {
  title: string;
  description: string;
}

export interface Home extends Section {
  tagline?: string;
  headline: string;
  actions: [Link, Link?];
  artwork?: Image;
  features?: { title: string; cards: Card[] };
}

export interface ArticleDemo {
  anchor: string;
  source: string;
  title: string;
}

export interface Redirect {
  href: string;
  fragments?: Record<string, string>;
}

export interface Article extends Section {
  id: string;
  path: string;
  source: string;
  kind: 'doc' | 'page';
  section: string;
  group?: string;
  showToc?: boolean;
  demos?: ArticleDemo[];
  image?: Image;
}

export interface Labels {
  home: string;
  skip: string;
  navigation: string;
  menu: string;
  languages: string;
  source: string;
  onThisPage: string;
  browse: string;
  copy: string;
  copied: string;
  copyPage: string;
  previous: string;
  next: string;
  all: string;
  categories: string;
  examples: string;
  demoSource: string;
  demoNotes: string;
  hideDemoSource: string;
  preview: string;
  runDemo: string;
  demoWide: string;
  demoExitWide: string;
  codeEditor: string;
  search: string;
  close: string;
}

export interface Locale {
  lang: string;
  prefix: string;
  label: string;
  labels?: Partial<Labels>;
  home: Home;
  navigation: (Link & { section: string })[];
  footer?: { title: string; links: Link[] }[];
  redirects?: Record<string, Redirect>;
  articles: Article[];
}

export interface Site {
  name: string;
  siteUrl?: string;
  googleAnalyticsId?: string;
  repository?: Link;
  logo?: Image;
  socialImage?: Image;
  locales: [Locale, ...Locale[]];
}

export type Page = Section & {
  id: string;
  href: string;
  locale: Locale;
} & ({ kind: 'home' } | { kind: 'article'; article: Article });

export interface SiteContext {
  site: Site;
  url?: URL;
  base: string;
  pages: Page[];
  redirects: Map<string, Redirect>;
}
