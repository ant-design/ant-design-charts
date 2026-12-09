# Line 折线图

## 简介

折线图用于展示数据的连续变化趋势，适用于时间序列分析、数据对比等场景。

## 代码演示



### 基础用法



**带方形点的折线图**

用方形标记突出每年的数据点。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    { year: '1991', value: 3 },
    { year: '1992', value: 4 },
    { year: '1993', value: 3.5 },
    { year: '1994', value: 5 },
    { year: '1995', value: 4.9 },
    { year: '1996', value: 6 },
    { year: '1997', value: 7 },
    { year: '1998', value: 9 },
    { year: '1999', value: 13 },
  ];
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    point: {
      shapeField: 'square',
      sizeField: 4,
    },
    interaction: {
      tooltip: {
        marker: false,
      },
    },
    style: {
      lineWidth: 2,
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 平滑曲线



**平滑折线图**

用平滑曲线连接各年份的数据点。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    { year: '1991', value: 8 },
    { year: '1992', value: 9 },
    { year: '1993', value: 9.1 },
    { year: '1994', value: 10 },
    { year: '1995', value: 12 },
    { year: '1996', value: 12.9 },
    { year: '1997', value: 12.9 },
  ];
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    shapeField: 'smooth',
    scale: {
      y: {
        domainMin: 0,
      },
    },
    interaction: {
      tooltip: {
        marker: false,
      },
    },
    style: {
      lineWidth: 2,
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 添加填充

通过配置 `area` 添加填充属性，同理 `Area` 也可以配置 `line` 属性。



**带填充的折线图**

填充折线下方区域，突出整体走势。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    { year: '1991', value: 8 },
    { year: '1992', value: 9 },
    { year: '1993', value: 9.1 },
    { year: '1994', value: 9.3 },
    { year: '1995', value: 12 },
    { year: '1996', value: 12.9 },
    { year: '1997', value: 12.9 },
  ];
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    interaction: {
      tooltip: {
        marker: false,
      },
    },
    style: {
      lineWidth: 2,
      stroke: 'darkgreen',
    },
    area: {
      style: {
        fill: 'linear-gradient(-90deg, white 0%, darkgreen 100%)',
      },
    },
  };

  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 多折线图

通过颜色通道 `colorField` 进行分组。



**变宽折线图**

线宽随数值变化，颜色区分系列。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/55424a73-7cb8-4f79-b60d-3ab627ac5698.json',
    },
    xField: (d) => new Date(d.year),
    yField: 'value',
    sizeField: 'value',
    shapeField: 'trail',
    legend: { size: false },
    colorField: 'category',
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 自定义颜色

可通过 `scale: { color: { range: ['#30BF78', '#F4664A', '#FAAD14'] } },` 配置颜色映射关系，也可以通过 `style.stroke: callback` 进行精准匹配。



**按系列设置线型**

用回调为不同系列设定虚线和透明度。

```playground
import { Line } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/bmw-prod/c48dbbb1-fccf-4a46-b68f-a3ddb4908b68.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };
  const config = {
    data,
    xField: 'date',
    yField: 'value',
    colorField: 'type',
    axis: {
      y: {
        labelFormatter: (v) => `${v}`.replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => `${s},`),
      },
    },
    scale: { color: { range: ['#30BF78', '#F4664A', '#FAAD14'] } },
    style: {
      lineWidth: 2,
      lineDash: (data) => {
        if (data[0].type === 'register') return [4, 4];
      },
      opacity: (data) => {
        if (data[0].type !== 'register') return 0.5;
      },
    },
  };

  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 添加交互

以 `brushXFilter` 为例，可以通过鼠标刷选进行数据过滤，双击图表区域时候还原到初态，也可参考[监听交互](/options/plots/interaction/overview#监听交互事件)添加 reset 功能，详细交互见[interaction](/options/plots/interaction/overview)。



**框选过滤折线**

沿横轴拖选时间段，双击恢复完整范围。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demo = () => {
  const config = {
    interaction: {
      brushFilter: true,
    },
    colorField: 'series',
    yField: 'value',
    xField: (d) => new Date(d['Date']),
    axis: {
      x: {
        labelAutoRotate: false,
      },
    },
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/3PtP0m%26VuK/trend-data.json',
    },
  };

  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```



