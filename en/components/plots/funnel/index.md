# Funnel Chart

## Introduction

A funnel chart is a visualization that resembles a funnel, primarily used to show conversion efficiency across stages in a business process. Its characteristics include:

- Narrow-down shape: The top represents the initial stage (e.g., potential users), the bottom represents the final stage (e.g., converted customers), with each stage's width proportional to its value.
- Process flow display: Stages are arranged in business logic order (e.g., "Exposure → Click → Inquiry → Order"), intuitively showing loss and retention at each step.
- Data annotation: Each stage is usually annotated with specific values and conversion rates (e.g., "Clicks 1000, conversion rate 20%"), facilitating quantitative analysis.

## Code Examples

For more examples, see [Funnel Chart](/examples#statistics-funnel)

### Basic Usage



**Conversion funnel**

Show how many users remain at each stage.

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { stage: '简历筛选', number: 253 },
    { stage: '初试人数', number: 151 },
    { stage: '复试人数', number: 113 },
    { stage: '录取人数', number: 87 },
    { stage: '入职人数', number: 59 },
  ];

  const config = {
    data,
    xField: 'stage',
    yField: 'number',
    label: {
      text: (d) => `${d.stage}\n${d.number}`,
    },
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### Different Shapes



**Pyramid funnel**

Use a pyramid shape for stage counts and conversion rates.

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { action: '浏览网站', pv: 50000 },
    { action: '放入购物车', pv: 35000 },
    { action: '生成订单', pv: 25000 },
    { action: '支付订单', pv: 15000 },
    { action: '完成交易', pv: 8000 },
  ];

  const config = {
    data,
    xField: 'action',
    yField: 'pv',
    shapeField: 'pyramid',
    label: [
      {
        text: (d) => d.pv,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 1,
                  width: 30,
                  background: '#aaa',
                  margin: '0 20',
                }}
              ></div>
            );
        },
        position: 'top-right',
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.pv / data[i - 1].pv) * 100).toFixed(2) + '%';
        },
        position: 'top-right',
        textAlign: 'left',
        textBaseline: 'middle',
        dx: 40,
      },
    ],
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### Transposed



**Horizontal funnel**

Lay out stages sideways and label conversion rates.

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { stage: '简历筛选', number: 253 },
    { stage: '初试人数', number: 151 },
    { stage: '复试人数', number: 113 },
    { stage: '录取人数', number: 87 },
    { stage: '入职人数', number: 59 },
  ];

  const config = {
    data: data,
    xField: 'stage',
    yField: 'number',
    isTransposed: false,
    label: [
      {
        text: (d) => d.number,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 30,
                  width: 1,
                  background: '#aaa',
                  marginTop: -30,
                }}
              ></div>
            );
        },
        position: 'top-left',
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.number / data[i - 1].number) * 100).toFixed(2) + '%';
        },
        position: 'top-left',
        textAlign: 'middle',
        textBaseline: 'bottom',
        dy: -30,
      },
    ],
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### Mirror Comparison



**Mirror funnels**

Compare visitor counts and conversion across two sites.

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { action: '访问', visitor: 500, site: '站点1' },
    { action: '浏览', visitor: 400, site: '站点1' },
    { action: '交互', visitor: 300, site: '站点1' },
    { action: '下单', visitor: 200, site: '站点1' },
    { action: '完成', visitor: 100, site: '站点1' },
    { action: '访问', visitor: 550, site: '站点2' },
    { action: '浏览', visitor: 420, site: '站点2' },
    { action: '交互', visitor: 280, site: '站点2' },
    { action: '下单', visitor: 150, site: '站点2' },
    { action: '完成', visitor: 80, site: '站点2' },
  ];

  const uPosition = (item, values) => {
    if (item.site === '站点2') {
      return values[0];
    }
    return values[1];
  };

  const config = {
    data,
    xField: 'action',
    yField: 'visitor',
    compareField: 'site',
    style: {
      stroke: '#fff',
    },
    label: [
      {
        text: (d) => d.visitor,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 1,
                  width: 30,
                  background: '#aaa',
                  marginLeft: _.site === '站点2' ? -30 : 0,
                }}
              ></div>
            );
        },
        position: (item) => uPosition(item, ['top-left', 'top-right']),
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.visitor / data[i - 1].visitor) * 100).toFixed(2) + '%';
        },
        position: (item) => uPosition(item, ['top-left', 'top-right']),
        textAlign: (item) => uPosition(item, ['right', 'left']),
        textBaseline: 'middle',
        dx: (item) => uPosition(item, [-40, 40]),
      },
    ],
    legend: false,
  };
  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```




## Configuration

Common properties reference: [Common Configuration](/components/plots/overview#common-configuration)

### Overview

|Configuration|Description|Type|Default|
|-----|---|----|-----|
| data | [Data](/options/plots/data/overview) | Array | [] |
| xField | X-axis field | string | - |
| yField | Y-axis field | string \| string[] | - |
| shapeField | Stage shape | `funnel` \| `pyramid` | funnel |
| compareField | Comparison field. When this field is declared, it will automatically render as a comparison funnel chart | string | - |
| isTransposed | Whether the funnel chart layout is transposed | boolean | false |
| title | Used to specify chart title content, see [Title](/options/plots/title) | object (optional) | - |
| legend | Auxiliary element of the chart, uses color, size, shape to distinguish different data types, used for filtering data in the chart, see [Legend](/options/plots/legend) | object (optional) | - |
| label | Data labels are one of the means to add annotations to the chart, see [Label](/options/plots/label) | object (optional) | - |
| tooltip | Used to dynamically display detailed information of data points, see [Tooltip](/options/plots/tooltip) | object (optional) | - |
| style | Visual style, configuration details see [Drawing Properties](/options/plots/style#drawing-properties) | object (optional) | - |
| theme | Used to control the overall appearance of the chart, including visual properties such as colors, fonts, margins, see [Theme](/options/plots/theme/overview) | string \| object (optional) | `light` |
| onReady | Chart load callback, used for subsequent [event](/options/plots/event) binding | Function (optional) | - |
| scale | Maps abstract data to visual data, see [Scale](/options/plots/scale/overview) | object (optional) | - |
| animate | Animation as an important part of visualization can significantly improve the expressiveness of data visualization, see [Animation](/options/plots/animate/overview) | object (optional) | - |
| interaction | Provides the ability to explore data on demand, see [Interaction](/options/plots/interaction/overview) | object (optional) | - |
| state | Implements interaction feedback, highlighting, selection and other effects, see [State](/options/plots/state), chart styles under different interactions | object (optional) | - |
| annotations | View is like a drawing board, `Funnel` component draws a funnel chart on it by default, we can overlay more layers on it through annotations, see [Annotations](/examples#statistics-annotation-shape) | Array (optional) | - |

## Events

See [Options - Events](/options/plots/event).

## Methods

See [Chart Overview - Chart Methods](/components/plots/overview#chart-methods).
