# Bar Chart

## Introduction

A bar chart is a visualization that uses the width of rectangular bars to represent data magnitude, used to display comparisons between different categories or show data distribution. Its configuration is identical to [Column](/components/plots/column) and can be fully referenced.

## Code Examples

For more examples, see [Bar Chart](/examples#statistics-bar)

### Basic Usage



**Letter frequency bars**

Compare letter frequencies with horizontal bars.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/bar-bar.json',
    },
    xField: 'letter',
    yField: 'frequency',
    sort: {
      reverse: true,
    },
    label: {
      text: 'frequency',
      formatter: '.1%',
      style: {
        textAlign: (d) => (+d.frequency > 0.008 ? 'right' : 'start'),
        fill: (d) => (+d.frequency > 0.008 ? '#fff' : '#000'),
        dx: (d) => (+d.frequency > 0.008 ? -5 : 5),
      },
    },
    axis: {
      y: {
        labelFormatter: '.0%',
      },
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



### Background Color



**Bars with tracks**

Show actual values and completion against equal tracks.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    labelName: '蓝领',
    value: 110,
  },
  {
    labelName: '白领',
    value: 220,
  },
  {
    labelName: '制造业蓝领',
    value: 330,
  },
  {
    labelName: '退休人员',
    value: 440,
  },
];

