# RadialBar

## 简介

玉珏图（RadialBar）又名环形柱状图，是柱状图关于笛卡尔坐标系转换到极坐标系的仿射变换。其意义和用法与柱状图类似。

玉珏图有半径反馈效应。由于玉珏图中是用角度表示每个珏环数值的大小，角度是决定性因素。所以，哪怕外侧（半径大的）珏环的数值小于内侧（半径小的）珏环，外侧的每个珏环会相对的比里面的珏环更长。这会造成视觉上的误解。

而且因为我们的视觉系统更善于比较直线，所以笛卡尔坐标系更适合于比较各个分类的数值比较。所以玉珏图从实用的角度去看，其更多的是一种审美上的需求。。

## 代码演示



### 基础用法



**Star count radial bars**

Compare project star counts by arc length.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { name: 'X6', star: 297 },
  { name: 'G', star: 506 },
  { name: 'AVA', star: 805 },
  { name: 'G2Plot', star: 1478 },
  { name: 'L7', star: 2029 },
  { name: 'G6', star: 7100 },
  { name: 'F2', star: 7346 },
  { name: 'G2', star: 10178 },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'name',
    yField: 'star',
    radius: 1,
    innerRadius: 0.2,
    tooltip: {
      items: ['star'],
    },
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```



### 带圆角



**Rounded radial bars**

Round both ends of each arc.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { name: 'X6', star: 297 },
  { name: 'G', star: 506 },
  { name: 'AVA', star: 805 },
  { name: 'G2Plot', star: 1478 },
  { name: 'L7', star: 2029 },
  { name: 'G6', star: 7100 },
  { name: 'F2', star: 7346 },
  { name: 'G2', star: 10178 },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'name',
    yField: 'star',
    radius: 1,
    innerRadius: 0.2,
    style: {
      radius: 26, // 圆角
    },
    scale: {
      y: { nice: true },
    },
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```



### 自定义颜色



**Radial bar colors by value**

Color arcs according to star counts.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { name: 'X6', star: 297 },
  { name: 'G', star: 506 },
  { name: 'AVA', star: 805 },
  { name: 'G2Plot', star: 1478 },
  { name: 'L7', star: 2029 },
  { name: 'G6', star: 7100 },
  { name: 'F2', star: 7346 },
  { name: 'G2', star: 10178 },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'name',
    yField: 'star',
    radius: 0.8,
    innerRadius: 0.2,
    tooltip: {
      items: ['star'],
    },
    // colorField: 'star', // 会默认给颜色
    style: {
      fill: ({ star }) => {
        if (star > 10000) {
          return '#36c361';
        } else if (star > 1000) {
          return '#2194ff';
        }
        return '#ff4d4f';
      },
    },
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```



### 堆叠



**Stacked radial bars**

Stack multiple series into a single arc per category.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    year: '1991',
    value: 3,
    type: 'Lon',
  },
  {
    year: '1992',
    value: 4,
    type: 'Lon',
  },
  {
    year: '1993',
    value: 3.5,
    type: 'Lon',
  },
  {
    year: '1994',
    value: 5,
    type: 'Lon',
  },
  {
    year: '1995',
    value: 4.9,
    type: 'Lon',
  },
  {
    year: '1996',
    value: 6,
    type: 'Lon',
  },
  {
    year: '1997',
    value: 7,
    type: 'Lon',
  },
  {
    year: '1998',
    value: 9,
    type: 'Lon',
  },
  {
    year: '1999',
    value: 13,
    type: 'Lon',
  },
  {
    year: '1991',
    value: 3,
    type: 'Bor',
  },
  {
    year: '1992',
    value: 4,
    type: 'Bor',
  },
  {
    year: '1993',
    value: 3.5,
    type: 'Bor',
  },
  {
    year: '1994',
    value: 5,
    type: 'Bor',
  },
  {
    year: '1995',
    value: 4.9,
    type: 'Bor',
  },
  {
    year: '1996',
    value: 6,
    type: 'Bor',
  },
  {
    year: '1997',
    value: 7,
    type: 'Bor',
  },
  {
    year: '1998',
    value: 9,
    type: 'Bor',
  },
  {
    year: '1999',
    value: 13,
    type: 'Bor',
  },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    stack: true,
    colorField: 'type',
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```



