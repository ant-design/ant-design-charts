# Scatter 散点图

## 简介

散点图（bar）是一种通过在二维坐标系中绘制离散数据点来展示两个变量之间关系的统计图表。每个点的横纵坐标分别对应两个变量的观测值，点的分布形态（如密集程度、趋势走向）可直观反映变量间的相关性、分布规律或异常值。

## 代码演示



### 基础用法



**身高与体重散点图**

用点的位置比较身高体重，颜色区分性别。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/basement_prod/6b4aa721-b039-49b9-99d8-540b3f87d339.json',
    },
    xField: 'height',
    yField: 'weight',
    colorField: 'gender',
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```



### 带标签



**带标签的散点图**

对比油耗和马力，并用标签标出观测点。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-label.json',
    },
    xField: 'mpg',
    yField: 'hp',
    colorField: 'steelblue',
    scale: {
      x: { nice: true, domainMax: 38 },
      y: { nice: true },
    },
    label: {
      text: 'name',
      style: {
        stroke: '#fff',
        textAlign: 'start',
        textBaseline: 'middle',
        dx: 10,
        position: 'left',
        fontSize: 10,
        lineWidth: 2,
      },
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```



### 多形状

通过 `scale.shape: { range: ['point', 'plus', 'diamond'] }` 指定映射值，通过 `shapeField: 'category'` 指定映射关系。也可以通过 `shapeField: 'diamond'` 指定具体值。



**多形状散点图**

用颜色和点形同时区分类别。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-shape.json',
    },
    xField: 'x',
    yField: 'y',
    colorField: 'category',
    sizeField: 5,
    shapeField: 'category',
    scale: {
      shape: { range: ['point', 'plus', 'diamond'] },
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```



### 气泡图

通过 `sizeField: 'Deaths'` 指定大小映射字段，通过 `scale.size.rangeMax: 35` 指定最大值。



**死亡人数气泡图**

用气泡大小比较各年份和地区的死亡人数。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-bubble.json',
      transform: [
        {
          type: 'filter',
          callback: (d) => d.Entity !== 'All natural disasters',
        },
      ],
    },
    paddingLeft: 150,
    paddingTop: 50,
    xField: 'Year',
    yField: 'Entity',
    sizeField: 'Deaths',
    colorField: 'Entity',
    shapeField: 'point',
    scale: {
      size: {
        rangeMax: 35,
      },
    },
    legend: false,
    style: {
      stroke: 'black',
      opacity: 0.8,
      lineWidth: 1,
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```



### 对数气泡图

通过 `scale.size: {type: 'log'}` 实现。



**对数气泡大小**

用对数比例映射人口，避免大气泡遮挡。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/bubble.json',
    },
    xField: 'GDP',
    yField: 'LifeExpectancy',
    sizeField: 'Population',
    colorField: 'continent',
    shapeField: 'point',
    scale: {
      size: { type: 'log', range: [4, 20] },
    },
    style: { fillOpacity: 0.3, lineWidth: 1 },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| sizeField | 大小、大小映射通道 | string \| number（可选） | - |
