# Column

## 简介

柱状图（Column）是一种以矩形条的高度来表示数据大小的可视化图表，用于展示不同类别之间的比较或显示数据分布。

## 代码演示



### 基础用法



**Letter frequency columns**

Compare letter frequencies by column height.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/column-column.json',
    },
    xField: 'letter',
    yField: 'frequency',
    label: {
      text: (d) => `${(d.frequency * 100).toFixed(1)}%`,
      textBaseline: 'bottom',
    },
    axis: {
      y: {
        labelFormatter: '.0%',
      },
    },
    style: {
      // 圆角样式
      radiusTopLeft: 10,
      radiusTopRight: 10,
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



### 背景色



**Columns with tracks**

Show actual values against tracks for each duration band.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '1-3秒', value: 0.6 },
  { type: '4-10秒', value: 1 },
  { type: '11-30秒', value: 0.7 },
  { type: '31-60秒', value: 0.5 },
  { type: '1-3分', value: 0.2 },
  { type: '3-10分', value: 0.5 },
  { type: '10-30分', value: 0.3 },
  { type: '30+分', value: 0.25 },
];

const DemoColumn = () => {
  const config = {
    data,
    xField: 'type',
    yField: 'value',
    markBackground: {
      style: {
        fill: '#eee',
      },
    },
    scale: {
      y: {
        domain: [0, 1],
      },
    },
    legend: false,
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



### 柱子颜色

通过配置 `style.fill` 设置柱子颜色，也可以使用 `colorField` 结合 `scale.color.range: ['color1', 'color2', xx]` 实现。



**Column colors by value**

Change column fill according to the value.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '1-3秒', value: 0.16 },
  { type: '4-10秒', value: 0.125 },
  { type: '11-30秒', value: 0.24 },
  { type: '31-60秒', value: 0.19 },
  { type: '1-3分', value: 0.22 },
  { type: '3-10分', value: 0.05 },
  { type: '10-30分', value: 0.01 },
  { type: '30+分', value: 0.015 },
];