### 添加事件

获取点击图表时映射的 X 数据，更多详见[事件](/options/plots/event)。



**点击折线图取值**

点击绘图区，把点击位置映射到数据值。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Chart = React.memo(
  ({ onReady }) => {
    const config = {
      colorField: 'series',
      yField: 'value',
      xField: (d) => new Date(d['Date']),
      axis: {
        x: {
          labelAutoRotate: false,
        },
      },
      data: {
        type: 'fetch',
        value: 'https://gw.alipayobjects.com/os/antfincdn/3PtP0m%26VuK/trend-data.json',
      },
      onReady,
    };
    return <Line {...config} />;
  },
  () => true,
);

const Demo = () => {
  const [data, setData] = React.useState([]);
  return (
    <div style={{ height: '100%' }}>
      {data.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 10,
            background: '#ccc',
            padding: '10px',
            borderRadius: '6px',
          }}
        >
          {data.map((d, i) => (
            <div key={i}>
              {d.series} : {d.value}
            </div>
          ))}
        </div>
      )}
      <Chart
        onReady={({ chart }) => {
          chart.on('plot:click', (e) => {
            const { x, y } = e;
            setData(chart.getDataByXY({ x, y }, { shared: true }));
          });
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<Demo />);
```




## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string\|string[] | - |
| seriesField | 多折线图区分字段 | string（可选） | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
| shapeField | 绑定 line 标记的 shape 属性通道，改变图形标记的绘制形状 | `line \| smooth \| vh \| hv \| hvh \| trail` | line |
| sizeField | 绑定 line 标记的 size 属性通道，改变图形标记的大小， 对于折线来说，size 视觉通道映射在线的宽度上 | string（可选） | - |
| area | 开启面积图，配置和[面积图](/components/plots/area)基本一致，默认继承了 `Line` 的 `data` \| `xField` \| `yField` 等属性，同时关闭了 `tooltip`，通过 `style` 指定[绘图属性](/options/plots/style#绘图属性)。 | object(可选) | - |
| point | 标记，配置和 area 类似，也继承了上层的一些通用配置，通过 `shapeField` 指定[标记类型](/options/plots/legend#symbols-可选类型), 可通过 `sizeField` 指定标记大小，可以通过 `style` 指定[绘图属性](/options/plots/style#绘图属性)。 | object(可选) | - |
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
| stack | 折线图是否堆叠 | boolean | false |
| annotations | 视图好比一个画板，`Line` 组件默认在其上绘制了一个折线图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何调整折线图两端间隔

<img alt="line-1.jpg" width=600 src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*-gS7SrIITdoAAAAAQ3AAAAgAemJ7AQ/fmt.avif" />

```js
scale: {
  x: {
    padding: 0,
  }
},
```

2. 如何让坐标轴文本自动旋转并换行

<img alt="line-1.jpg" width=600 src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*9l6xQLtRMM0AAAAAQIAAAAgAemJ7AQ/fmt.webp" />

```js
axis: {
  x: {
    size: 100,
    labelAutoRotate: true,
    labelAutoWrap: true
  }
},
```

## 更多示例

**跨过缺失值**

连接缺失区间两端的有效数据点。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/line-connect-nulls.json',
      transform: [
        {
          type: 'map',
          callback: (d) => ({
            ...d,
            close: new Date(d.date).getUTCMonth() < 3 ? NaN : d.close,
          }),
        },
      ],
    },
    xField: (d) => new Date(d.date),
    yField: 'close',
    connectNulls: {
      connect: true,
      connectStroke: '#aaa',
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**同色多折线**

用同一种颜色展示各地区的失业趋势。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/line-series.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'unemployment',
    colorField: 'steelblue',
    seriesField: 'division',
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**指数归一化折线**

对齐各指数的起点，比较相对涨跌。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/indices.json',
    },
    xField: (d) => new Date(d.Date),
    yField: 'Close',
    colorField: 'Symbol',
    normalize: { basis: 'first', groupBy: 'color' },
    scale: {
      y: { type: 'log' },
    },
    axis: {
      y: { title: '↑ Change in price (%)' },
    },
    label: {
      text: 'Symbol',
      selector: 'last',
      style: {
        fontSize: 10,
      },
    },
    tooltip: { channel: 'y', valueFormatter: '.1f' },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**折线按天气分色**

按不同天气状况给折线区段着色。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/temperatures1.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'value',
    colorField: 'condition',
    shapeField: 'hvh',
    style: {
      gradient: 'x',
      lineWidth: 2,
    },
    scale: {
      y: { nice: true },
      color: {
        domain: ['CLR', 'FEW', 'SCT', 'BKN', 'OVC', 'VV '],
        range: ['deepskyblue', 'lightskyblue', 'lightblue', '#aaaaaa', '#666666', '#666666'],
      },
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**折线阈值分色**

超过温度阈值的部分显示为红色。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/temperatures2.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'value',
    shapeField: 'hvh',
    colorField: 'value',
    axis: {
      x: { title: 'date' },
    },
    style: {
      gradient: 'y',
      lineWidth: 1.5,
      lineJoin: 'round',
    },
    scale: {
      x: { utc: true },
      y: { nice: true },
      color: { type: 'threshold', domain: [55], range: ['black', 'red'] },
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**折线末端文字标注**

在折线末端直接标注系列名称。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/blockchain.json',
      transform: [
        {
          type: 'fold',
          fields: ['blockchain', 'nlp'],
          key: 'type',
          value: 'value',
        },
      ],
    },
    xField: (d) => new Date(d.date),
    yField: 'value',
    colorField: 'type',
    axis: {
      x: { labelAutoHide: 'greedy' },
    },
    annotations: [
      {
        type: 'text',
        data: [new Date('2017-12-17'), 100],
        style: {
          text: '2014-03, 受比特币影响，blockchain 1834',
          wordWrap: true,
          wordWrapWidth: 164,
          dx: -174,
          dy: 30,
          fill: '#2C3542',
          fillOpacity: 0.65,
          fontSize: 10,
          background: true,
          backgroundRadius: 2,
          connector: true,
          startMarker: true,
          startMarkerFill: '#2C3542',
          startMarkerFillOpacity: 0.65,
        },
        tooltip: false,
      },
    ],
  };

  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**折线图范围滑块**

拖动滑块，聚焦指定日期区间。

```playground
import { Line } from '@ant-design/charts';
import { format } from 'fecha';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/line-slider.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'close',
    axis: { x: { title: false, size: 40 }, y: { title: false, size: 36 } },
    slider: {
      x: { labelFormatter: (d) => format(d, 'YYYY/M/D') },
      y: { labelFormatter: '~s' },
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**手绘风格折线图**

用手绘笔触呈现各系列趋势。

```playground
import { Line } from '@ant-design/charts';
import { Plugin } from '@antv/g-plugin-rough-canvas-renderer';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const config = {
    plugins: [new Plugin()],
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/55424a73-7cb8-4f79-b60d-3ab627ac5698.json',
    },
    xField: (d) => new Date(d.year),
    yField: 'value',
    colorField: 'category',
    axis: {
      x: {
        tickStroke: '#cdcdcd',
        gridStroke: '#efefef',
      },
      y: {
        tickStroke: '#cdcdcd',
        gridStroke: '#efefef',
      },
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```