| colorField | 颜色映射通道，详见[color](/options/plots/color) | string（可选） | - |
| shapeField | shape 属性通道，改变图形标记的[绘制形状](/options/plots/legend#symbols-可选类型) | 'point' |
| line | 开启折线图，一般用于绘制辅助线，配置和[折线图](/components/plots/line)基本一致，默认继承了 `Scatter` 的 `data` \| `xField` \| `yField` 等属性，同时关闭了 `tooltip`，通过 `style` 指定[绘图属性](/options/plots/style#绘图属性)。 | object(可选) | - |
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
| annotations | 视图好比一个画板，`bar` 组件默认在其上绘制了一个散点图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何自定义散点图形状？

```js
import { G2, Scatter } from '@ant-design/charts';

// 自定义一个 Shape
G2.register('shape.point.customShape', (style, context) => {
  const { document } = context;
  return (P, value, defaults) => {
    const { color: defaultColor } = defaults;
    const [p0, p1] = P;
    const w = p1[0] - p0[0];
    const h = p1[1] - p0[1];
    const { color = defaultColor } = value;
    // https://g.antv.antgroup.com/examples
    return document.createElement('rect', {
      style: {
        x: p0[0],
        y: p0[1],
        width: w + 20,
        height: h,
        fill: color,
        cursor: 'pointer',
        ...style,
      },
    });
  };
});

const DemoScatter = () => {
  const config = {
    shapeField: 'customShape',
  };
  return <Scatter {...config} />;
};
```

## 更多示例

**单变量身高散点图**

只用横轴展示身高的分布。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    height: 120,
    autoFit: false,
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/basement_prod/6b4aa721-b039-49b9-99d8-540b3f87d339.json',
    },
    xField: 'height',
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```

**短线标记散点图**

用短线比较不同汽缸数车型的马力。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    autoFit: false,
    height: 300,
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-strip.json',
    },
    transpose: true, // 开启坐标转置
    xField: 'Cylinders',
    yField: 'Horsepower',
    sizeField: 20,
    shapeField: 'line',
    scale: {
      y: { type: 'linear', zero: true },
      x: { domain: [0, 10] },
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```

**按值着色散点图**

用连续色阶编码数值，叠加零值参考线。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    paddingLeft: 60,
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-sequential.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'value',
    colorField: 'value',
    shapeField: 'point',
    style: {
      stroke: '#000',
      strokeOpacity: 0.2,
    },
    scale: {
      color: {
        palette: 'rdBu',
        offset: (t) => 1 - t,
      },
    },
    tooltip: [{ channel: 'x', name: 'year', valueFormatter: (d) => d.getFullYear() }, { channel: 'y' }],
    annotations: [{ type: 'lineY', data: [0], style: { stroke: '#000', strokeOpacity: 0.2 } }],
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```

**堆叠散点人口图**

按年龄堆叠个体，两侧对照男女分布。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/88c601cd-c1ff-4c9b-90d5-740d0b710b7e.json',
    },
    height: 360,
    autoFit: false,
    stack: {
      y1: 'y',
    },
    xField: (d) => 2021 - d.birth,
    yField: (d) => (d.gender === 'M' ? 1 : -1),
    colorField: 'gender',
    shapeField: 'point',
    scale: {
      x: { nice: true },
    },
    axis: {
      y: {
        title: '← Women · Men →',
        labelFormatter: (d) => `${Math.abs(+d)}`,
      },
      x: { title: 'Age →' },
    },
    legend: { color: { title: 'Gender' } },
    tooltip: { items: [{ channel: 'x', name: 'age' }] },
    annotations: [{ type: 'lineY', data: [0], style: { stroke: 'black' } }],
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```

**散点图趋势线**

叠加拟合线，查看两个变量的总体关系。

```playground
import { Scatter } from '@ant-design/charts';
import { regressionQuad } from 'd3-regression';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { x: 1, y: 4.181 },
  { x: 2, y: 4.665 },
  { x: 3, y: 5.296 },
  { x: 4, y: 5.365 },
  { x: 5, y: 5.448 },
  { x: 6, y: 5.744 },
  { x: 7, y: 5.653 },
  { x: 8, y: 5.844 },
  { x: 9, y: 6.362 },
  { x: 10, y: 6.38 },
  { x: 11, y: 6.311 },
  { x: 12, y: 6.457 },
  { x: 13, y: 6.479 },
  { x: 14, y: 6.59 },
  { x: 15, y: 6.74 },
  { x: 16, y: 6.58 },
  { x: 17, y: 6.852 },
  { x: 18, y: 6.531 },
  { x: 19, y: 6.682 },
  { x: 20, y: 7.013 },
  { x: 21, y: 6.82 },
  { x: 22, y: 6.647 },
  { x: 23, y: 6.951 },
  { x: 24, y: 7.121 },
  { x: 25, y: 7.143 },
  { x: 26, y: 6.914 },
  { x: 27, y: 6.941 },
  { x: 28, y: 7.226 },
  { x: 29, y: 6.898 },
  { x: 30, y: 7.392 },
  { x: 31, y: 6.938 },
];

const lineData = regressionQuad()
  .x((d) => d.x)
  .y((d) => d.y)
  .domain([2, 31])(data);

const DemoScatter = () => {
  const config = {
    data,
    xField: 'x',
    yField: 'y',
    sizeField: 5,
    style: {
      stroke: '#777777',
      lineWidth: 1,
      fill: '#5B8FF9',
    },
    line: {
      data: lineData,
      xField: (d) => d[0],
      yField: (d) => d[1],
      style: { stroke: '#c7cbc7', lineWidth: 2 },
      tooltip: false,
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
```
