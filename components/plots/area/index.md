# Area 面积图

## 简介

面积图（Area）是一种以折线图为基础，将折线与坐标轴之间的区域用颜色或纹理填充的统计图表。它通过面积大小直观展示数据的变化趋势、累计总量及部分与整体的关系，兼具折线图的趋势表达与柱状图的面积对比优势。

## 代码演示



### 基础用法



**收盘价面积图**

用填充面积展示苹果股价的变化。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/aapl.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'close',
  };

  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 渐变面积图



**渐变面积图**

用渐变填充展示谷歌股价走势。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/stocks.json',
      transform: [{ type: 'filter', callback: (d) => d.symbol === 'GOOG' }],
    },
    xField: (d) => new Date(d.date),
    yField: 'price',
    shapeField: 'smooth',
    style: {
      fill: 'linear-gradient(-90deg, white 0%, darkgreen 100%)',
    },
    axis: {
      y: { labelFormatter: '~s' },
    },
    line: {
      style: {
        stroke: 'darkgreen',
        strokeWidth: 2,
      },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 百分比面积图



**百分比面积图**

比较各行业失业人数占比随时间的变化。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/unemployment-by-industry.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'unemployed',
    colorField: 'industry',
    percent: true,
    stack: true,
    tooltip: { channel: 'y0', valueFormatter: '.0%' },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 标记点面积图

通过配置 `line` 给面积图加上线条属性，通过 `point` 给面积图加上 [symbols](/options/plots/legend#symbols-可选类型) 标记，注意前后顺序，会出现覆盖情况。



**面积图数据点**

叠加折线和圆点，标出每个观测值。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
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
      fill: 'linear-gradient(-90deg, white 0%, darkgreen 100%)',
    },
    line: {
      style: {
        stroke: 'darkgreen',
        lineWidth: 2,
      },
    },
    point: {
      sizeField: 4,
      style: {
        stroke: 'darkgreen',
        fill: '#fff',
      },
    },
  };

  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 堆叠面积图



**堆叠面积图**

叠加各行业失业人数，查看总量和构成。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/unemployment-by-industry.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'unemployed',
    colorField: 'industry',
    shapeField: 'smooth',
    stack: true, // Try to remove this line.
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 区间面积图



**平滑区间面积图**

