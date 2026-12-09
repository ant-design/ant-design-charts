# Stock

## 简介

股票图（Stock）是用于展示金融市场中证券（如股票、期货、外汇等）价格走势及相关交易数据的专业图表。它通过可视化方式呈现价格波动、成交量、交易量等关键指标，帮助投资者分析市场趋势、制定交易策略。其核心特点是：

- 以时间（X 轴）为基准，展示价格（Y 轴）及其他交易数据的动态变化；
- 结合多种技术分析元素（如均线、成交量、技术指标），提供综合决策依据。

## 代码演示



### 基础用法



**Candlestick chart**

Show open, close, high, and low prices with candles.

```playground
import { Stock } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    time: '2015-11-19',
    start: 8.18,
    max: 8.33,
    min: 7.98,
    end: 8.32,
    volumn: 1810,
    money: 14723.56,
  },
  {
    time: '2015-11-18',
    start: 8.37,
    max: 8.6,
    min: 8.03,
    end: 8.09,
    volumn: 2790.37,
    money: 23309.19,
  },
  {
    time: '2015-11-17',
    start: 8.7,
    max: 8.78,
    min: 8.32,
    end: 8.37,
    volumn: 3729.04,
    money: 31709.71,
  },
  {
    time: '2015-11-16',
    start: 8.18,
    max: 8.69,
    min: 8.05,
    end: 8.62,
    volumn: 3095.44,
    money: 26100.69,
  },
  {
    time: '2015-11-13',
    start: 8.01,
    max: 8.75,
    min: 7.97,
    end: 8.41,
    volumn: 5815.58,
    money: 48562.37,
  },
  {
    time: '2015-11-12',
    start: 7.76,
    max: 8.18,
    min: 7.61,
    end: 8.15,
    volumn: 4742.6,
    money: 37565.36,
  },
  {
    time: '2015-11-11',
    start: 7.55,
    max: 7.81,
    min: 7.49,
    end: 7.8,
    volumn: 3133.82,
    money: 24065.42,
  },
  {
    time: '2015-11-10',
    start: 7.5,
    max: 7.68,
    min: 7.44,
    end: 7.57,
    volumn: 2670.35,
    money: 20210.58,
  },
  {
    time: '2015-11-09',
    start: 7.65,
    max: 7.66,
    min: 7.3,
    end: 7.58,
    volumn: 2841.79,
    money: 21344.36,
  },
  {
    time: '2015-11-06',
    start: 7.52,
    max: 7.71,
    min: 7.48,
    end: 7.64,
    volumn: 2725.44,
    money: 20721.51,
  },
  {
    time: '2015-11-05',
    start: 7.48,
    max: 7.57,
    min: 7.29,
    end: 7.48,
    volumn: 3520.85,
    money: 26140.83,
  },
  {
    time: '2015-11-04',
    start: 7.01,
    max: 7.5,
    min: 7.01,
    end: 7.46,
    volumn: 3591.47,
    money: 26285.52,
  },
  {
    time: '2015-11-03',
    start: 7.1,
    max: 7.17,
    min: 6.82,
    end: 7,
    volumn: 2029.21,
    money: 14202.33,
  },
  {
    time: '2015-11-02',
    start: 7.09,
    max: 7.44,
    min: 6.93,
    end: 7.17,
    volumn: 3191.31,
    money: 23205.11,
  },
  {
    time: '2015-10-30',
    start: 6.98,
    max: 7.27,
    min: 6.84,
    end: 7.18,
    volumn: 3522.61,
    money: 25083.44,
  },
  {
    time: '2015-10-29',
    start: 6.94,
    max: 7.2,
    min: 6.8,
    end: 7.05,
    volumn: 2752.27,
    money: 19328.44,
  },
  {
    time: '2015-10-28',
    start: 7.01,
    max: 7.14,
    min: 6.8,
    end: 6.85,
    volumn: 2311.11,
    money: 16137.32,
  },
  {
    time: '2015-10-27',
    start: 6.91,
    max: 7.31,
    min: 6.48,
    end: 7.18,
    volumn: 3172.9,
    money: 21827.3,
  },
  {
    time: '2015-10-26',
    start: 6.9,
    max: 7.08,
    min: 6.87,
    end: 6.95,
    volumn: 2769.31,
    money: 19337.44,
  },
  {
    time: '2015-10-23',
    start: 6.71,
    max: 6.85,
    min: 6.58,
    end: 6.79,
    volumn: 2483.18,
    money: 16714.31,
  },
  {
    time: '2015-10-22',
    start: 6.38,
    max: 6.67,
    min: 6.34,
    end: 6.65,
    volumn: 2225.88,
    money: 14465.56,
  },
];

const DemoStock = () => {
  const color = (d) => {
    const trend = Math.sign(d.start - d.end);
    return trend > 0 ? '#4daf4a' : trend === 0 ? '#999999' : '#e41a1c';
  };
  const config = {
    data: data.reverse(),
    xField: 'time',
    yField: ['start', 'end', 'min', 'max'],
    style: {
      fill: color,
    },
    lineStyle: {
      stroke: color,
    },
    tooltip: {
      title: 'time',
      items: [
        { field: 'start', name: '开盘价' },
        { field: 'end', name: '收盘价' },
        { field: 'min', name: '最低价' },
        { field: 'max', name: '最高价' },
      ],
    },
  };

  return <Stock {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoStock />);
```



