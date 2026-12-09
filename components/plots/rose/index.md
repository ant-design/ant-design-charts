# Rose 玫瑰图

## 简介

玫瑰图（Rose）又称南丁格尔玫瑰图（Nightingale Rose Chart），是条形图与饼图的变形，由弗洛伦斯・南丁格尔在克里米亚战争期间首创。其核心特征包括：

- 环形放射结构：将圆形划分为多个扇形区域，每个扇形的半径和角度同时编码数据（传统饼图仅用角度）。
- 双重数据维度：
  - 扇形角度：通常代表分类占比（与饼图类似）。
  - 半径长度：代表数值大小（类似条形图的高度）。
- 花瓣式视觉隐喻：通过花瓣的 “大小” 与 “宽窄” 直观传递数据差异，适合展示周期性或分类数据。

## 代码演示



### 基础用法



**分类玫瑰图**

用扇区半径比较各类别数值。

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    autoFit: false,
    data: [
      { value: 40, name: 'rose 1' },
      { value: 33, name: 'rose 2' },
      { value: 28, name: 'rose 3' },
      { value: 22, name: 'rose 4' },
      { value: 20, name: 'rose 5' },
      { value: 15, name: 'rose 6' },
      { value: 12, name: 'rose 7' },
      { value: 10, name: 'rose 8' },
    ],
    xField: 'name',
    yField: 'value',
    innerRadius: 0.2,
    colorField: 'name',
    style: {
      radius: 5,
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```



### 添加标签



**带标签的玫瑰图**

在扇区附近直接显示类别名称。

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    data: [
      { value: 30, name: 'rose 1' },
      { value: 28, name: 'rose 2' },
      { value: 26, name: 'rose 3' },
      { value: 24, name: 'rose 4' },
      { value: 22, name: 'rose 5' },
      { value: 20, name: 'rose 6' },
      { value: 18, name: 'rose 7' },
      { value: 16, name: 'rose 8' },
    ],
    xField: 'name',
    yField: 'value',
    colorField: 'name',
    innerRadius: 0.2,
    scale: { x: { padding: 0 } },
    axis: false,
    legend: false,
    label: {
      text: 'value',
      position: 'outside',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```



### 堆叠



**堆叠人口玫瑰图**

按年龄堆叠扇区，比较各地区人口构成。

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const colors = ['#98abc5', '#8a89a6', '#7b6888', '#6b486b', '#a05d56', '#d0743c', '#ff8c00'];

  const config = {
    width: 800,
    height: 800,
    autoFit: false,
    innerRadius: 0.4,
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/rose-stacked-rose.json',
      transform: [
        {
          type: 'fold',
          fields: [
            'Under 5 Years',
            '5 to 13 Years',
            '14 to 17 Years',
            '18 to 24 Years',
            '25 to 44 Years',
            '45 to 64 Years',
            '65 Years and Over',
          ],
          key: 'Age',
          value: 'Population',
        },
      ],
    },
    xField: 'State',
    yField: 'Population',
    colorField: 'Age',
    stack: true,
    scale: {
      y: { type: 'sqrt' },
      color: {
        range: colors,
      },
    },
    axis: {
      x: { position: 'inner' },
      y: {
        labelFormatter: '~s',
        tickFilter: (_, i) => i !== 0,
        direction: 'center',
      },
    },
    legend: { color: { position: 'center', display: 'grid', gridCol: 1 } },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```



### 添加交互



**环形玫瑰图**

保留中央留白，按年份比较人口。

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    data: [
      { year: '2001', population: 41.8 },
      { year: '2002', population: 38 },
      { year: '2003', population: 33.7 },
      { year: '2004', population: 30.7 },
      { year: '2005', population: 25.8 },
      { year: '2006', population: 31.7 },
      { year: '2007', population: 33 },
      { year: '2008', population: 46 },
      { year: '2009', population: 38.3 },
      { year: '2010', population: 28 },
      { year: '2011', population: 42.5 },
      { year: '2012', population: 30.3 },
    ],
    xField: 'year',
    yField: 'population',
    colorField: 'year',
    innerRadius: 0.2,
    state: {
      active: {
        fill: '#288AFF',
        stroke: 'black',
        lineWidth: 1,
        zIndex: 101,
      },
      inactive: {
        opacity: 0.5,
        zIndex: 100,
      },
    },
    legend: {
      color: {
        position: 'right',
        layout: {
          justifyContent: 'center',
        },
      },
    },
    interaction: {
      elementHighlight: true,
    },
    scale: { x: { padding: 0 } },
    axis: false,
    style: {
      lineWidth: 1,
      stroke: '#fff',
    },
    label: {
      text: 'year',
      fontSize: 16,
      fontWeight: 800,
      position: 'inside',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```



### 风向图



**风向与风速**

按风向堆叠风速等级，展示频率分布。

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { direction: 'N', level: '< 0.5 m/s', value: 1.81 },
  { direction: 'N', level: '0.5-2 m/s', value: 1.78 },
  { direction: 'N', level: '2-4 m/s', value: 0.16 },
  { direction: 'N', level: '4-6 m/s', value: 0.0 },
  { direction: 'N', level: '6-8 m/s', value: 0.0 },
  { direction: 'N', level: '8-10 m/s', value: 0.0 },
  { direction: 'N', level: '> 10 m/s', value: 0.0 },
  { direction: 'NNE', level: '< 0.5 m/s', value: 0.62 },
  { direction: 'NNE', level: '0.5-2 m/s', value: 1.09 },
  { direction: 'NNE', level: '2-4 m/s', value: 0.0 },
  { direction: 'NNE', level: '4-6 m/s', value: 0.0 },
  { direction: 'NNE', level: '6-8 m/s', value: 0.0 },
  { direction: 'NNE', level: '8-10 m/s', value: 0.0 },
  { direction: 'NNE', level: '> 10 m/s', value: 0.0 },
  { direction: 'NE', level: '< 0.5 m/s', value: 0.82 },
  { direction: 'NE', level: '0.5-2 m/s', value: 0.82 },
  { direction: 'NE', level: '2-4 m/s', value: 0.07 },
  { direction: 'NE', level: '4-6 m/s', value: 0.0 },
  { direction: 'NE', level: '6-8 m/s', value: 0.0 },
  { direction: 'NE', level: '8-10 m/s', value: 0.0 },
  { direction: 'NE', level: '> 10 m/s', value: 0.0 },
  { direction: 'ENE', level: '< 0.5 m/s', value: 0.59 },
  { direction: 'ENE', level: '0.5-2 m/s', value: 1.22 },
  { direction: 'ENE', level: '2-4 m/s', value: 0.07 },
  { direction: 'ENE', level: '4-6 m/s', value: 0.0 },
  { direction: 'ENE', level: '6-8 m/s', value: 0.0 },
  { direction: 'ENE', level: '8-10 m/s', value: 0.0 },
  { direction: 'ENE', level: '> 10 m/s', value: 0.0 },
  { direction: 'E', level: '< 0.5 m/s', value: 0.62 },
  { direction: 'E', level: '0.5-2 m/s', value: 2.2 },
  { direction: 'E', level: '2-4 m/s', value: 0.49 },
  { direction: 'E', level: '4-6 m/s', value: 0.0 },
  { direction: 'E', level: '6-8 m/s', value: 0.0 },
  { direction: 'E', level: '8-10 m/s', value: 0.0 },
  { direction: 'E', level: '> 10 m/s', value: 0.0 },
  { direction: 'ESE', level: '< 0.5 m/s', value: 1.22 },
  { direction: 'ESE', level: '0.5-2 m/s', value: 2.01 },
  { direction: 'ESE', level: '2-4 m/s', value: 1.55 },
  { direction: 'ESE', level: '4-6 m/s', value: 0.3 },
  { direction: 'ESE', level: '6-8 m/s', value: 0.13 },
  { direction: 'ESE', level: '8-10 m/s', value: 0.0 },
  { direction: 'ESE', level: '> 10 m/s', value: 0.0 },
  { direction: 'SE', level: '< 0.5 m/s', value: 1.61 },
  { direction: 'SE', level: '0.5-2 m/s', value: 3.06 },
  { direction: 'SE', level: '2-4 m/s', value: 2.37 },
  { direction: 'SE', level: '4-6 m/s', value: 2.14 },
  { direction: 'SE', level: '6-8 m/s', value: 1.74 },
  { direction: 'SE', level: '8-10 m/s', value: 0.39 },
  { direction: 'SE', level: '> 10 m/s', value: 0.13 },
  { direction: 'SSE', level: '< 0.5 m/s', value: 2.04 },
  { direction: 'SSE', level: '0.5-2 m/s', value: 3.42 },
  { direction: 'SSE', level: '2-4 m/s', value: 1.97 },
  { direction: 'SSE', level: '4-6 m/s', value: 0.86 },
  { direction: 'SSE', level: '6-8 m/s', value: 0.53 },
  { direction: 'SSE', level: '8-10 m/s', value: 0.49 },
  { direction: 'SSE', level: '> 10 m/s', value: 0.0 },
  { direction: 'S', level: '< 0.5 m/s', value: 2.66 },
  { direction: 'S', level: '0.5-2 m/s', value: 4.74 },
  { direction: 'S', level: '2-4 m/s', value: 0.64 },
  { direction: 'S', level: '4-6 m/s', value: 0.0 },
  { direction: 'S', level: '6-8 m/s', value: 0.0 },
  { direction: 'S', level: '8-10 m/s', value: 0.49 },
  { direction: 'S', level: '> 10 m/s', value: 0.0 },
  { direction: 'SSW', level: '< 0.5 m/s', value: 2.96 },
  { direction: 'SSW', level: '0.5-2 m/s', value: 4.23 },
  { direction: 'SSW', level: '2-4 m/s', value: 0.34 },
  { direction: 'SSW', level: '4-6 m/s', value: 1.03 },
  { direction: 'SSW', level: '6-8 m/s', value: 0.3 },
  { direction: 'SSW', level: '8-10 m/s', value: 0.0 },
  { direction: 'SSW', level: '> 10 m/s', value: 0.0 },
  { direction: 'SW', level: '< 0.5 m/s', value: 2.53 },
  { direction: 'SW', level: '0.5-2 m/s', value: 4.01 },
  { direction: 'SW', level: '2-4 m/s', value: 1.22 },
  { direction: 'SW', level: '4-6 m/s', value: 0.49 },
  { direction: 'SW', level: '6-8 m/s', value: 0.13 },
  { direction: 'SW', level: '8-10 m/s', value: 0.0 },
  { direction: 'SW', level: '> 10 m/s', value: 0.0 },
  { direction: 'WSW', level: '< 0.5 m/s', value: 1.97 },
  { direction: 'WSW', level: '0.5-2 m/s', value: 2.66 },
  { direction: 'WSW', level: '2-4 m/s', value: 1.97 },
  { direction: 'WSW', level: '4-6 m/s', value: 0.79 },
  { direction: 'WSW', level: '6-8 m/s', value: 0.3 },
  { direction: 'WSW', level: '8-10 m/s', value: 0.0 },
  { direction: 'WSW', level: '> 10 m/s', value: 0.0 },
  { direction: 'W', level: '< 0.5 m/s', value: 1.64 },
  { direction: 'W', level: '0.5-2 m/s', value: 1.71 },
  { direction: 'W', level: '2-4 m/s', value: 0.92 },
  { direction: 'W', level: '4-6 m/s', value: 1.45 },
  { direction: 'W', level: '6-8 m/s', value: 0.26 },
  { direction: 'W', level: '8-10 m/s', value: 0.1 },
  { direction: 'W', level: '> 10 m/s', value: 0.0 },
  { direction: 'WNW', level: '< 0.5 m/s', value: 1.32 },
  { direction: 'WNW', level: '0.5-2 m/s', value: 2.4 },
  { direction: 'WNW', level: '2-4 m/s', value: 0.99 },
  { direction: 'WNW', level: '4-6 m/s', value: 1.61 },
  { direction: 'WNW', level: '6-8 m/s', value: 0.33 },
  { direction: 'WNW', level: '8-10 m/s', value: 0.0 },
  { direction: 'WNW', level: '> 10 m/s', value: 0.0 },
  { direction: 'NW', level: '< 0.5 m/s', value: 1.58 },
  { direction: 'NW', level: '0.5-2 m/s', value: 4.28 },
  { direction: 'NW', level: '2-4 m/s', value: 1.28 },
  { direction: 'NW', level: '4-6 m/s', value: 0.76 },
  { direction: 'NW', level: '6-8 m/s', value: 0.66 },
  { direction: 'NW', level: '8-10 m/s', value: 0.69 },
  { direction: 'NW', level: '> 10 m/s', value: 0.03 },
  { direction: 'NNW', level: '< 0.5 m/s', value: 1.51 },
  { direction: 'NNW', level: '0.5-2 m/s', value: 5.0 },
  { direction: 'NNW', level: '2-4 m/s', value: 1.32 },
  { direction: 'NNW', level: '4-6 m/s', value: 0.13 },
  { direction: 'NNW', level: '6-8 m/s', value: 0.23 },
  { direction: 'NNW', level: '8-10 m/s', value: 0.13 },
  { direction: 'NNW', level: '> 10 m/s', value: 0.07 },
];