const DemoBar = () => {
  const config = {
    data,
    xField: 'labelName',
    yField: 'value',
    paddingRight: 80,
    style: {
      maxWidth: 25,
    },
    markBackground: {
      label: {
        text: ({ originData }) => {
          return `${(originData.value / 1000) * 100}% | ${originData.value}`;
        },
        position: 'right',
        dx: 80,
        style: {
          fill: '#aaa',
          fillOpacity: 1,
          fontSize: 14,
        },
      },
      style: {
        fill: '#eee',
      },
    },
    scale: {
      y: {
        domain: [0, 1000],
      },
    },
    axis: {
      x: {
        tick: false,
        title: false,
      },
      y: {
        grid: false,
        tick: false,
        label: false,
        title: false,
      },
    },
    interaction: {
      elementHighlight: false,
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



### Grouped Bar Chart

Implemented through `group: true`, can be configured as an object to adjust group spacing.



**Grouped bars**

Compare two series side by side for each weekday.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const data = [
    {
      label: 'Mon.',
      type: 'series1',
      value: 2800,
    },
    {
      label: 'Mon.',
      type: 'series2',
      value: 2260,
    },
    {
      label: 'Tues.',
      type: 'series1',
      value: 1800,
    },
    {
      label: 'Tues.',
      type: 'series2',
      value: 1300,
    },
    {
      label: 'Wed.',
      type: 'series1',
      value: 950,
    },
    {
      label: 'Wed.',
      type: 'series2',
      value: 900,
    },
    {
      label: 'Thur.',
      type: 'series1',
      value: 500,
    },
    {
      label: 'Thur.',
      type: 'series2',
      value: 390,
    },
    {
      label: 'Fri.',
      type: 'series1',
      value: 170,
    },
    {
      label: 'Fri.',
      type: 'series2',
      value: 100,
    },
  ];
  const config = {
    data,
    xField: 'label',
    yField: 'value',
    colorField: 'type',
    scale: {
      x: {
        padding: 0.5,
      },
    },
    group: true,
    style: {
      height: 10,
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



### Conversion Rate Bar Chart

Implemented through `conversionTag`.

```js
conversionTag: {
  size: 40,
  spacing: 4,
  text: {
    formatter: (prev, next) => `${((next / prev) * 100).toFixed(1)}%`,
  },
},
```



**Bar conversion labels**

Label conversion rates between consecutive bars.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const config = {
    data: [
      { action: '浏览网站', pv: 50000 },
      { action: '放入购物车', pv: 35000 },
      { action: '生成订单', pv: 25000 },
      { action: '支付订单', pv: 15000 },
      { action: '完成交易', pv: 8500 },
    ],
    xField: 'action',
    yField: 'pv',
    label: {
      text: 'pv',
    },
    style: {
      maxWidth: 20,
    },
    conversionTag: {
      size: 40,
      spacing: 4,
      text: {
        formatter: (prev, next) => `${((next / prev) * 100).toFixed(1)}%`,
      },
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



### Reflected Bar Chart



**Bars with reflections**

Add a mirrored reflection to sales bars.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    type: '家具家电',
    sales: 38,
  },
  {
    type: '粮油副食',
    sales: 52,
  },
  {
    type: '生鲜水果',
    sales: 61,
  },
  {
    type: '美容洗护',
    sales: 145,
  },
  {
    type: '母婴用品',
    sales: 48,
  },
  {
    type: '进口食品',
    sales: 38,
  },
  {
    type: '食品饮料',
    sales: 38,
  },
  {
    type: '家庭清洁',
    sales: 38,
  },
];

const DemoBar = () => {
  const config = {
    data,
    xField: 'type',
    yField: 'sales',
    scale: {
      y: {
        range: [0, 1],
      },
    },
    style: {
      maxWidth: 30,
    },
    axis: {
      x: {
        position: 'right',
      },
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



### Gantt Chart

Implemented through `group: true`, can be configured as an object to adjust group spacing.



**Task Gantt chart**

Show each task's start and end with a horizontal bar.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const events = [
    { name: 'event planning', startTime: 1, endTime: 4 },
    { name: 'layout logistics', startTime: 3, endTime: 13 },
    { name: 'select vendors', startTime: 5, endTime: 8 },
    { name: 'hire venue', startTime: 9, endTime: 13 },
    { name: 'hire caterer', startTime: 10, endTime: 14 },
    { name: 'hire event decorators', startTime: 12, endTime: 17 },
    { name: 'rehearsal', startTime: 14, endTime: 16 },
    { name: 'event celebration', startTime: 17, endTime: 18 },
  ];

  const config = {
    data: events,
    xField: 'name',
    yField: ['endTime', 'startTime'],
    colorField: 'name',
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```



## Configuration

Common properties reference: [Common Configuration](/components/plots/overview#common-configuration)

### Overview

|Configuration|Description|Type|Default|
|-----|---|----|-----|
| data | [Data](/options/plots/data/overview) | Array | [] |
| xField | X-axis field | string | - |
| yField | Y-axis field | string \| string[] | - |
| seriesField | Field to distinguish multiple bar charts | string (optional) | - |
| colorField | Similar to seriesField, but adds color channel, see [color](/options/plots/color) | string (optional) | - |
| stack | Whether bar chart is stacked | boolean\|[Stack](#stack) | false |
| group | Whether bar chart is grouped | boolean\|[Group](#group) | false |
| percent | Whether bar chart shows as percentage in stacked state | boolean | false |
| conversionTag | Conversion rate configuration | [conversionTag](#conversiontag) | - |
| markBackground | Element background configuration, no different from configuring bars, can be seen as a bar component placed at the bottom layer, needs `scale.y.domain` configuration to take effect | [MarkBackground](#markbackground) | - |
| title | Used to specify chart title content, see [Title](/options/plots/title) | object (optional) | - |
| axis | Used to establish mapping between data and visual position, see [Axis](/options/plots/axis) | object (optional) | - |
| legend | Auxiliary element of the chart, uses color, size, shape to distinguish different data types, used for filtering data in the chart, see [Legend](/options/plots/legend) | object (optional) | - |
| scrollbar | Used to filter data, can be bound to x or y channel, see [Scrollbar](/options/plots/scrollbar) | object (optional) | - |
| slider | Used to filter data, allows users to focus on local data at a time when there is a large amount of data, is an auxiliary component for viewing data, see [Slider](/options/plots/slider) | object (optional) | - |
| label | Data labels are one of the means to add annotations to the chart, see [Label](/options/plots/label) | object (optional) | - |
| tooltip | Used to dynamically display detailed information of data points, see [Tooltip](/options/plots/tooltip) | object (optional) | - |
| style | Visual style, configuration details see [Drawing Properties](/options/plots/style#drawing-properties) | object (optional) | - |
| theme | Used to control the overall appearance of the chart, including visual properties such as colors, fonts, margins, see [Theme](/options/plots/theme/overview) | string \| object (optional) | `light` |
| onReady | Chart load callback, used for subsequent [event](/options/plots/event) binding | Function (optional) | - |
| scale | Maps abstract data to visual data, see [Scale](/options/plots/scale/overview) | object (optional) | - |
| animate | Animation as an important part of visualization can significantly improve the expressiveness of data visualization, see [Animation](/options/plots/animate/overview) | object (optional) | - |
| interaction | Provides the ability to explore data on demand, see [Interaction](/options/plots/interaction/overview) | object (optional) | - |
| state | Implements interaction feedback, highlighting, selection and other effects, see [State](/options/plots/state), chart styles under different interactions | object (optional) | - |
| annotations | View is like a drawing board, `bar` component draws a bar chart on it by default, we can overlay more layers on it through annotations, see [Annotations](/examples#statistics-annotation-shape) | Array (optional) | - |


### Stack

| Property | Description | Type | Default |
| ------- | ------------------------- | -------------------- | ------ |
| groupBy | Specify grouping channel | `string \| string[]` | `x` |
| orderBy | Specify data for sorting | `TransformOrder` | null |
| y | Data channel source selected by y channel | `'y'\|'y1'` | `y` |
| y1 | Data channel source selected by y1 channel | `'y'\|'y1'` | `y1` |
| reverse | Whether to reverse order | `boolean` | false |
| series | Whether there is a grouping field | `boolean` | true |


### Group

| Property | Description | Type | Default | Required |
| ------- | ----------------------------- | ------------------ | ---------- | ---- |
| groupBy | Channel or channel combination for data grouping | string \| string[] | `x` | |
| orderBy | Sorting rule for elements within a group | TransformOrder | () => null | |
| reverse | Whether to reverse the order of elements within a group | boolean | false | |
| padding | Spacing between elements within a group (0 ~ 1) | number | 0 | |


### ConversionTag

| Property | Description | Type | Default | Required |
| ------- | ----------------------------- | ------------------ | ---------- | ---- |
| size | Icon height | number | 40 | false |
| arrowSize | Arrow size | number | 20 | false |
| spacing | Distance from bar | boolean | 4 | false |
| text | Text configuration | number | 0 | |
| style | Icon style | [ShapeAttrs](/options/plots/style#drawing-properties) | - | false |

```ts
type Text = {
  /** Text style */
  style?: ShapeAttrs;
  /** Text formatter */
  formatter?: (prev: number, next: number) => string;
};
```

### MarkBackground

```ts
type MarkBackground = {
  /** background style */
  style?: ShapeAttrs;
  [key: string]: any
};
```

## Events

See [Options - Events](/options/plots/event).

## Methods

See [Chart Overview - Chart Methods](/components/plots/overview#chart-methods).

## FAQ

1. How to set bar chart width?

There's a misconception here - Bar and Column have identical configurations, just with coordinate transposition, so all configurations are the same, please refer to Column.

```js
style: {
  minWidth: 20,
  maxWidth: 20
}
```

2. How to set spacing inside bars in stacking case [spacing in stacking bar chart](https://github.com/ant-design/ant-design-charts/discussions/2999)

```js
style: {
  insetRight: 2,
  // stroke: '#fff',
  // lineWidth: 2
}
```

## More examples

**Hollow bars**

Compare yearly values with outlined bars.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { year: '1951 年', value: 38 },
  { year: '1952 年', value: 52 },
  { year: '1956 年', value: 61 },
  { year: '1957 年', value: 145 },
  { year: '1958 年', value: 48 },
];

const DemoBar = () => {
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    shapeField: 'hollow',
    colorField: 'year',
    legend: {
      color: { size: 72, autoWrap: true, maxRows: 3, cols: 6 },
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```

**Stacked population bars**

Stack age groups to show each state's population and mix.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/bar-stacked.json',
    },
    xField: 'state',
    yField: 'population',
    colorField: 'age',
    stack: true,
    sort: {
      reverse: true,
      by: 'y',
    },
    axis: {
      y: { labelFormatter: '~s' },
      x: {
        labelSpacing: 4,
        style: {
          labelTransform: 'rotate(90)',
        },
      },
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```

**100% stacked bars**

Compare age shares with bars normalized to 100%.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBar = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/bar-normalized-stacked.json',
    },
    xField: 'state',
    yField: 'population',
    colorField: 'age',
    stack: true,
    percent: true,
    sort: {
      reverse: true,
      by: 'y',
    },
    axis: {
      y: { labelFormatter: '~s' },
      x: {
        labelSpacing: 4,
        style: {
          labelTransform: 'rotate(90)',
        },
      },
    },
    tooltip: { items: [{ channel: 'y0', valueFormatter: '.0%' }] },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBar />);
```