### 带背景



**Radial bars with tracks**

Compare project star counts against faint circular tracks.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { name: 'X6', star: 297 },
  { name: 'G', star: 506 },
  { name: 'AVA', star: 805 },
  { name: 'G2Plot', star: 1478 },
  { name: 'L7', star: 2029 },
  { name: 'G6', star: 7100 },
  { name: 'F2', star: 7346 },
  { name: 'G2', star: 10178 },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'name',
    yField: 'star',
    radius: 1,
    innerRadius: 0.2,
    tooltip: {
      items: ['star'],
    },
    legend: false,
    axis: {
      y: false,
    },
    markBackground: {
      opacity: 0.25,
    },
    scale: {
      y: {
        domain: [0, 12000], // 设定范围用于背景图的渲染获取最大值
      },
    },
    style: {
      radius: 180,
      fill: ({ star }) => {
        if (star > 10000) {
          return '#6349ec';
        } else if (star > 1000) {
          return '#ff9300';
        }
        return '#ff93a7';
      },
    },
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```




## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| colorField | 颜色映射通道，详见[color](/options/plots/color) | string（可选） | - |
| radius | 半径 | number[0~1]  | - |
| innerRadius | 内径 | number[0~1]  | 0 |
| startAngle | 起始角度 | number  | - |
| endAngle | 起始角度 | number  | - |
| stack | 是否堆叠，参见[堆叠示例](#example-radial-bar-stacked) | boolean\|[Stack](/components/plots/column#stack) | false |
| group | 是否分组，参见[分组示例](#example-radial-bar-grouped) | boolean\|[Group](/components/plots/column#group) | false |
| markBackground | 元素背景配置，和配置柱子无区别，可以看做是放置于底层的 Column 组件，需要配置 `scale.y.domain` 才能生效 | [MarkBackground](#markbackground) | - |
| title | 用于指定图表的标题内容，详见[标题](/options/plots/title) | object（可选） | - |
| legend | 图表的辅助元素，使用颜色、大小、形状区分不同的数据类型，用于图表中数据的筛选，详见[图例](/options/plots/legend) | object（可选） | - |
| label | 数据标签是给图表添加标注的手段之一，详见[标签](/options/plots/label) | object（可选） | - |
| tooltip | 用于动态展示数据点的详细信息，详见[提示](/options/plots/tooltip) | object（可选） | - |
| style | 视觉样式，配置项详见[绘图属性](/options/plots/style#绘图属性) | object（可选） | - |
| theme | 用于控制图表的整体外观，包括颜色、字体、边距等视觉属性，详见[主题](/options/plots/theme/overview) | string \| object（可选） | `light` |
| onReady | 图表加载回调，用于后续的事件[事件](/options/plots/event)绑定 | Function（可选） | - |
| scale | 将抽象数据映射为视觉数据，详见[比例尺](/options/plots/scale/overview) | object（可选） | - |
| animate | 动画作为可视化的重要组成部分，能显著提高数据可视化的表现力，详见[动画](/options/plots/animate/overview) | object（可选） | - |
| interaction | 提供了按需探索数据的能力，详见[交互](/options/plots/interaction/overview) | object（可选） | - |
| state | 实现交互反馈、高亮、选中等效果，详见[状态](/options/plots/state)，不同交互下图表样式 | object（可选） | - |
| annotations | 视图好比一个画板，`RadailBar` 组件默认在其上绘制了一个玉珏图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

### MarkBackground

```ts
type MarkBackground = {
  /** background 样式 */
  style?: ShapeAttrs;
  [key: string]: any
};
```

style 配置可以参考[配置图形样式](/options/plots/style#配置图形样式)

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## More examples

**Grouped radial bars**

Draw colored arcs side by side within each group.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    year: '1991',
    value: 3,
    type: 'Lon',
  },
  {
    year: '1992',
    value: 4,
    type: 'Lon',
  },
  {
    year: '1993',
    value: 3.5,
    type: 'Lon',
  },
  {
    year: '1994',
    value: 5,
    type: 'Lon',
  },
  {
    year: '1995',
    value: 4.9,
    type: 'Lon',
  },
  {
    year: '1996',
    value: 6,
    type: 'Lon',
  },
  {
    year: '1997',
    value: 7,
    type: 'Lon',
  },
  {
    year: '1998',
    value: 9,
    type: 'Lon',
  },
  {
    year: '1999',
    value: 13,
    type: 'Lon',
  },
  {
    year: '1991',
    value: 3,
    type: 'Bor',
  },
  {
    year: '1992',
    value: 4,
    type: 'Bor',
  },
  {
    year: '1993',
    value: 3.5,
    type: 'Bor',
  },
  {
    year: '1994',
    value: 5,
    type: 'Bor',
  },
  {
    year: '1995',
    value: 4.9,
    type: 'Bor',
  },
  {
    year: '1996',
    value: 6,
    type: 'Bor',
  },
  {
    year: '1997',
    value: 7,
    type: 'Bor',
  },
  {
    year: '1998',
    value: 9,
    type: 'Bor',
  },
  {
    year: '1999',
    value: 13,
    type: 'Bor',
  },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    group: true,
    colorField: 'type',
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```

