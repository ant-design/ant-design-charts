# DualAxes 双轴图

## 简介

双轴图（DualAxes）是一种将两组不同量级或不同单位的数据，通过左右两个纵坐标轴（Y 轴）和共同的横坐标轴（X 轴）进行可视化的图表类型。其核心特点是：

- 双纵轴设计：左侧 Y 轴对应一组数据（通常为主变量），右侧 Y 轴对应另一组数据（辅助变量），两组数据共享 X 轴（如时间、类别等）。
- 数据兼容性：适用于两组数据量级差异大或单位不同（如 “销售额” 与 “增长率”“产量” 与 “合格率”），避免单轴图表因数值差异导致小数据被淹没。

## 代码演示



### 基础用法



**等待时长与人数**

用柱和曲线对照同一时段的两项指标。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const config = {
    xField: 'time',
    data: [
      { time: '10:10', call: 4, waiting: 2, people: 2 },
      { time: '10:15', call: 2, waiting: 6, people: 3 },
      { time: '10:20', call: 13, waiting: 2, people: 5 },
      { time: '10:25', call: 9, waiting: 9, people: 1 },
      { time: '10:30', call: 5, waiting: 2, people: 3 },
      { time: '10:35', call: 8, waiting: 2, people: 1 },
      { time: '10:40', call: 13, waiting: 1, people: 2 },
    ],
    legend: {
      color: {
        itemMarker: (v) => {
          if (v === 'waiting') return 'rect';
          return 'smooth';
        },
      },
    },
    scale: { y: { domainMax: 10 } },
    children: [
      {
        type: 'interval',
        yField: 'waiting',
      },
      {
        type: 'line',
        yField: 'people',
        shapeField: 'smooth',
        scale: { color: { relations: [['people', '#fdae6b']] } },
        axis: { y: { position: 'right' } },
        style: { lineWidth: 2 },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



### 单柱子-多折线



**单柱与多折线**

在柱状指标上叠加多条趋势线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvData = [
    { time: '2019-03', value: 35 },
    { time: '2019-04', value: 90 },
    { time: '2019-05', value: 30 },
    { time: '2019-06', value: 45 },
    { time: '2019-07', value: 47 },
  ];

  const transformData = [
    { time: '2019-03', count: 800, name: 'a' },
    { time: '2019-04', count: 600, name: 'a' },
    { time: '2019-05', count: 400, name: 'a' },
    { time: '2019-06', count: 380, name: 'a' },
    { time: '2019-07', count: 220, name: 'a' },
    { time: '2019-03', count: 750, name: 'b' },
    { time: '2019-04', count: 650, name: 'b' },
    { time: '2019-05', count: 450, name: 'b' },
    { time: '2019-06', count: 400, name: 'b' },
    { time: '2019-07', count: 320, name: 'b' },
    { time: '2019-03', count: 900, name: 'c' },
    { time: '2019-04', count: 600, name: 'c' },
    { time: '2019-05', count: 450, name: 'c' },
    { time: '2019-06', count: 300, name: 'c' },
    { time: '2019-07', count: 200, name: 'c' },
  ];

  const config = {
    xField: 'time',
    legend: true,
    scale: { color: { range: ['#1783FF', '#5AD8A6', '#5D7092', '#F6BD16'] } },
    interaction: { tooltip: { sort: (d) => ['value', 'a', 'b', 'c'].indexOf(d.name) } },
    children: [
      {
        data: uvData,
        type: 'interval',
        yField: 'value',
        style: { maxWidth: 80 },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: 'name',
        seriesField: 'name',
        axis: { y: { position: 'right' } },
        style: { lineWidth: 2 },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



### 多柱子-单折线



**分组柱与折线**

用并排柱比较分类，并叠加一条趋势线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    legend: true,
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        colorField: 'type',
        group: true,
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



### 多柱子-多折线



**分组柱与多折线**

在同一时间轴上比较多组柱和折线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800, name: 'a' },
    { time: '2019-04', count: 600, name: 'a' },
    { time: '2019-05', count: 400, name: 'a' },
    { time: '2019-06', count: 380, name: 'a' },
    { time: '2019-07', count: 220, name: 'a' },
    { time: '2019-03', count: 750, name: 'b' },
    { time: '2019-04', count: 650, name: 'b' },
    { time: '2019-05', count: 450, name: 'b' },
    { time: '2019-06', count: 400, name: 'b' },
    { time: '2019-07', count: 320, name: 'b' },
    { time: '2019-03', count: 900, name: 'c' },
    { time: '2019-04', count: 600, name: 'c' },
    { time: '2019-05', count: 450, name: 'c' },
    { time: '2019-06', count: 300, name: 'c' },
    { time: '2019-07', count: 200, name: 'c' },
  ];

  const config = {
    xField: 'time',
    tooltip: {
      items: [
        (item) => {
          if (item.name) {
            return {
              name: item.name,
              value: item.count,
            };
          }
          return {
            name: item.type,
            value: item.value,
          };
        },
      ],
    },
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        colorField: 'type',
        group: true,
        style: { maxWidth: 80 },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: 'name',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
        scale: { series: { independent: true } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



### 多轴图

`childern` 支持任意拓展，理论上可以绘制任意图表。



**三轴气象图**

在不同纵轴上对照气温、降水和蒸发量。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    {
      Month: 'Jan',
      Evaporation: 2,
      Precipitation: 2.6,
      Temperature: 2,
    },
    {
      Month: 'Feb',
      Evaporation: 4.9,
      Precipitation: 5.9,
      Temperature: 2.2,
    },
    {
      Month: 'Mar',
      Evaporation: 7,
      Precipitation: 9,
      Temperature: 3.3,
    },
    {
      Month: 'Apr',
      Evaporation: 23.2,
      Precipitation: 26.4,
      Temperature: 4.5,
    },
    {
      Month: 'May',
      Evaporation: 25.6,
      Precipitation: 28.7,
      Temperature: 6.3,
    },
    {
      Month: 'Jun',
      Evaporation: 76.7,
      Precipitation: 70.7,
      Temperature: 10.2,
    },
    {
      Month: 'Jul',
      Evaporation: 135.6,
      Precipitation: 175.6,
      Temperature: 20.3,
    },
    {
      Month: 'Aug',
      Evaporation: 162.2,
      Precipitation: 182.2,
      Temperature: 23.4,
    },
    {
      Month: 'Sep',
      Evaporation: 32.6,
      Precipitation: 48.7,
      Temperature: 23,
    },
    {
      Month: 'Oct',
      Evaporation: 20,
      Precipitation: 18.8,
      Temperature: 16.5,
    },
    {
      Month: 'Nov',
      Evaporation: 6.4,
      Precipitation: 6,
      Temperature: 12,
    },
    {
      Month: 'Dec',
      Evaporation: 3.3,
      Precipitation: 2.3,
      Temperature: 6.2,
    },
  ];

  const config = {
    data,
    xField: 'Month',
    scale: { y: { nice: false } },
    children: [
      {
        type: 'line',
        yField: 'Temperature',
        shapeField: 'smooth',
        colorField: '#EE6666',
        scale: { y: { domainMax: 30 } },
        axis: {
          y: {
            title: 'Temperature (°C)',
            style: { titleFill: '#EE6666' },
          },
        },
      },
      {
        type: 'interval',
        yField: 'Evaporation',
        colorField: '#5470C6',
        scale: { y: { domainMax: 200 } },
        style: { fillOpacity: 0.8 },
        axis: {
          y: {
            position: 'right',
            title: 'Evaporation (ml)',
            style: { titleFill: '#5470C6' },
          },
        },
      },
      {
        type: 'line',
        yField: 'Precipitation',
        shapeField: 'smooth',
        colorField: '#91CC75',
        style: {
          lineWidth: 2,
          lineDash: [2, 2],
        },
        axis: {
          y: {
            position: 'right',
            title: 'Precipitation (ml)',
            style: { titleFill: '#91CC75' },
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



### 文本标记



**带文字标注的柱线图**

结合柱内标签和文字标注突出关键值。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { time: '2019-03', value: 350, count: 800 },
    { time: '2019-04', value: 900, count: 600 },
    { time: '2019-05', value: 300, count: 400 },
    { time: '2019-06', value: 450, count: 380 },
    { time: '2019-07', value: 470, count: 220 },
  ];

  const config = {
    data,
    xField: 'time',
    legend: true,
    children: [
      {
        type: 'interval',
        yField: 'value',
        style: { maxWidth: 80 },
        label: { position: 'inside' },
        interaction: {
          elementHighlight: { background: true },
        },
      },
      {
        type: 'line',
        yField: 'count',
        shapeField: 'smooth',
        style: { lineWidth: 2 },
        axis: { y: false },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
    annotations: [
      {
        type: 'text',
        data: ['2019-05', 300],
        style: {
          text: '2019-05, 发布新版本',
          dy: -30,
          fill: '#2C3542',
          fillOpacity: 0.65,
          fontSize: 10,
          background: true,
          backgroundRadius: 4,
          connector: true,
          startMarker: true,
          startMarkerSize: 6,
          startMarkerFill: '#fff',
        },
        tooltip: false,
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| children | 图表列表 | any[] | - |
| seriesField | 多 Mark 区分字段 | string（可选） | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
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
| annotations | 视图好比一个画板，`Column` 组件默认在其上绘制了一个双轴图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


### Children

通过配置 type 指定图表类型，常见 type 如下:
- `line`: 配置项和[折线图(Line)](/components/plots/line)一致。
- `interval`: 配置项和[柱状图(Column)](/components/plots/column)一致。
- `area`: 配置项和[柱状图(Column)](/components/plots/area)一致。
- `point`: 配置项和[折线图-point(Line)](/components/plots/line#配置项)一致，一般用于给折线图加上 shape 标记。为了支持拓展能力，不能直接在 `type: 'line'` 图表中配置 `point`。

children 会继承父级配置的所有属性，例如 `data`、`xField`、`tooltip`、`legend` 等，如果 children 里面也配置了相同属性，会覆盖父级的配置。

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何保持左右刻度一致？

在父级配置 scale ，设置相同的值域。

```js
scale: { y: { domain: [0, 10] } },
```

2. 不同图表如何贡献坐标轴？

通过 key 进行绑定，并将 independent 设置为 false 。

```js
const config = {
  xField: 'time',
  children: [
    {
      type: 'interval',
      scale: { y: { domainMax: 1200, key: 'key1', independent: false } },
    },
    {
      type: 'line',
      scale: { y: { key: 'key1', independent: false } },
    },
  ],
};
```

3. 图表出现遮挡？

children 里面图表，会根据顺序依次绘制，调整绘制顺序即可。

```js
children: [
  {
    type: 'line',
  },
  {
    type: 'point',
  },
],
```

## 更多示例

**同轴分段折线**

让不同样式的折线共用纵轴刻度。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { year: '1991', value: null, count: 3 },
    { year: '1992', value: null, count: 3 },
    { year: '1993', value: null, count: 5 },
    { year: '1994', value: 5, count: 5 },
    { year: '1995', value: 6, count: null },
    { year: '1996', value: 8, count: null },
    { year: '1997', value: 7, count: null },
    { year: '1998', value: 9, count: null },
  ];

  const config = {
    data,
    xField: 'year',
    scale: {
      y: {
        independent: false,
        key: 'sameKey',
        domain: [0, 10],
      },
    },
    tooltip: {
      items: [
        (item) => ({
          name: '销售额',
          value: item.value | item.count,
        }),
      ],
    },
    children: [
      {
        type: 'line',
        yField: 'count',
      },
      {
        type: 'line',
        yField: 'value',
        style: {
          lineDash: [2, 4],
          stroke: 'red',
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**共轴柱线图**

用同一纵轴比较堆叠柱和折线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    legend: true,
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        stack: true,
        colorField: 'type',
        style: { maxWidth: 80 },
        scale: { y: { domainMax: 1200, key: 'key1', independent: false } },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2, stroke: '#FE911E' },
        scale: { y: { key: 'key1', independent: false } },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**缺陷帕累托图**

按频次排列缺陷，叠加累计百分比曲线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const config = {
    scale: { y: { nice: false } },
    data: {
      type: 'inline',
      value: [
        { x: 'Parking Difficult', value: 95 },
        { x: 'Sales Rep was Rude', value: 60 },
        { x: 'Poor Lighting', value: 45 },
        { x: 'Layout Confusing', value: 37 },
        { x: 'Sizes Limited', value: 30 },
        { x: 'Clothing Faded', value: 27 },
        { x: 'Clothing Shrank', value: 18 },
      ],
      transform: [
        {
          type: 'custom',
          callback: (data) => {
            const sum = data.reduce((r, curr) => r + curr.value, 0);
            return data
              .map((d) => ({
                ...d,
                percentage: d.value / sum,
              }))
              .reduce((r, curr) => {
                const v = r.length ? r[r.length - 1].accumulate : 0;
                const accumulate = v + curr.percentage;
                r.push({
                  ...curr,
                  accumulate,
                });
                return r;
              }, []);
          },
        },
      ],
    },
    xField: 'x',
    children: [
      {
        type: 'interval',
        yField: 'value',
        scale: { x: { padding: 0.5 }, y: { domainMax: 312, tickCount: 5 } },
        style: { fill: (d) => (d.percentage < 0.1 ? '#E24B26' : '#78B3F0') },
        axis: { x: { title: null }, y: { title: 'Defect frequency' } },
        labels: [
          {
            text: (d) => `${(d.percentage * 100).toFixed(1)}%`,
            textBaseline: 'bottom',
          },
        ],
      },
      {
        type: 'line',
        yField: 'accumulate',
        scale: { y: { domainMin: 0, tickCount: 5 } },
        axis: {
          y: {
            position: 'right',
            title: 'Cumulative Percentage',
            grid: null,
            labelFormatter: (d) => `${(d * 100).toFixed(0)}%`,
          },
        },
        tooltip: {
          items: [{ channel: 'y', valueFormatter: (d) => `${(d * 100).toFixed(2)}%` }],
        },
      },
      {
        type: 'point',
        yField: 'accumulate',
        shapeField: 'diamond',
        scale: { y: { domainMin: 0 } },
        axis: { y: false },
        tooltip: false,
      },
    ],
    title: 'Pareto Chart of Customer Complaints',
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**柱线双轴图**

同一横轴上，用两个纵轴展示两项指标。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { time: '2019-03', value: 350, count: 800 },
    { time: '2019-04', value: 900, count: 600 },
    { time: '2019-05', value: 300, count: 400 },
    { time: '2019-06', value: 450, count: 380 },
    { time: '2019-07', value: 470, count: 220 },
  ];

  const config = {
    data,
    xField: 'time',
    legend: true,
    children: [
      {
        type: 'interval',
        yField: 'value',
        style: { maxWidth: 80 },
      },
      {
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**区间柱与折线**

用柱表示数值区间，用折线表示另一指标。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { time: '2019-03', value: [200, 350], count: 800 },
    { time: '2019-04', value: [400, 650], count: 600 },
    { time: '2019-05', value: [150, 350], count: 400 },
    { time: '2019-06', value: [100, 450], count: 380 },
    { time: '2019-07', value: [500, 550], count: 220 },
  ];

  const config = {
    data,
    xField: 'time',
    legend: true,
    children: [
      {
        type: 'interval',
        yField: 'value',
        style: { maxWidth: 100 },
      },
      {
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**柱线图范围滑块**

拖动滑块，同时筛选柱子和折线的时间段。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { time: '2020-08-20', consumeTime: 10868, completeTime: 649.483 },
    { time: '2020-08-21', consumeTime: 8786, completeTime: 1053.7 },
    { time: '2020-08-22', consumeTime: 10824, completeTime: 679.817 },
    { time: '2020-08-23', consumeTime: 7860, completeTime: 638.117 },
    { time: '2020-08-24', consumeTime: 13253, completeTime: 843.3 },
    { time: '2020-08-25', consumeTime: 17015, completeTime: 1092.983 },
    { time: '2020-08-26', consumeTime: 19298, completeTime: 1036.317 },
    { time: '2020-08-27', consumeTime: 13937, completeTime: 1031.9 },
    { time: '2020-08-28', consumeTime: 11541, completeTime: 803.467 },
    { time: '2020-08-29', consumeTime: 15244, completeTime: 830.733 },
    { time: '2020-08-30', consumeTime: 14247, completeTime: 709.867 },
    { time: '2020-08-31', consumeTime: 9402, completeTime: 665.233 },
    { time: '2020-09-01', consumeTime: 10440, completeTime: 696.367 },
    { time: '2020-09-02', consumeTime: 9345, completeTime: 692.867 },
    { time: '2020-09-03', consumeTime: 18459, completeTime: 936.017 },
    { time: '2020-09-04', consumeTime: 9763, completeTime: 782.867 },
    { time: '2020-09-05', consumeTime: 11074, completeTime: 653.8 },
    { time: '2020-09-06', consumeTime: 11770, completeTime: 856.683 },
    { time: '2020-09-07', consumeTime: 12206, completeTime: 777.15 },
    { time: '2020-09-08', consumeTime: 11434, completeTime: 773.283 },
    { time: '2020-09-09', consumeTime: 16218, completeTime: 833.3 },
    { time: '2020-09-10', consumeTime: 11914, completeTime: 793.517 },
    { time: '2020-09-11', consumeTime: 16781, completeTime: 894.45 },
    { time: '2020-09-12', consumeTime: 10555, completeTime: 725.55 },
    { time: '2020-09-13', consumeTime: 10899, completeTime: 709.967 },
    { time: '2020-09-14', consumeTime: 10713, completeTime: 787.6 },
    { time: '2020-09-15', consumeTime: 0, completeTime: 644.183 },
    { time: '2020-09-16', consumeTime: 0, completeTime: 1066.65 },
    { time: '2020-09-17', consumeTime: 20357, completeTime: 932.45 },
    { time: '2020-09-18', consumeTime: 10424, completeTime: 753.583 },
  ];

  const config = {
    data,
    xField: 'time',
    padding: 70,
    legend: true,
    slider: { x: true },
    scale: { y: { nice: false } },
    children: [
      {
        type: 'interval',
        yField: 'consumeTime',
        style: { stroke: '#5B8FF9' },
      },
      {
        type: 'line',
        yField: 'completeTime',
        style: { stroke: '#5AD8A6', lineWidth: 2 },
        axis: { y: { position: 'right' } },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**双轴双折线**

两条折线共用时间轴，各用一个纵轴。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { year: '1991', value: 3, count: 10 },
    { year: '1992', value: 4, count: 4 },
    { year: '1993', value: 3.5, count: 5 },
    { year: '1994', value: 5, count: 5 },
    { year: '1995', value: 4.9, count: 4.9 },
    { year: '1996', value: 6, count: 35 },
    { year: '1997', value: 7, count: 7 },
    { year: '1998', value: 9, count: 1 },
    { year: '1999', value: 13, count: 20 },
  ];

  const config = {
    data,
    xField: 'year',
    legend: true,
    children: [
      {
        type: 'line',
        yField: 'value',
        style: {
          stroke: '#5B8FF9',
          lineWidth: 2,
        },
        axis: {
          y: {
            title: 'value',
            style: { titleFill: '#5B8FF9' },
          },
        },
      },
      {
        type: 'line',
        yField: 'count',
        style: {
          stroke: '#5AD8A6',
          lineWidth: 2,
        },
        axis: {
          y: {
            position: 'right',
            title: 'count',
            style: { titleFill: '#5AD8A6' },
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**带标签的双轴折线**

分别调整两条折线的标签和纵轴样式。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { year: '1991', value: 3, count: 10 },
    { year: '1992', value: 4, count: 4 },
    { year: '1993', value: 3.5, count: 5 },
    { year: '1994', value: 5, count: 5 },
    { year: '1995', value: 4.9, count: 4.9 },
    { year: '1996', value: 6, count: 35 },
    { year: '1997', value: 7, count: 7 },
    { year: '1998', value: 9, count: 1 },
    { year: '1999', value: 13, count: 20 },
  ];

  const config = {
    data,
    xField: 'year',
    legend: true,
    children: [
      {
        type: 'line',
        yField: 'value',
        style: {
          lineWidth: 3,
          lineDash: [5, 5],
        },
        label: {
          text: (datum) => `${datum.value}个`,
          style: {
            dy: -10,
            textAlign: 'middle',
          },
        },
        axis: {
          y: {
            title: 'value',
            style: { titleFill: '#5B8FF9' },
          },
        },
      },
      {
        type: 'line',
        yField: 'count',
        shapeField: 'smooth',
        style: {
          stroke: '#5AD8A6',
          lineWidth: 4,
          opacity: 0.5,
        },
        label: {
          text: (datum) => `${datum.count}个`,
          style: {
            dy: -10,
            textAlign: 'middle',
          },
        },
        axis: {
          y: {
            position: 'right',
            title: 'count',
            style: { titleFill: '#5AD8A6' },
          },
        },
      },
      {
        type: 'point',
        yField: 'count',
        sizeField: 4,
        style: {
          stroke: '#5AD8A6',
          fill: '#fff',
        },
        axis: { y: false },
        tooltip: false,
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**阶梯线与平滑曲线**

同时展示离散变化和连续趋势。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const data = [
    { year: '1991', value: 3, count: 10 },
    { year: '1992', value: 4, count: 4 },
    { year: '1993', value: 3.5, count: 5 },
    { year: '1994', value: 5, count: 5 },
    { year: '1995', value: 4.9, count: 4.9 },
    { year: '1996', value: 6, count: 35 },
    { year: '1997', value: 7, count: 7 },
    { year: '1998', value: 9, count: 1 },
    { year: '1999', value: 13, count: 20 },
  ];

  const config = {
    data,
    xField: 'year',
    legend: true,
    children: [
      {
        type: 'line',
        yField: 'value',
        shapeField: 'vh',
        style: {
          stroke: '#29cae4',
          lineWidth: 2,
        },
      },
      {
        type: 'line',
        yField: 'count',
        shapeField: 'smooth',
        style: {
          stroke: '#5AD8A6',
          lineWidth: 2,
        },
        axis: {
          y: {
            position: 'right',
            title: 'count',
            style: { titleFill: '#5AD8A6' },
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**双轴多折线**

用两侧纵轴和不同线型区分两组系列。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800, name: 'a' },
    { time: '2019-04', count: 600, name: 'a' },
    { time: '2019-05', count: 400, name: 'a' },
    { time: '2019-06', count: 380, name: 'a' },
    { time: '2019-07', count: 220, name: 'a' },
    { time: '2019-03', count: 750, name: 'b' },
    { time: '2019-04', count: 650, name: 'b' },
    { time: '2019-05', count: 450, name: 'b' },
    { time: '2019-06', count: 400, name: 'b' },
    { time: '2019-07', count: 320, name: 'b' },
    { time: '2019-03', count: 900, name: 'c' },
    { time: '2019-04', count: 600, name: 'c' },
    { time: '2019-05', count: 450, name: 'c' },
    { time: '2019-06', count: 300, name: 'c' },
    { time: '2019-07', count: 200, name: 'c' },
  ];

  const config = {
    xField: 'time',
    scale: { color: { range: ['#5B8FF9', '#5AD8A6', '#5D7092', '#F6BD16', '#6F5EF9'] } },
    children: [
      {
        data: uvBillData,
        type: 'line',
        yField: 'value',
        colorField: 'type',
        shapeField: 'smooth',
        style: { lineWidth: 3, lineDash: [5, 5] },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: 'name',
        axis: { y: false },
        style: { lineWidth: 3 },
      },
      {
        data: transformData,
        type: 'point',
        yField: 'count',
        colorField: 'name',
        sizeField: 3,
        shapeField: 'point',
        axis: { y: false },
        tooltip: false,
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**堆叠柱与折线**

用堆叠柱展示构成，用另一纵轴展示走势。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        stack: true,
        colorField: 'type',
        style: { maxWidth: 80 },
        scale: { y: { domainMax: 1200 } },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: () => 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**标签与图例定制**

在堆叠柱内放标签，并自定义柱线图图例。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    legend: {
      color: {
        itemMarker: 'round',
        itemMarkerSize: 14,
        position: 'right',
      },
    },
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        stack: true,
        colorField: 'type',
        style: { maxWidth: 80 },
        label: { position: 'inside' },
        scale: { y: { domainMax: 1200 } },
        interaction: {
          elementHighlight: { background: true },
        },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: () => 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
    theme: { category10: ['#F4A49E', '#FACDAA', '#EE7B91', '#E85285', '#BE408C', '#BE408C'] },
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**百分比柱与折线**

左轴展示构成比例，右轴展示独立趋势。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        stack: true,
        percent: true,
        colorField: 'type',
        style: { maxWidth: 80 },
        tooltip: { channel: 'y0', valueFormatter: '.0%' },
        axis: { y: { title: 'value', style: { titleFill: '#5B8FF9' } } },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: () => 'count',
        style: { lineWidth: 2 },
        axis: {
          y: {
            position: 'right',
            style: { titleFill: '#5AD8A6' },
          },
        },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**堆叠柱与多折线**

同时查看堆叠构成和多组趋势。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800, name: 'a' },
    { time: '2019-04', count: 600, name: 'a' },
    { time: '2019-05', count: 400, name: 'a' },
    { time: '2019-06', count: 380, name: 'a' },
    { time: '2019-07', count: 220, name: 'a' },
    { time: '2019-03', count: 750, name: 'b' },
    { time: '2019-04', count: 650, name: 'b' },
    { time: '2019-05', count: 450, name: 'b' },
    { time: '2019-06', count: 400, name: 'b' },
    { time: '2019-07', count: 320, name: 'b' },
    { time: '2019-03', count: 900, name: 'c' },
    { time: '2019-04', count: 600, name: 'c' },
    { time: '2019-05', count: 450, name: 'c' },
    { time: '2019-06', count: 300, name: 'c' },
    { time: '2019-07', count: 200, name: 'c' },
  ];

  const config = {
    xField: 'time',
    interaction: { tooltip: { sort: (d) => ['uv', 'bill', 'a', 'b', 'c'].indexOf(d.name) } },
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        colorField: 'type',
        stack: true,
        style: { maxWidth: 80 },
        scale: { y: { domainMax: 1200 } },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        colorField: 'name',
        style: {
          lineWidth: 2,
          opacity: (d) => {
            if (d[0].name === 'a') {
              return 1;
            }
            return 0.5;
          },
          lineDash: (d) => {
            if (d[0].name === 'a') {
              return [1, 4];
            }
          },
        },
        axis: { y: { position: 'right' } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**带标签的分组柱线图**

将数值放进分组柱内，保留独立折线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2019-03', value: 350, type: 'uv' },
    { time: '2019-04', value: 900, type: 'uv' },
    { time: '2019-05', value: 300, type: 'uv' },
    { time: '2019-06', value: 450, type: 'uv' },
    { time: '2019-07', value: 470, type: 'uv' },
    { time: '2019-03', value: 220, type: 'bill' },
    { time: '2019-04', value: 300, type: 'bill' },
    { time: '2019-05', value: 250, type: 'bill' },
    { time: '2019-06', value: 220, type: 'bill' },
    { time: '2019-07', value: 362, type: 'bill' },
  ];

  const transformData = [
    { time: '2019-03', count: 800 },
    { time: '2019-04', count: 600 },
    { time: '2019-05', count: 400 },
    { time: '2019-06', count: 380 },
    { time: '2019-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    legend: {
      color: {
        position: 'bottom',
        layout: { justifyContent: 'center' },
      },
    },
    scale: { color: { range: ['#5B8FF9', '#5D7092', '#5AD8A6'] } },
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        colorField: 'type',
        group: true,
        style: { maxWidth: 50 },
        label: { position: 'inside' },
        interaction: { elementHighlight: { background: true } },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
        interaction: {
          tooltip: {
            crosshairs: false,
            marker: false,
          },
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```

**分组堆叠柱与折线**

并排绘制多组堆叠柱，再叠加趋势线。

```playground
import { DualAxes } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDualAxes = () => {
  const uvBillData = [
    { time: '2025-03', value: 350, group: 'uv', type: 'a' },
    { time: '2025-04', value: 900, group: 'uv', type: 'a' },
    { time: '2025-05', value: 300, group: 'uv', type: 'a' },
    { time: '2025-06', value: 450, group: 'uv', type: 'a' },
    { time: '2025-07', value: 470, group: 'uv', type: 'a' },

    { time: '2025-03', value: 350, group: 'uv', type: 'b' },
    { time: '2025-04', value: 900, group: 'uv', type: 'b' },
    { time: '2025-05', value: 300, group: 'uv', type: 'b' },
    { time: '2025-06', value: 450, group: 'uv', type: 'b' },
    { time: '2025-07', value: 470, group: 'uv', type: 'b' },

    { time: '2025-03', value: 220, group: 'bill', type: 'c' },
    { time: '2025-04', value: 300, group: 'bill', type: 'c' },
    { time: '2025-05', value: 250, group: 'bill', type: 'c' },
    { time: '2025-06', value: 220, group: 'bill', type: 'c' },
    { time: '2025-07', value: 362, group: 'bill', type: 'c' },
  ];

  const transformData = [
    { time: '2025-03', count: 800 },
    { time: '2025-04', count: 600 },
    { time: '2025-05', count: 400 },
    { time: '2025-06', count: 380 },
    { time: '2025-07', count: 220 },
  ];

  const config = {
    xField: 'time',
    legend: {
      color: {
        itemMarker: (datum) => {
          if (datum === 'count') {
            return 'dash';
          } else {
            return 'square';
          }
        },
      },
    },
    children: [
      {
        data: uvBillData,
        type: 'interval',
        yField: 'value',
        colorField: 'type',
        seriesField: 'group',
        stack: {
          groupBy: ['x', 'series'],
        },
        group: true,
        tooltip: {
          items: [
            (datum) => {
              return {
                name: `${datum.group}_${datum.type}`,
                value: datum.value,
              };
            },
          ],
        },
      },
      {
        data: transformData,
        type: 'line',
        yField: 'count',
        style: { lineWidth: 2 },
        axis: { y: { position: 'right' } },
      },
    ],
  };
  return <DualAxes {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDualAxes />);
```
