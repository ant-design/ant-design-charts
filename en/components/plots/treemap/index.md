# Treemap

## 简介

矩阵树图（Treemap）是一种将树状结构数据以嵌套矩形形式展示的可视化图表。其核心特征包括：

- 空间填充布局：用矩形面积表示数据大小，嵌套关系表示层级结构（父矩形包含子矩形）。
- 多维信息编码：
  - 面积 → 数值大小（如销售额、用户数），
  - 颜色 → 类别属性（如产品类型、地区），
  - 位置 → 层级归属（如父节点居中，子节点环绕）。
- 高效空间利用：在有限区域内展示大量层级数据，避免传统树状图的长分支问题。

## 代码演示



### 基础用法



**Hierarchy treemap**

Use nested rectangles for hierarchy and area for value.

```playground
import { Treemap } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoTreemap = () => {
  const data = {
    name: 'root',
    children: [
      { name: '分类 1', value: 560 },
      { name: '分类 2', value: 500 },
      { name: '分类 3', value: 150 },
      { name: '分类 4', value: 140 },
      { name: '分类 5', value: 115 },
      { name: '分类 6', value: 95 },
      { name: '分类 7', value: 90 },
      { name: '分类 8', value: 75 },
      { name: '分类 9', value: 98 },
      { name: '分类 10', value: 60 },
      { name: '分类 11', value: 45 },
      { name: '分类 12', value: 40 },
      { name: '分类 13', value: 40 },
      { name: '分类 14', value: 35 },
      { name: '分类 15', value: 40 },
      { name: '分类 16', value: 40 },
      { name: '分类 17', value: 40 },
      { name: '分类 18', value: 30 },
      { name: '分类 19', value: 28 },
      { name: '分类 20', value: 16 },
    ],
  };
  const config = {
    data,
    colorField: 'value',
    valueField: 'value',
    scale: {
      color: {
        range: [
          '#4e79a7',
          '#f28e2c',
          '#e15759',
          '#76b7b2',
          '#59a14f',
          '#edc949',
          '#af7aa1',
          '#ff9da7',
          '#9c755f',
          '#bab0ab',
        ],
      },
    },
    legend: false,
  };
  return <Treemap {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoTreemap />);
```



### 图表砖取



**Treemap drill-down**

Click a product category to see the next level.

```playground
import { Treemap } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoTreemap = () => {
  const config = {
    layout: { tile: 'treemapBinary', paddingInner: 5 },
    data: {
      name: '商品',
      children: [
        {
          name: '文具',
          children: [
            {
              name: '笔',
              children: [
                { name: '铅笔', value: 430 },
                { name: '圆珠笔', value: 530 },
                { name: '钢笔', value: 80 },
                { name: '水彩', value: 130 },
              ],
            },
            { name: '铅笔盒', value: 30 },
            { name: '直尺', value: 60 },
            { name: '笔记本', value: 160 },
            { name: '其他', value: 80 },
          ],
        },
        {
          name: '零食',
          children: [
            { name: '饼干', value: 280 },
            { name: '辣条', value: 150 },
            { name: '牛奶糖', value: 210 },
            { name: '泡泡糖', value: 80 },
            {
              name: '饮品',
              children: [
                { name: '可乐', value: 122 },
                { name: '矿泉水', value: 244 },
                { name: '果汁', value: 49 },
                { name: '牛奶', value: 82 },
              ],
            },
            { name: '其他', value: 40 },
          ],
        },
        { name: '其他', value: 450 },
      ],
    },
    valueFiled: 'value',
    style: {
      labelFill: '#000',
      labelStroke: '#fff',
      labelLineWidth: 1.5,
      labelFontSize: 14,
      labelPosition: 'top-left',
      labelDx: 5,
      labelDy: 5,
    },
    interaction: { treemapDrillDown: { breadCrumbY: 12, activeFill: '#873bf4' } },
  };
  return <Treemap {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoTreemap />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| valueField | 值映射字段 | string | - |
| layout | [布局](#layout) | object | - |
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
| annotations | 视图好比一个画板，`Treemap` 组件默认在其上绘制了一个矩阵树图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

### layout

| 属性 | 说明  | 类型   | 默认值 |
| ------- | -------- | -------- | ------- |
| tile    | 布局方式                                                                                                      | `'treemapBinary' \| 'treemapDice' \| 'treemapSlice' \| 'treemapSliceDice' \| 'treemapSquarify' \| 'treemapResquarify'` | `'treemapSquarify'` |
| paddingInner | 内距，另外还有 `paddingOuter \| paddingTop \| paddingBottom \| paddingRight \| paddingLeft` | `number`   | 0  |
| sort    | 排序规则        | `(a: any, b: any): number`   | `(a, b) => b.value - a.value` |
| layer   | 渲染层级  | `number \| (d) => number`  | 0   |


## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。