const DemoColumn = () => {
  const config = {
    data,
    xField: 'type',
    yField: 'value',
    style: {
      fill: ({ type }) => {
        if (type === '10-30分' || type === '30+分') {
          return '#22CBCC';
        }
        return '#2989FF';
      },
    },
    label: {
      text: (originData) => {
        const val = parseFloat(originData.value);
        if (val < 0.05) {
          return (val * 100).toFixed(1) + '%';
        }
        return '';
      },
      offset: 10,
    },
    legend: false,
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



### 分组柱状图

通过 `group: true` 实现，可配置为对象调整分组间距离。



**Column group spacing**

Adjust spacing within and between rainfall groups.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/iPY8JFnxdb/dodge-padding.json',
    },
    xField: '月份',
    yField: '月均降雨量',
    colorField: 'name',
    group: {
      padding: 0,
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```




### 堆叠柱状图

通过 `stack: true` 实现，并通过 `interaction.tooltip.render` 实现自定义提示。



**Stacked column tooltip**

Hover over a stack for a custom breakdown.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/8elHX%26irfq/stack-column-data.json',
    },
    xField: 'year',
    yField: 'value',
    colorField: 'type',
    stack: true,
    interaction: {
      tooltip: {
        render: (e, { title, items }) => {
          return (
            <div key={title}>
              <h4>{title}</h4>
              {items.map((item) => {
                const { name, value, color } = item;
                return (
                  <div>
                    <div style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <span
                          style={{
                            display: 'inline-block',
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: color,
                            marginRight: 6,
                          }}
                        ></span>
                        <span>{name}</span>
                      </div>
                      <b>{value}</b>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        },
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



### 转化率柱状图

通过 `conversionTag` 实现。

```js
conversionTag: {
  size: 40,
  spacing: 4,
  text: {
    formatter: (prev, next) => `${((next / prev) * 100).toFixed(1)}%`,
  },
},
```



**Column conversion labels**

Label conversion rates between consecutive steps.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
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
      text: (d) => d.pv,
      textBaseline: 'bottom',
    },
    style: {
      maxWidth: 50,
    },
    conversionTag: {
      size: 40,
      spacing: 4,
      text: {
        formatter: (prev, next) => `${((next / prev) * 100).toFixed(1)}%`,
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



### 自定义轴标签



**Axis labels with icons**

Add icons to the highest-ranked categories.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '1-3秒', value: 0.36 },
  { type: '4-10秒', value: 0.25 },
  { type: '11-30秒', value: 0.24 },
  { type: '31-60秒', value: 0.19 },
  { type: '1-3分', value: 0.12 },
  { type: '3-10分', value: 0.15 },
  { type: '10-30分', value: 0.16 },
  { type: '30+分', value: 0.1 },
];

const DemoColumn = () => {
  const chartRef = React.useRef(null);

  const medal = (datum, ranking) => {
    if (ranking > 2) return datum;
    const { chart } = chartRef.current;
    const { document } = chart.getContext().canvas;
    const group = document?.createElement('g', {});

    const size = ranking === 0 ? 20 : 15;
    const icon = document.createElement('image', {
      style: {
        src: 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*1NiMRKb2sfMAAAAAAAAAAAAADmJ7AQ/original',
        width: size,
        height: size,
        anchor: '0.5 0.5',
      },
    });
    const text = ['冠军🏆', '亚军🥈', '季军🥉'][ranking];
    const label = document.createElement('text', {
      style: {
        text,
        fill: 'gray',
        textAlign: 'center',
        transform: `translate(0, 25)`,
      },
    });

    group.appendChild(icon);
    group.appendChild(label);
    return group;
  };

  const config = {
    data,
    xField: 'type',
    yField: 'value',
    colorField: 'type',
    axis: {
      x: {
        size: 40,
        labelFormatter: (datum, index) => medal(datum, index),
      },
    },
    onReady: (plot) => (chartRef.current = plot),
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| seriesField | 多柱状图区分字段 | string（可选） | - |
| colorField | 和 seriesField 类似，不过会加上颜色通道，详见[color](/options/plots/color) | string（可选） | - |
| stack | 柱状图是否堆叠 | boolean\|[Stack](#stack) | false |
| group | 柱状图是否分组 | boolean\|[Group](#group) | false |
| percent | 堆叠状态下柱状图是否百分比展示 | boolean | false |
| conversionTag | 转化率配置 | [conversionTag](#conversiontag) | - |
| markBackground | 元素背景配置，和配置柱子无区别，可以看做是放置于底层的 Column 组件，需要配置 `scale.y.domain` 才能生效 | [MarkBackground](#markbackground) | - |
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
| annotations | 视图好比一个画板，`Column` 组件默认在其上绘制了一个柱状图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |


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


### ConversionTag

| 属性    | 描述                          | 类型               | 默认值     | 必选 |
| ------- | ----------------------------- | ------------------ | ---------- | ---- |
| size | Icon 高度      | number | 40        |   false   |
| arrowSize | 箭头大小          |   number   | 20 |  false    |
| spacing | 距离柱子间距      | boolean            | 4      |   false   |
| text | 文本配置 | number             | 0          |      |
| style | Icon 样式 | [ShapeAttrs](/options/plots/style#绘图属性)            | -         |   false   |

```ts
type Text = {
  /** 文字样式 */
  style?: ShapeAttrs;
  /** 文本格式化 */
  formatter?: (prev: number, next: number) => string;
};
```

### MarkBackground

```ts
type MarkBackground = {
  /** background 样式 */
  style?: ShapeAttrs;
  [key: string]: any
};
```

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何调整分组距离

<img alt="line-1.jpg" width=600 src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*a4wxTY0kUR4AAAAAQoAAAAgAemJ7AQ/original" />

- 组内距离

```js
group: {
  padding: 0, // 0 ~ 1
}
```

- 组间距离，详见[比例尺](/options/plots/scale/band)

```js
scale: {
  x: {
    padding: 0.2 // 0 ~ 1
  }
}
```

2. 如何设置柱子最小高度

```js
style: {
  minHeight: 20
}
```

3. 如何设置柱子宽度占比

```js
style: {
  columnWidthRatio: 0.2, // 0 ~ 1
}
```

4. 如何设置柱子宽度

```js
style: {
  minWidth: 20,
  maxWidth: 20
}
```

5. 如何设置组内柱子间距离

```js
style: {
  inset: 2,
  // insetRight: 2
  // insetLeft: 2
}
```

## More examples

**Maximum column width**

Cap column width so sparse categories stay readable.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: [{ letter: 'A', frequency: 120 }],
    xField: 'letter',
    yField: 'frequency',
    scale: {
      x: { padding: 0.5 },
    },
    style: {
      maxWidth: 200,
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Column range slider**

Drag the slider to choose a range of cities.

```playground
import { Column } from '@ant-design/charts';
import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const chartRef = useRef();
  useEffect(() => {
    console.log({ chartRef });
    if (chartRef.current) {
    }
  }, []);
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/be63e0a2-d2be-4c45-97fd-c00f752a66d4.json',
    },
    xField: '城市',
    yField: '销售额',
    slider: {
      x: {
        values: [0.1, 0.2],
      },
    },
  };
  return <Column {...config} ref={chartRef} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Scrollable columns**