**Fixed-width radial bars**

Keep arc thickness fixed and show counts by length.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { term: 'Zombieland', count: 9 },
  { term: 'Wieners', count: 8 },
  { term: 'Toy Story', count: 8 },
  { term: 'trashkannon', count: 7 },
  { term: 'the GROWLERS', count: 6 },
  { term: 'mudweiser', count: 6 },
  { term: 'ThunderCats', count: 4 },
  { term: 'The Taqwacores - Motion Picture', count: 4 },
  { term: 'The Shawshank Redemption', count: 2 },
  { term: 'The Olivia Experiment', count: 1 },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'term',
    yField: 'count',
    startAngle: Math.PI * 0.5,
    radius: 1,
    innerRadius: 0.2,
    legend: false,
    axis: { y: false },
    tooltip: {
      items: ['count'],
    },
    sizeField: 10,
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```

**Activity rings**

Show progress on activity goals with rings and icons.

```playground
import { RadialBar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    name: 'activity1',
    percent: 2370,
    color: '#1ad5de',
    icon: 'https://gw.alipayobjects.com/zos/antfincdn/ck11Y6aRrz/shangjiantou.png',
  },
  {
    name: 'activity2',
    percent: 800,
    color: '#a0ff03',
    icon: 'https://gw.alipayobjects.com/zos/antfincdn/zY2JB7hhrO/shuangjiantou.png',
  },
  {
    name: 'activity3',
    percent: 650,
    color: '#e90b3a',
    icon: 'https://gw.alipayobjects.com/zos/antfincdn/%24qBxSxdK05/jiantou.png',
  },
];

const DemoRadialBar = () => {
  const config = {
    data,
    xField: 'name',
    yField: 'percent',
    width: 400,
    height: 244,
    autoFit: false,
    appendPadding: [50, 0, 50, 0],
    radius: 1,
    innerRadius: 0.2,
    style: {
      radius: 26, // 圆角
    },
    theme: 'dark',
    colorField: 'name',
    colorKey: 'color',
    legend: false,
    axis: { x: false, y: false },
    markBackground: {
      opacity: 0.25,
      color: 'color',
    },
    scale: {
      y: {
        domain: [0, 12000], // 设定范围用于背景图的渲染获取最大值
      },
    },
  };
  return <RadialBar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRadialBar />);
```