在上下界之间填色，展示数值区间。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/range-spline-area.json',
      transform: [
        {
          type: 'map',
          callback: ([x, low, high, v2, v3]) => ({ x, low, high, v2, v3 }),
        },
      ],
    },
    xField: 'x',
    yField: ['low', 'high'],
    shapeField: 'smooth',
    style: {
      fillOpacity: 0.5,
      fill: '#64b5f6',
      lineWidth: 1,
    },
    axis: {
      y: { title: false },
    },
    scale: {
      x: { type: 'linear', tickCount: 10 },
    },
    point: {
      yField: 'v2',
      shapeField: 'point',
      sizeField: 2,
    },
    line: {
      yField: 'v3',
      style: {
        stroke: '#FF6B3B',
      },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 差分面积图

通过 `diff` 实现， diff 是一个比较特殊的通道变化，主要是针对 yField 中的 y1 进行变换。对于面积图来说，它具备有 y 和 y1 通道，分别代表着面积图形的上边界和下边界，diffY 会对每一个面积图形的 y1 做以下处理：

1. 计算每个 x 对应的 y1 的最大值 y1max
2. 然后针对每个图形的 y 去判断和 y1max 的大小，如果 y1max > y 则移除这个数据，否则设置 y1 = y1max

例如下面的的案例是看 New York 和 San Francisco 两个城市的天气情况的趋势，通过 diffY 就可以凸显出在同一个时间 x 下，到底那个城市的温度更高。



**两地温差面积图**

用两条曲线之间的填色对比两地温度。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/temperature-compare.json',
      transform: [
        {
          type: 'fold',
          fields: ['New York', 'San Francisco'],
          key: 'city',
          value: 'temperature',
        },
      ],
    },
    xField: (d) => new Date(d.date),
    yField: 'temperature',
    colorField: 'city',
    shapeField: 'hvh',
    diff: true,
    scale: {
      color: { range: ['#67a9cf', '#ef8a62'] },
    },
    line: {
      yField: 'San Francisco',
      style: {
        stroke: '#000',
      },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 添加事件

获取点击图表时映射的 X 数据，更多详见[事件](/options/plots/event)。



**点击面积图取值**

点击堆叠面积图，读取对应横轴值。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Chart = React.memo(
  ({ onReady }) => {
    const config = {
      data: {
        type: 'fetch',
        value: 'https://gw.alipayobjects.com/os/bmw-prod/b21e7336-0b3e-486c-9070-612ede49284e.json',
      },
      xField: 'date',
      yField: 'value',
      colorField: 'country',
      shapeField: 'smooth',
      stack: true,
      onReady,
    };
    return <Area {...config} />;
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
              {d.country} : {d.value}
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
| yField | 纵轴字段 | string \| string[] | - |
| seriesField | 多面积图区分字段 | string（可选） | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
| shapeField | 绑定 line 标记的 shape 属性通道，改变图形标记的绘制形状 | `line \| smooth \| vh \| hv \| hvh \| trail` | line |
| sizeField | 绑定 line 标记的 size 属性通道，改变图形标记的大小， 对于折线来说，size 视觉通道映射在线的宽度上 | string（可选） | - |
| line | 开启折线图，配置和[折线图](/components/plots/line)基本一致，默认继承了 `Area` 的 `data` \| `xField` \| `yField` 等属性，同时关闭了 `tooltip`，通过 `style` 指定[绘图属性](/options/plots/style#绘图属性)。 | object(可选) | - |
| point | 标记，配置和 line 类似，也继承了上层的一些通用配置，通过 `shapeField` 指定[标记类型](/options/plots/legend#symbols-可选类型), 可通过 `sizeField` 指定标记大小，可以通过 `style` 指定[绘图属性](/options/plots/style#绘图属性)。 | object(可选) | - |
| stack | 面积图是否堆叠 | boolean\|[Stack](#stack) | false |
| percent | 堆叠状态下条形图是否百分比展示 | boolean | false |
| symmetry | 数据是否围绕 Y 轴对称分布，展示正负关联（如收益与亏损、进出口平衡） | boolean | false |
| diff | 是否开启差分 | boolean | false |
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
| annotations | 视图好比一个画板，`Line` 组件默认在其上绘制了一个面积图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


### Stack

| 属性    | 描述                      | 类型                 | 默认值 |
| ------- | ------------------------- | -------------------- | ------ |
| groupBy | 指定分组通道              | `string \| string[]` | `x`    |
| orderBy | 指定排序的数据            | `TransformOrder`     | null   |
| y       | y 通道选择的数据通道来源  | `'y'\|'y1'`          | `y`    |
| y1      | y1 通道选择的数据通道来源 | `'y'\|'y1'`          | `y1`   |
| reverse | 是否逆序                  | `boolean`            | false  |
| series  | 是否有分组字段            | `boolean`            | true   |

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 更多示例

**带缺口的面积图**

在数据缺失处留白，避免误读为连续趋势。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/aapl.json',
    },
    xField: (d) => new Date(d.date),
    yField: (d) => (new Date(d.date).getUTCMonth() <= 3 ? NaN : d.close),
    connectNulls: {
      connect: true,
      connectFill: 'grey',
      connectFillOpacity: 0.15,
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**阶梯面积图**

用水平阶梯表现数值在时间点之间的变化。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: [
      { year: '1991', value: 15468 },
      { year: '1992', value: 16100 },
      { year: '1993', value: 15900 },
      { year: '1994', value: 17409 },
      { year: '1995', value: 17000 },
      { year: '1996', value: 31056 },
      { year: '1997', value: 31982 },
      { year: '1998', value: 32040 },
      { year: '1999', value: 33233 },
    ],
    xField: 'year',
    yField: 'value',
    shapeField: 'hvh',
    label: {
      text: 'value',
      style: {
        fontSize: 10,
        textAlign: (_, idx, arr) => {
          if (idx === 0) return 'left';
          if (idx === arr.length - 1) return 'right';
          return 'center';
        },
      },
    },
    style: {
      opacity: 0.4,
    },
    axis: {
      y: { labelFormatter: '~s' },
    },
    line: {},
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**行业面积图**

用不同颜色的面积区分各行业失业趋势。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/e58c9758-0a09-4527-aa90-fbf175b45925.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'unemployed',
    colorField: 'industry',
    shapeField: 'smooth',
    axis: {
      x: { title: 'Date' },
      y: { labelFormatter: '~s' },
    },
    legend: {
      color: { size: 72, autoWrap: true, maxRows: 3, cols: 6 },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**失业人数流图**

以居中基线展示各行业失业人数变化。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/unemployment-by-industry.json',
    },
    xField: (d) => new Date(d.date),
    yField: 'unemployed',
    colorField: 'industry',
    stack: true,
    symmetry: true,
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**分层堆叠面积图**

按媒体类型分层展示各格式的收入变化。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/f38a8ad0-6e1f-4bb3-894c-7db50781fdec.json',
    },
    xField: (d) => new Date(d.year),
    yField: 'revenue',
    seriesField: 'format',
    colorField: 'group',
    shapeField: 'smooth',
    stack: {
      orderBy: 'maxIndex',
      reverse: true,
    },
    axis: {
      y: { labelFormatter: '~s' },
    },
    tooltip: { channel: 'y', valueFormatter: '.2f' },
    line: {
      stack: {
        orderBy: 'maxIndex',
        reverse: true,
        y: 'y1',
      },
      style: {
        stroke: 'white',
      },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```
