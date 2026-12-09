# Box

## 简介

箱线图（Box）又称盒须图、盒式图，是一种用于展示一组数据分布情况的统计图表。箱线图通常包含以下几个关键统计值：

- **最小值**：数据集中的最小值（不包括异常值）
- **下四分位数（Q1）**：数据集中排在 25%位置的值
- **中位数（Q2）**：数据集中排在 50%位置的值
- **上四分位数（Q3）**：数据集中排在 75%位置的值
- **最大值**：数据集中的最大值（不包括异常值）

`box` 标记的特殊之处在于，它的 `y` 通道对应的数据是一个包含这些统计值的数组，Ant Design Charts 会将这些数据映射为箱线图所需的 14 个点集合，形成完整的箱线图图形。

<img alt="box" width="100%" style="max-width: 400px" src="https://gw.alipayobjects.com/zos/antfincdn/f6WEf%24CrgE/20220913111713.jpg" />


### 箱线图的点集合结构

`box` 标记内部会将数据映射为以下 14 个点的集合，形成完整的箱线图：

```text
p0           p2          p1
   ──────────┬──────────
             │
             │
             │
             │ p3
p4 ┌─────────┴──────────┐ p5
   │                    │
   │                    │
p8 ├────────────────────┤ p9
   │                    │
   │        p10         │
p7 └─────────┬──────────┘ p6
             │
             │
             │
  ───────────┴───────────
p12         p11           p13
```

## 代码演示



### 基础用法



**Precomputed box plot**

