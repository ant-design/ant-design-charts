# Fishbone 鱼骨图

鱼骨图，又名石川图，用于系统地分析问题根本原因的图表工具，通过将问题分解为多个因素，帮助识别和解决问题。

```js
import { Fishbone } from '@ant-design/charts';
```

## 何时使用

鱼骨分析法又名因果分析法，由日本管理大师石川馨先生发展而来，是一种透过现象看本质的分析方法，可以帮助我们快速找出引发问题的根本原因。

鱼骨分析法的基本原理是针对一个问题（作为鱼头），列明产生问题的大要因（鱼骨主干），从大要因继续深入细分，挖掘小要因（鱼骨分支），如此一层层挖掘分析下去，直至找出可以解决问题的方法或者行动的步骤。

## 代码演示

<!-- prettier-ignore -->


**鱼骨图定位原因**

按分支整理问题的潜在原因。

```playground tsx component
import { Fishbone, type FishboneOptions } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Product Profitability Below Expectations',
  children: [
    {
      id: 'Problem Description',
      children: [
        { id: 'Brand Sales Volume' },
        { id: 'Market Capacity' },
        { id: 'Brand Market Share' },
        { id: 'Total Contribution Margin' },
      ],
    },
    {
      id: 'Brand Positioning',
      children: [{ id: 'Packaging' }, { id: 'Brand Name' }, { id: 'Selling Price' }, { id: 'Product Specifications' }],
    },
    {
      id: 'Distribution Channels',
      children: [{ id: 'Region' }, { id: 'Channel' }, { id: 'Customer Type' }, { id: 'Sales Personnel Coverage' }],
    },
    {
      id: 'Market Awareness',
      children: [
        { id: 'Regional Weighting' },
        { id: 'Media Mix' },
        { id: 'Advertising Investment' },
        { id: 'Quality Perception' },
      ],
    },
    {
      id: 'Trial Purchase',
      children: [
        { id: 'In-store Display' },
        { id: 'Promotion Type' },
        { id: 'Timing of Promotion' },
        { id: 'Supply Assurance' },
      ],
    },
    {
      id: 'Repeat Purchase',
      children: [
        { id: 'Consumer Profile' },
        { id: 'Usage Occasion' },
        { id: 'Frequency of Use' },
        { id: 'Returns Due to Product Issues' },
      ],
    },
  ],
};

export default () => {
  const options: FishboneOptions = {
    autoFit: 'view',
    data,
  };

  return <Fishbone {...options} />;
};
```




**决策鱼骨图**

用鱼骨分支组织决策因素。

```playground tsx component
import { Fishbone, type FishboneOptions } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Overcome procrastination',
  children: [
    {
      id: 'Perfectionism',
      children: [
        { id: 'Correctly assess the difficulty of things' },
        { id: 'Complete first, then improve' },
        { id: 'Just do it' },
      ],
    },
    {
      id: 'Improve concentration',
      children: [
        { id: 'Pomodoro Technique' },
        { id: 'Limited time, limited quantity, only do one thing at a time' },
        { id: 'Improve anti-interference ability, reduce interruptions' },
      ],
    },
    {
      id: 'Set a clear task management process',
      children: [
        { id: 'Set priorities for completed tasks' },
        { id: 'Break down specific executable goals' },
        { id: 'Collect-sort-sort-execute feedback-summary' },
      ],
    },
    {
      id: 'Establish positive feedback',
      children: [{ id: 'Do what you like' }, { id: 'Spiritual motivation' }, { id: 'Material motivation' }],
    },
    {
      id: 'Relax and enjoy',
      children: [
        { id: 'Focus on process rather than results' },
        { id: 'Driven by needs rather than anxiety' },
        { id: 'Accept and understand' },
      ],
    },
  ],
};

export default () => {
  const options: FishboneOptions = {
    autoFit: 'view',
    type: 'decision',
    data,
  };

  return <Fishbone {...options} />;
};
```




