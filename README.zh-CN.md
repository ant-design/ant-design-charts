[English](./README.md) | **简体中文**

<div align="center">
  <h1>Ant Design Charts</h1>
  <p>AntV 的 React 数据可视化组件库。</p>
  <p>
    <a href="https://www.npmjs.com/package/@ant-design/charts"><img src="https://img.shields.io/npm/v/@ant-design/charts" alt="npm 版本" /></a>
    <a href="https://www.npmjs.com/package/@ant-design/charts"><img src="https://img.shields.io/npm/dm/@ant-design/charts" alt="npm 月下载量" /></a>
    <a href="https://github.com/ant-design/ant-design-charts/actions/workflows/build.yml"><img src="https://github.com/ant-design/ant-design-charts/actions/workflows/build.yml/badge.svg?branch=master" alt="构建状态" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT 许可证" /></a>
  </p>
  <p>
    <a href="https://ant-design-charts.antgroup.com/manual/getting-started/">快速上手</a> ·
    <a href="https://ant-design-charts.antgroup.com/components/overview/">组件文档</a> ·
    <a href="https://ant-design-charts.antgroup.com/examples/">示例</a> ·
    <a href="https://ant-design-charts.antgroup.com/manual/faq/">常见问题</a>
  </p>
</div>

<table width="100%">
  <tr>
    <th width="33%" scope="col">统计图表</th>
    <th width="33%" scope="col">关系图</th>
    <th width="33%" scope="col">地图预览</th>
  </tr>
  <tr>
    <td align="center">
      <a href="https://ant-design-charts.antgroup.com/components/plots/area/"><img src="./site/static/brand/statistics.webp" width="100%" alt="展示各行业随时间变化的堆叠面积图" /></a>
    </td>
    <td align="center">
      <a href="https://ant-design-charts.antgroup.com/components/graphs/mind-map/"><img src="./site/static/brand/relations.webp" width="100%" alt="从中心主题向两侧展开的思维导图" /></a>
    </td>
    <td align="center">
      <a href="./site/examples/maps/map-view/demo/delivery-layers.js"><img src="./site/static/brand/map-layers-readme.svg" width="100%" alt="标出游船路线和码头的西湖地图" /></a>
    </td>
  </tr>
</table>

## 快速上手

在已有的 React 项目中安装 `@ant-design/charts`。`react` 和 `react-dom` 均要求 16.8.4 或更高版本。

```bash
npm install @ant-design/charts
```

引入 `Line`，将月份和销售额分别映射到横轴和纵轴：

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

图表提供默认样式，可按需调整[坐标轴](https://ant-design-charts.antgroup.com/options/plots/axis/)，也可通过 `ConfigProvider` [统一配置主题](https://ant-design-charts.antgroup.com/manual/config-provider/)。组件配置提供 TypeScript 类型。

从旧版本升级请参考[迁移指南](https://ant-design-charts.antgroup.com/manual/upgrade/)。

## 组件包

`@ant-design/charts` 是主要使用入口。仓库按可视化类型拆分为以下组件包：

| 包名 | 底层引擎 | 代表组件 |
| --- | --- | --- |
| [`@ant-design/plots`](./packages/plots/) | [G2](https://github.com/antvis/G2) | 折线图、柱状图、饼图、散点图等统计图表 |
| [`@ant-design/graphs`](./packages/graphs/) | [G6](https://github.com/antvis/G6) | 网络图、流程图、思维导图、组织架构图 |
| [`@ant-design/maps`](./packages/maps/) | [L7](https://github.com/antvis/L7) | 点地图 `DotMap`、多图层地图 `MapView` |

基于 L7 的地图组件可在本仓库预览，尚未纳入 `@ant-design/charts` 的稳定版。可在[地图文档](./site/docs/components/maps/map.zh.md)中查看 API。

## 本地开发

文档站使用 [Viste](https://github.com/antvis/viste)。本地构建和预览需要 Node.js 22.18 或更高版本及 pnpm：

```bash
git clone https://github.com/ant-design/ant-design-charts.git
cd ant-design-charts
pnpm install
pnpm start
```

打开 `http://localhost:8000`。运行 `pnpm build:site` 可将静态站点构建到 `site/dist`，运行 `pnpm test` 可执行各包的测试。

## 贡献与交流

提交 PR 前请阅读[贡献指南](./CONTRIBUTING.zh-CN.md)。反馈问题时，欢迎[提交 Issue](https://github.com/ant-design/ant-design-charts/issues/new/choose)并附上最小复现。

钉钉群及其他社区渠道见[联系我们](https://ant-design-charts.antgroup.com/manual/contact/)。

## 开源协议

[MIT](./LICENSE)