const colors = ['#E3F4BF', '#BEF7C8', '#86E6C8', '#36CFC9', '#209BDD', '#1581E6', '#0860BF'];

const DemoRose = () => {
  const config = {
    data,
    xField: 'direction',
    yField: 'value',
    colorField: 'level',
    sizeField: 18,
    stack: true,
    state: {
      active: {
        fill: '#288AFF',
        stroke: 'black',
        lineWidth: 1,
        zIndex: 101,
      },
      inactive: {
        opacity: 0.5,
        zIndex: 100,
      },
    },
    interaction: {
      elementHighlight: true,
      tooltip: {
        shared: true,
      },
    },
    scale: { x: { padding: 0 }, color: { range: colors } },
    axis: {
      x: {
        line: true,
        grid: true,
        gridLineDash: [0, 0],
        gridLineWidth: 1,
      },
      y: {
        title: false,
        line: true,
        gridLineWidth: 1,
      },
    },
    style: {
      lineWidth: 1,
      stroke: '#fff',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
| sizeField | 大小、大小映射字段 | number \| string（可选） | - |
| stack | 玫瑰图是否堆叠 | boolean\|[Stack](#stack) | false |
| group | 玫瑰图是否分组 | boolean\|[Group](#group) | false |
| radius | 半径 | number[0~1]  | - |
| innerRadius | 内径 | number[0~1]  | 0 |
| title | 用于指定图表的标题内容，详见[标题](/options/plots/title) | object（可选） | - |
| axis | 用于建立数据与视觉位置的映射关系，详见[坐标轴](/options/plots/axis) | object（可选） | - |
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
| annotations | 视图好比一个画板，`Rose` 组件默认在其上绘制了一个玫瑰图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


### Stack

| 属性    | 描述                      | 类型                 | 默认值 |
| ------- | ------------------------- | -------------------- | ------ |
| groupBy | 指定分组通道              | `string \| string[]` | `x`    |
| orderBy | 指定排序的数据            | `TransformOrder`     | null   |
| y       | y 通道选择的数据通道来源  | `'y'\|'y1'`          | `y`    |
| y1      | y1 通道选择的数据通道来源 | `'y'\|'y1'`          | `y1`   |
| reverse | 是否逆序                  | `boolean`            | false  |
| series  | 是否有分组字段            | `boolean`            | true   |


### Group

| 属性    | 描述                          | 类型               | 默认值     | 必选 |
| ------- | ----------------------------- | ------------------ | ---------- | ---- |
| groupBy | 数据分组的通道或通道组合      | string \| string[] | `x`        |      |
| orderBy | 分组内元素的排序规则          | TransformOrder     | () => null |      |
| reverse | 是否逆序排列分组内的元素      | boolean            | false      |      |
| padding | 分组内元素之间的间距（0 ~ 1） | number             | 0          |      |


## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。
