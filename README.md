**English** | [简体中文](./README.zh-CN.md)

<div align="center">
  <h1>Ant Design Charts</h1>
  <p>AntV's data visualization component library for React.</p>
  <p>
    <a href="https://www.npmjs.com/package/@ant-design/charts"><img src="https://img.shields.io/npm/v/@ant-design/charts" alt="npm version" /></a>
    <a href="https://www.npmjs.com/package/@ant-design/charts"><img src="https://img.shields.io/npm/dm/@ant-design/charts" alt="Monthly npm downloads" /></a>
    <a href="https://github.com/ant-design/ant-design-charts/actions/workflows/build.yml"><img src="https://github.com/ant-design/ant-design-charts/actions/workflows/build.yml/badge.svg?branch=master" alt="Build status" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
  </p>
  <p>
    <a href="https://ant-design-charts.antgroup.com/en/manual/getting-started/">Quick Start</a> ·
    <a href="https://ant-design-charts.antgroup.com/en/components/overview/">Components</a> ·
    <a href="https://ant-design-charts.antgroup.com/en/examples/">Examples</a> ·
    <a href="https://ant-design-charts.antgroup.com/en/manual/faq/">FAQ</a>
  </p>
</div>

<table width="100%">
  <tr>
    <th width="33%" scope="col">Statistical Charts</th>
    <th width="33%" scope="col">Relationship Graphs</th>
    <th width="33%" scope="col">Maps (Preview)</th>
  </tr>
  <tr>
    <td align="center">
      <a href="https://ant-design-charts.antgroup.com/en/components/plots/area/"><img src="./site/static/brand/statistics.webp" width="100%" alt="Stacked area chart showing change over time by industry" /></a>
    </td>
    <td align="center">
      <a href="https://ant-design-charts.antgroup.com/en/components/graphs/mind-map/"><img src="./site/static/brand/relations.webp" width="100%" alt="Mind map with branches on both sides of a central topic" /></a>
    </td>
    <td align="center">
      <a href="./site/examples/maps/map-view/demo/delivery-layers.js"><img src="./site/static/brand/map-layers-readme.svg" width="100%" alt="Map of West Lake with a boat route and piers" /></a>
    </td>
  </tr>
</table>

## Quick Start

Install `@ant-design/charts` in an existing React project. It requires `react` and `react-dom` 16.8.4 or later.

```bash
npm install @ant-design/charts
```

Import `Line` and map your data fields to the x and y axes:

```tsx
import { Line } from '@ant-design/charts';
import React from 'react';

const data = [
  { month: 'Jan', sales: 120 },
  { month: 'Feb', sales: 148 },
  { month: 'Mar', sales: 135 },
  { month: 'Apr', sales: 172 },
];

export default function SalesTrend() {
  return <Line data={data} xField="month" yField="sales" height={280} />;
}
```

Start with the default chart, then customize its [axes](https://ant-design-charts.antgroup.com/en/options/plots/axis/) or set a [shared theme](https://ant-design-charts.antgroup.com/en/manual/config-provider/) with `ConfigProvider`. Component options are typed in TypeScript.

Upgrading an existing project? See the [migration guide](https://ant-design-charts.antgroup.com/en/manual/upgrade/).

## Component Packages

`@ant-design/charts` is the main entry point. The source is organized into these packages:

| Package | Engine | Components |
| --- | --- | --- |
| [`@ant-design/plots`](./packages/plots/) | [G2](https://github.com/antvis/G2) | Line, column, pie, scatter, and other statistical charts |
| [`@ant-design/graphs`](./packages/graphs/) | [G6](https://github.com/antvis/G6) | Network graphs, flow diagrams, mind maps, and organization charts |
| [`@ant-design/maps`](./packages/maps/) | [L7](https://github.com/antvis/L7) | `DotMap` for point data and `MapView` for multiple layers |

The L7-based map components are available in this repository for preview and are not included in the stable `@ant-design/charts` release. See the [map guide](./site/docs/components/maps/map.en.md) for their API.

## Development

To build and preview the [Viste](https://github.com/antvis/viste) documentation site, use Node.js 22.18 or later and pnpm:

```bash
git clone https://github.com/ant-design/ant-design-charts.git
cd ant-design-charts
pnpm install
pnpm start
```

Open `http://localhost:8000`. Run `pnpm build:site` to generate the static site in `site/dist`, or `pnpm test` to run package tests.

## Contributing

Read the [contribution guide](./CONTRIBUTING.zh-CN.md) before opening a pull request. To report a bug, [open an issue](https://github.com/ant-design/ant-design-charts/issues/new/choose) with a minimal reproduction.

For community channels, including DingTalk, see [Contact Us](https://ant-design-charts.antgroup.com/en/manual/contact/).

## License

[MIT](./LICENSE)