**鱼骨图间距**

通过布局参数调整分支和节点间距。

```playground tsx component
import { Fishbone, type FishboneOptions } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Product Profitability Below Expectations',
  children: [
    {
      id: 'Problem Description',
      children: [
        { id: 'Brand Sales Volume' },
        { id: 'Market Capacity' },
        { id: 'Brand Market Share' },
        { id: 'Total Contribution Margin' },
      ],
    },
    {
      id: 'Brand Positioning',
      children: [{ id: 'Packaging' }, { id: 'Brand Name' }, { id: 'Selling Price' }, { id: 'Product Specifications' }],
    },
    {
      id: 'Distribution Channels',
      children: [{ id: 'Region' }, { id: 'Channel' }, { id: 'Customer Type' }, { id: 'Sales Personnel Coverage' }],
    },
    {
      id: 'Market Awareness',
      children: [
        { id: 'Regional Weighting' },
        { id: 'Media Mix' },
        { id: 'Advertising Investment' },
        { id: 'Quality Perception' },
      ],
    },
    {
      id: 'Trial Purchase',
      children: [
        { id: 'In-store Display' },
        { id: 'Promotion Type' },
        { id: 'Timing of Promotion' },
        { id: 'Supply Assurance' },
      ],
    },
    {
      id: 'Repeat Purchase',
      children: [
        { id: 'Consumer Profile' },
        { id: 'Usage Occasion' },
        { id: 'Frequency of Use' },
        { id: 'Returns Due to Product Issues' },
      ],
    },
  ],
};

export default () => {
  const options: FishboneOptions = {
    autoFit: 'view',
    data,
    layout: {
      hGap: 40,
      vGap: 60,
      getRibSep: (node) => (node.depth === 0 ? 0 : -40),
    },
  };

  return <Fishbone {...options} />;
};
```



## API

通用配置参考：[图通用属性](./overview#图通用属性)

### Fishbone

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| type | 鱼骨图类型 | `cause` \| `decision` | `cause` |
| defaultExpandLevel | 默认展开层级，若不指定，将展开全部 | number | - |
| layout | 布局配置 | [Layout](#layout) | - |



### Data

支持两种数据格式：

1. **（👍 推荐）** 树图数据

类型定义：

```ts
type TreeData = {
  id: string;
  children?: TreeData[];
  [key: string]: unknown;
};
```

例如：

```ts
const data = {
  id: 'root',
  children: [
    {
      id: 'Child 1',
      value: 10,
      children: [
        { id: 'Sub 1-1', value: 5 },
        { id: 'Sub 1-2', value: 5 },
      ],
    },
    {
      id: 'Child 2',
      value: 20,
      children: [
        { id: 'Sub 2-1', value: 10 },
        { id: 'Sub 2-2', value: 10 },
      ],
    },
  ],
};
```

2. 图数据。若开启“展开-收起”交互，需确保数据中包含 `children` 字段。

```js
const graphData = {
  nodes: [
    { id: '1', data: { label: 'Node 1' }, children: ['2', '3'] },
    { id: '2', data: { label: 'Node 2' }, children: ['4'] },
    { id: '3', data: { label: 'Node 3' } },
    { id: '4', data: { label: 'Node 4' } },
  ],
  edges: [
    { source: '1', target: '2' },
    { source: '1', target: '3' },
    { source: '2', target: '4' },
  ],
};
```




### Layout

鱼骨图布局。参数如下：

| 属性      | 说明         | 类型                       | 默认值           |
| --------- | ------------ | -------------------------- | ---------------- |
| type      | 布局类型     | string                     | `fishbone`       |
| direction | 排布方向     | `RL` \| `LR`               | `RL`             |
| vGap      | 设置垂直间距 | number                     | 默认使用节点高度 |
| hGap      | 设置水平间距 | number                     | 默认使用节点宽度 |
| getRibSep | 设置鱼骨间距 | (node: NodeData) => number | () => 60         |