Draw boxes from precomputed five-number summaries.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const data = [
    { x: 'Oceania', y: [1, 9, 16, 22, 24] },
    { x: 'East Europe', y: [1, 5, 8, 12, 16] },
    { x: 'Australia', y: [1, 8, 12, 19, 26] },
    { x: 'South America', y: [2, 8, 12, 21, 28] },
    { x: 'North Africa', y: [1, 8, 14, 18, 24] },
    { x: 'North America', y: [3, 10, 17, 28, 30] },
    { x: 'West Europe', y: [1, 7, 10, 17, 22] },
    { x: 'West Africa', y: [1, 6, 8, 13, 16] },
  ];

  const config = {
    data: {
      value: data,
    },
    xField: 'x',
    yField: 'y',
    style: {
      stroke: '#545454',
      fill: '#1890FF',
      fillOpacity: 0.3,
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



### 颜色映射



**Colored box plots**

Color each group of precomputed box plots.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const data = [
    { x: 'Oceania', y: [1, 9, 16, 22, 24] },
    { x: 'East Europe', y: [1, 5, 8, 12, 16] },
    { x: 'Australia', y: [1, 8, 12, 19, 26] },
    { x: 'South America', y: [2, 8, 12, 21, 28] },
    { x: 'North Africa', y: [1, 8, 14, 18, 24] },
    { x: 'North America', y: [3, 10, 17, 28, 30] },
    { x: 'West Europe', y: [1, 7, 10, 17, 22] },
    { x: 'West Africa', y: [1, 6, 8, 13, 16] },
  ];

  const config = {
    data: {
      value: data,
    },
    xField: 'x',
    yField: 'y',
    colorField: 'x',
    legend: false,
    style: {
      stroke: 'black',
    },
    scale: {
      x: { paddingInner: 0.6, paddingOuter: 0.3 },
      y: { zero: true },
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



### 分组箱线图



**Grouped box plots**

Compare distributions across measurement groups.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const data = [
    {
      Species: 'I. setosa',
      type: 'SepalLength',
      value: 5.1,
      bin: [4.3, 4.8, 5, 5.2, 5.8],
    },
    {
      Species: 'I. setosa',
      type: 'SepalWidth',
      value: 3.5,
      bin: [2.3, 3.2, 3.4, 3.7, 4.4],
    },
    {
      Species: 'I. setosa',
      type: 'PetalLength',
      value: 1.4,
      bin: [1, 1.4, 1.5, 1.6, 1.9],
    },
    {
      Species: 'I. setosa',
      type: 'PetalWidth',
      value: 0.2,
      bin: [0.1, 0.2, 0.2, 0.3, 0.6],
    },
    {
      Species: 'I. versicolor',
      type: 'SepalLength',
      value: 7,
      bin: [4.9, 5.6, 5.9, 6.3, 7],
    },
    {
      Species: 'I. versicolor',
      type: 'SepalWidth',
      value: 3.2,
      bin: [2, 2.5, 2.8, 3, 3.4],
    },
    {
      Species: 'I. versicolor',
      type: 'PetalLength',
      value: 4.7,
      bin: [3, 4, 4.35, 4.6, 5.1],
    },
    {
      Species: 'I. versicolor',
      type: 'PetalWidth',
      value: 1.4,
      bin: [1, 1.2, 1.3, 1.5, 1.8],
    },
    {
      Species: 'I. virginica',
      type: 'SepalLength',
      value: 6.3,
      bin: [4.9, 6.2, 6.5, 6.9, 7.9],
    },
    {
      Species: 'I. virginica',
      type: 'SepalWidth',
      value: 3.3,
      bin: [2.2, 2.8, 3, 3.2, 3.8],
    },
    {
      Species: 'I. virginica',
      type: 'PetalLength',
      value: 6,
      bin: [4.5, 5.1, 5.55, 5.9, 6.9],
    },
    {
      Species: 'I. virginica',
      type: 'PetalWidth',
      value: 2.5,
      bin: [1.4, 1.8, 2, 2.3, 2.5],
    },
  ];

  const config = {
    data: {
      value: data,
    },
    xField: 'type',
    yField: 'bin',
    colorField: 'Species',
    seriesField: 'Species',
    style: {
      stroke: 'black',
    },
    scale: {
      x: { paddingInner: 0.2, paddingOuter: 0.1 },
      y: { zero: true },
      series: { paddingInner: 0.3, paddingOuter: 0.1 },
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



### 高阶标记

通过 `boxType: 'boxplot'` 指定，默认值为 `box`。

`box` 标记与 `boxplot` 标记的区别在于：

- `box` 是原子标记，需要开发者手动指定 5 个统计点的数据
- `boxplot` 是高阶标记，自带数据分组和数据统计聚合功能

因此，`box` 更适用于后端对超大数据进行计算和统计之后的可视化展示，而 `boxplot` 更适合用于前端数据的探索和分析过程。



**Box plots without outliers**

Compute boxes from raw values and hide outlier points.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/morley.json',
    },
    boxType: 'boxplot',
    xField: 'Expt',
    yField: 'Speed',
    style: {
      point: false,
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



### 预处理箱线图 tooltip 配置



**Precomputed box tooltip**

Hover to see precomputed quartiles and other statistics.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const data = [
    { x: 'Oceania', y: [1, 9, 16, 22, 24] },
    { x: 'East Europe', y: [1, 5, 8, 12, 16] },
    { x: 'Australia', y: [1, 8, 12, 19, 26] },
    { x: 'South America', y: [2, 8, 12, 21, 28] },
    { x: 'North Africa', y: [1, 8, 14, 18, 24] },
    { x: 'North America', y: [3, 10, 17, 28, 30] },
    { x: 'West Europe', y: [1, 7, 10, 17, 22] },
    { x: 'West Africa', y: [1, 6, 8, 13, 16] },
  ];

  const config = {
    data: {
      value: data,
    },
    xField: 'x',
    yField: 'y',
    scale: { x: { paddingInner: 0.6, paddingOuter: 0.3 }, y: { zero: true } },
    tooltip: {
      items: [
        { name: '最低值', channel: 'y' },
        { name: '下四分位数', channel: 'y1' },
        { name: '最低值', channel: 'y2' },
        { name: '上四分位数', channel: 'y3' },
        { name: '最高值', channel: 'y4' },
      ],
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



### 径向箱线图



**Polar box plot**

Arrange boxes around a circle to compare groups.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const data = [
    { x: 'Oceania', y: [1, 9, 16, 22, 24] },
    { x: 'East Europe', y: [1, 5, 8, 12, 16] },
    { x: 'Australia', y: [1, 8, 12, 19, 26] },
    { x: 'South America', y: [2, 8, 12, 21, 28] },
    { x: 'North Africa', y: [1, 8, 14, 18, 24] },
    { x: 'North America', y: [3, 10, 17, 28, 30] },
    { x: 'West Europe', y: [1, 7, 10, 17, 22] },
    { x: 'West Africa', y: [1, 6, 8, 13, 16] },
  ];

  const config = {
    data: {
      value: data,
    },
    xField: 'x',
    yField: 'y',
    colorField: 'x',
    scale: { x: { paddingInner: 0.6, paddingOuter: 0.3 }, y: { zero: true } },
    coordinateType: 'polar',
    innerRadius: 0.2,
    style: { stroke: 'black' },
    axis: { y: { tickCount: 5 } },
    legend: false,
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](#data) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| seriesField | 多箱线图区分字段 | string（可选） | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
| boxType | 标记类型，可选值为 `box` 和 `boxplot`。 `box` 是原子标记，需要开发者手动指定 5 个统计点的数据; `boxplot` 是高阶标记，自带数据分组和数据统计聚合功能； | box \| boxplot | `box` |
| transpose | 是否开启坐标转置 | boolean | - |
| title | 用于指定图表的标题内容，详见[标题](/options/plots/title) | object（可选） | - |
| axis | 用于建立数据与视觉位置的映射关系，详见[坐标轴](/options/plots/axis) | object（可选） | - |
| legend | 图表的辅助元素，使用颜色、大小、形状区分不同的数据类型，用于图表中数据的筛选，详见[图例](/options/plots/legend) | object（可选） | - |
| scrollbar | 用于过滤数据，可以和 x 或者 y 通道绑定，详见[滚动条](/options/plots/scrollbar) | object（可选） | - |
| slider | 用于过滤数据，让用户在数据量较大的情况下一次只用关注局部的数据，是一种辅助看数据的组件，详见[滑块](/options/plots/slider) | object（可选） | - |
| label | 数据标签是给图表添加标注的手段之一，详见[标签](/options/plots/label) | object（可选） | - |
| tooltip | 用于动态展示数据点的详细信息，详见[提示](/options/plots/tooltip) | object（可选） | - |
| style | 视觉样式，配置项详见[绘图属性](/options/plots/style#绘图属性) | object（可选） | - |
| theme | 用于控制图表的整体外观，包括颜色、字体、边距等视觉属性，详见[主题](/options/plots/theme/overview) | string \| object（可选） | `light` |
| onReady | 图表加载回调，用于后续的事件[事件](/options/plots/event)绑定 | Function（可选） | - |
| scale | 将抽象数据映射为视觉数据，详见[比例尺](/options/plots/scale/overview) | object（可选） | - |
| animate | 动画作为可视化的重要组成部分，能显著提高数据可视化的表现力，详见[动画](/options/plots/animate/overview) | object（可选） | - |
| interaction | 提供了按需探索数据的能力，详见[交互](/options/plots/interaction/overview) | object（可选） | - |
| state | 实现交互反馈、高亮、选中等效果，详见[状态](/options/plots/state)，不同交互下图表样式 | object（可选） | - |
| annotations | 视图好比一个画板，`Box` 组件默认在其上绘制了一个箱线图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

### data

data 的数据类型取决于 `boxType`，更多参考图表示例。

- **box**: `yField` 映射的字段需要包含 `[min, q1, q2, q3, max]`
- **boxplot**: 对更具 `xField` 映射的字段进行聚合，聚合后至少能满足 `[min, q1, q2, q3, max, [Outliers]]` 的要求

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## More examples

**Box plots with outliers**

Compute boxes from raw values and mark outliers.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/morley.json',
    },
    boxType: 'boxplot',
    xField: 'Expt',
    yField: 'Speed',
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```

**Grouped boxes and outliers**

Compare flipper lengths by species and sex, with outliers.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/penguins.json',
    },
    boxType: 'boxplot',
    xField: 'species',
    yField: 'flipper_length_mm',
    colorField: 'sex',
    seriesField: 'sex',
    transpose: true, // 开启坐标转置
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```

**Single-variable box plot**

Show one experiment's distribution in a horizontal box.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const config = {
    height: 120,
    autoFit: false,
    inset: 6,
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/morley.json',
      transform: [{ type: 'filter', callback: (d) => d.Expt === 1 }],
    },
    boxType: 'boxplot',
    yField: 'Speed',
    coordinate: { transform: [{ type: 'transpose' }] },
    style: { boxFill: '#aaa', pointStroke: '#000' },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```

**Computed box tooltip**

Hover to see statistics calculated from raw observations.

```playground
import { Box } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBox = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/morley.json',
    },
    boxType: 'boxplot',
    xField: 'Expt',
    yField: 'Speed',
    tooltip: {
      boxTitle: { channel: 'y3' },
      boxItems: [
        { name: '最低值', channel: 'y' },
        { name: '下四分位数', channel: 'y1' },
        { name: '最低值', channel: 'y2' },
        { name: '上四分位数', channel: 'y3' },
        { name: '最高值', channel: 'y4' },
      ],
      pointTitle: { channel: 'x' },
      pointItems: [{ channel: 'y', color: 'red', name: '异常点' }],
    },
    style: {
      pointFill: 'red',
      pointStroke: 'red',
    },
  };
  return <Box {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBox />);
```