Scroll to see sales for cities outside the current view.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/be63e0a2-d2be-4c45-97fd-c00f752a66d4.json',
    },
    xField: '城市',
    yField: '销售额',
    scrollbar: {
      x: {
        ratio: 0.05,
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Shaded column range**

Shade a range of months behind the columns.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { month: '1', value: 1078 },
  { month: '2', value: 1216 },
  { month: '3', value: 758 },
  { month: '4', value: 623 },
  { month: '5', value: 319 },
  { month: '6', value: 422 },
  { month: '7', value: -4 },
  { month: '8', value: -217 },
  { month: '9', value: -358 },
  { month: '10', value: 1513 },
  { month: '11', value: 1388 },
  { month: '12', value: 597 },
];

const DemoColumn = () => {
  const config = {
    data,
    xField: 'month',
    yField: 'value',
    scale: {
      y: {
        domainMax: 2000,
        domainMin: -1000,
      },
    },
    axis: {
      x: {
        labelFormatter: (val) => `${val} 月`,
      },
    },
    annotations: [
      {
        type: 'rangeX',
        data: [{ month: ['7', '9'] }],
        xField: 'month',
      },
    ],
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Range columns**

Draw from start to end values to show monthly profit changes.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const EPSILON = 1e-6;

const DemoColumn = () => {
  const config = {
    data: [
      { month: 'Jan.', profit: 387264, start: 0, end: 387264 },
      { month: 'Feb.', profit: 772096, start: 387264, end: 1159360 },
      { month: 'Mar.', profit: 638075, start: 1159360, end: 1797435 },
      { month: 'Apr.', profit: -211386, start: 1797435, end: 1586049 },
      { month: 'May', profit: -138135, start: 1586049, end: 1447914 },
      { month: 'Jun', profit: -267238, start: 1447914, end: 1180676 },
      { month: 'Jul.', profit: 431406, start: 1180676, end: 1612082 },
      { month: 'Aug.', profit: 363018, start: 1612082, end: 1975100 },
      { month: 'Sep.', profit: -224638, start: 1975100, end: 1750462 },
      { month: 'Oct.', profit: -299867, start: 1750462, end: 1450595 },
      { month: 'Nov.', profit: 607365, start: 1450595, end: 2057960 },
      { month: 'Dec.', profit: 1106986, start: 2057960, end: 3164946 },
      { month: 'Total', start: 0, end: 3164946 },
    ],
    xField: 'month',
    yField: ['start', 'end'],
    colorField: (d) => (d.month === 'Total' ? 'Total' : d.profit > 0 ? 'Increase' : 'Decrease'),
    axis: {
      y: { labelFormatter: '~s' },
    },
    tooltip: {
      items: ['start', 'end'],
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Grouped stacked columns**

Compare order totals by group and see their subcategory mix.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/mor%26R5yBI9/stack-group-column.json',
    },
    xField: 'product_type',
    yField: 'order_amt',
    seriesField: 'sex',
    stack: {
      groupBy: ['x', 'series'],
      series: false,
    },
    colorField: 'product_sub_type',
    tooltip: (item) => {
      return { origin: item };
    },
    interaction: {
      tooltip: {
        render: (e, { title, items }) => {
          return (
            <div>
              <h4>{title}</h4>
              {items.map((item) => {
                const { name, color, origin } = item;
                return (
                  <div>
                    <div style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <span
                          style={{
                            display: 'inline-block',
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: color,
                            marginRight: 6,
                          }}
                        ></span>
                        <span>
                          {origin['product_sub_type']}-{name}
                        </span>
                      </div>
                      <b>{origin['order_amt']}</b>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        },
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Stacked population columns**

Stack age groups to compare state populations and their mix.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/column-stacked.json',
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
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Bands between stacks**

Connect matching segments across adjacent stacks.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/8elHX%26irfq/stack-column-data.json',
    },
    xField: 'year',
    yField: 'value',
    stack: true,
    colorField: 'type',
    label: {
      text: 'value',
      textBaseline: 'bottom',
      position: 'inside',
    },
    interaction: {
      elementHighlightByColor: {
        link: true,
      },
    },
    state: {
      active: { linkFill: 'rgba(0,0,0,0.25)', stroke: 'black', lineWidth: 0.5 },
      inactive: { opacity: 0.5 },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Stack totals**

Label each stack with its total at the top.

```playground
import { Column } from '@ant-design/charts';
import { forEach, groupBy } from 'lodash';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const [data, setData] = useState([]);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/antfincdn/8elHX%26irfq/stack-column-data.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  useEffect(() => {
    asyncFetch();
  }, []);

  const annotations = [];
  forEach(groupBy(data, 'year'), (values, k) => {
    const value = values.reduce((a, b) => a + b.value, 0);
    annotations.push({
      type: 'text',
      data: [k, value],
      xField: 'year',
      yField: 'value',
      style: {
        text: `${value}`,
        fontSize: 14,
        fill: 'rgba(0,0,0,0.85)',
        textBaseline: 'bottom',
        position: 'top',
        textAlign: 'center',
      },
      tooltip: false,
    });
  });

  const config = {
    data,
    xField: 'year',
    yField: 'value',
    stack: true,
    colorField: 'type',
    label: {
      text: 'value',
      textBaseline: 'bottom',
      position: 'inside',
    },
    annotations,
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Space between paired columns**

Add gaps between side-by-side rainfall columns.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/iPY8JFnxdb/dodge-padding.json',
    },
    xField: '月份',
    yField: '月均降雨量',
    colorField: 'name',
    group: true,
    style: {
      // 矩形四个方向的内边距
      inset: 5,
      // 矩形单个方向的内边距
      // insetLeft:5,
      // insetRight:20,
      // insetBottom:10
      // insetTop:10
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**Live column updates**

Watch columns change as data updates on a timer.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DATA = [1, 2, 3, 4, 5, 6, 7, 8];

const DemoColumn = () => {
  const [data, setData] = React.useState(DATA);

  React.useEffect(() => {
    const time = setInterval(() => {
      setData([
        ...DATA.sort(() => {
          return Math.random() - 0.5;
        }),
      ]);
    }, 2000);
    return () => clearInterval(time);
  }, []);

  const config = {
    data: data.map((value) => ({
      index: value.toString(),
      value,
    })),
    xField: 'index',
    yField: 'value',
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**100% stacked columns**

Compare each country's share of the yearly total.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  {
    country: 'Asia',
    year: '1750',
    value: 502,
  },
  {
    country: 'Asia',
    year: '1800',
    value: 635,
  },
  {
    country: 'Asia',
    year: '1850',
    value: 809,
  },
  {
    country: 'Asia',
    year: '1900',
    value: 947,
  },
  {
    country: 'Asia',
    year: '1950',
    value: 1402,
  },
  {
    country: 'Asia',
    year: '1999',
    value: 3634,
  },
  {
    country: 'Asia',
    year: '2050',
    value: 5268,
  },
  {
    country: 'Africa',
    year: '1750',
    value: 106,
  },
  {
    country: 'Africa',
    year: '1800',
    value: 107,
  },
  {
    country: 'Africa',
    year: '1850',
    value: 111,
  },
  {
    country: 'Africa',
    year: '1900',
    value: 133,
  },
  {
    country: 'Africa',
    year: '1950',
    value: 221,
  },
  {
    country: 'Africa',
    year: '1999',
    value: 767,
  },
  {
    country: 'Africa',
    year: '2050',
    value: 1766,
  },
  {
    country: 'Europe',
    year: '1750',
    value: 163,
  },
  {
    country: 'Europe',
    year: '1800',
    value: 203,
  },
  {
    country: 'Europe',
    year: '1850',
    value: 276,
  },
  {
    country: 'Europe',
    year: '1900',
    value: 408,
  },
  {
    country: 'Europe',
    year: '1950',
    value: 547,
  },
  {
    country: 'Europe',
    year: '1999',
    value: 729,
  },
  {
    country: 'Europe',
    year: '2050',
    value: 628,
  },
];

const DemoArea = () => {
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    colorField: 'country',
    percent: true,
    stack: true,
    interaction: {
      tooltip: {
        shared: true,
      },
    },
    tooltip: { channel: 'y0', valueFormatter: '.0%' },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**Image legend markers**

Replace default legend marks with brand images.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '抖音', sold: 275 },
  { type: '快手', sold: 115 },
  { type: '小米', sold: 120 },
  { type: '微信', sold: 350 },
  { type: 'Keep', sold: 150 },
];

const DemoColumn = () => {
  const logo = [
    ['抖音', 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*8IXHQLvx9QkAAAAAAAAAAAAADmJ7AQ/original'],
    ['快手', 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*swueRrrKvbcAAAAAAAAAAAAADmJ7AQ/original'],
    ['小米', 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*79G3TIt3mBoAAAAAAAAAAAAADmJ7AQ/original'],
    ['微信', 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*_ELBTJLp0dQAAAAAAAAAAAAADmJ7AQ/original'],
    ['Keep', 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*JzbKRpFhR14AAAAAAAAAAAAADmJ7AQ/original'],
  ];
  const chartRef = React.useRef();
  const config = {
    data,
    xField: 'type',
    yField: 'sold',
    colorField: 'type',
    onReady: ({ chart }) => {
      chartRef.current = chart;
    },
    legend: {
      color: {
        itemMarker: (name, index) => () => {
          const chart = chartRef.current;
          const { canvas } = chart.getContext();
          const { document } = canvas;
          window.c = chartRef.current;
          const image = document.createElement('image', {
            style: {
              width: 20,
              height: 20,
              anchor: '0.5 0.5',
              src: logo[index][1],
            },
          });
          const tooltip = document.createElement('html', {
            style: {
              innerHTML: `<p style="color: red; width: 80; text-align: center;line-height: 30px">${name}</p>`,
              fill: 'white',
              stroke: '#ccc',
              width: 80,
              height: 30,
              pointerEvents: 'none',
              visibility: 'hidden',
            },
          });
          canvas.appendChild(tooltip);
          image.addEventListener('mousemove', (e) => {
            tooltip.setPosition(e.x, e.y);
            tooltip.style.visibility = 'visible';

            console.log('move', e.target);
          });
          image.addEventListener('mouseleave', (e) => {
            tooltip.setPosition(0, 0);
            tooltip.style.visibility = 'hidden';

            console.log('leave', e.target);
          });
          return image;
        },
        itemMarkerSize: 40,
        itemLabelText: (_, index) => logo[index][0],
        maxRows: 1,
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```

**2.5D columns**

Use perspective columns for the duration bands.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '1-3秒', value: 0.16 },
  { type: '4-10秒', value: 0.125 },
  { type: '11-30秒', value: 0.24 },
  { type: '31-60秒', value: 0.19 },
  { type: '1-3分', value: 0.22 },
  { type: '3-10分', value: 0.05 },
  { type: '10-30分', value: 0.01 },
  { type: '30+分', value: 0.015 },
];

const DemoColumn = () => {
  const config = {
    data,
    xField: 'type',
    yField: 'value',
    shapeField: 'column25D',
    style: {
      fill: 'rgba(126, 212, 236, 0.8)',
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
```