### 线阴样式



**Candles with an average line**

Overlay an average price line on the candlesticks.

```playground
import { Stock } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoStock = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/stock-03.json',
    },

    xField: 'date',
    yField: ['start', 'end', 'lowest', 'highest'],
    colorField: 'trend',
    scale: {
      color: {
        domain: ['down', 'up'],
        range: ['#4daf4a', '#e41a1c'],
      },
      x: {
        compare: (a, b) => new Date(a).getTime() - new Date(b).getTime(),
      },
      y: {
        domain: [20, 35],
        nice: false,
      },
    },
    line: {
      yField: 'mean',
      colorField: '',
      style: {
        stroke: '#FACC14',
      },
    },
    axis: {
      x: {
        labelFormatter: (d) => new Date(d).toLocaleDateString(),
      },
    },
    tooltip: {
      title: (d) => new Date(d.date).toLocaleDateString(),
      items: [{ field: 'start' }, { field: 'end' }, { field: 'lowest' }, { field: 'highest' }, { field: 'mean' }],
    },
  };

  return <Stock {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoStock />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 设置一个指定 [开盘价, 收盘价, 最高价, 最低价] 字段的数组 | string[] | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |

| title | 用于指定图表的标题内容，详见[标题](/options/plots/title) | object（可选） | - |
| axis | 用于建立数据与视觉位置的映射关系，详见[坐标轴](/options/plots/axis) | object（可选） | - |
| legend | 图表的辅助元素，使用颜色、大小、形状区分不同的数据类型，用于图表中数据的筛选，详见[图例](/options/plots/legend) | object（可选） | - |
| scrollbar | 用于过滤数据，可以和 x 或者 y 通道绑定，详见[滚动条](/options/plots/scrollbar) | object（可选） | - |
| slider | 用于过滤数据，让用户在数据量较大的情况下一次只用关注局部的数据，是一种辅助看数据的组件，详见[滑块](/options/plots/slider) | object（可选） | - |
| label | 数据标签是给图表添加标注的手段之一，详见[标签](/options/plots/label) | object（可选） | - |
| tooltip | 用于动态展示数据点的详细信息，详见[提示](/options/plots/tooltip) | object（可选） | - |
| style | 实体样式，配置项详见[配置图形样式](/options/plots/style#配置图形样式) | object（可选） | - |
| lineStyle | 线影样式，配置项详见[配置线的样式](/options/plots/style#配置线的样式) | object（可选） | - |
| theme | 用于控制图表的整体外观，包括颜色、字体、边距等视觉属性，详见[主题](/options/plots/theme/overview) | string \| object（可选） | `light` |
| onReady | 图表加载回调，用于后续的事件[事件](/options/plots/event)绑定 | Function（可选） | - |
| scale | 将抽象数据映射为视觉数据，详见[比例尺](/options/plots/scale/overview) | object（可选） | - |
| animate | 动画作为可视化的重要组成部分，能显著提高数据可视化的表现力，详见[动画](/options/plots/animate/overview) | object（可选） | - |
| interaction | 提供了按需探索数据的能力，详见[交互](/options/plots/interaction/overview) | object（可选） | - |
| state | 实现交互反馈、高亮、选中等效果，详见[状态](/options/plots/state)，不同交互下图表样式 | object（可选） | - |
| annotations | 视图好比一个画板，`stock` 组件默认在其上绘制了一个条形图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何设置条形图宽度？

这里有个误区，stock 和 Column 的配置是完全一致的，只是做了个坐标转置，所有配置也是一致的，可参考 Column。

```js
style: {
  minWidth: 20,
  maxWidth: 20
}
```


### risingFill

<description>**optional** _string_</description>

上涨色

### fallingFill

<description>**optional** _string_</description>

下跌色

## More examples

**Candles colored by change**

Color gains, losses, and unchanged periods separately.

```playground
import { Stock } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoStock = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/aapl2.json',
      transform: [
        {
          type: 'map',
          callback: (d) => ({
            ...d,
            date: new Date(d.Date).toLocaleDateString(),
          }),
        },
      ],
    },
    axis: {
      x: {
        labelAutoRotate: false,
        transform: [
          {
            type: 'hide',
            keepHeader: true,
            keepTail: true,
          },
        ],
      },
    },
    xField: 'date',
    yField: ['Open', 'Close', 'Low', 'High'],
    colorField: (d) => {
      // return '#4daf4a'
      const trend = Math.sign(d.Close - d.Open);
      return trend > 0 ? '上涨' : trend === 0 ? '不变' : '下跌';
    },
    lineStyle: {
      stroke: 'black',
    },
    scale: {
      color: {
        domain: ['下跌', '不变', '上涨'],
        range: ['#4daf4a', '#999999', '#e41a1c'],
      },
    },
    tooltip: {
      title: (d) => d.Date,
      items: [
        { field: 'Open', name: 'open' },
        { field: 'Close', name: 'close' },
        { field: 'Low', name: 'low' },
        { field: 'High', name: 'high' },
      ],
    },
  };

  return <Stock {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoStock />);
```
