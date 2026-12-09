# Pie Chart

## Introduction

A pie chart is a circular statistical chart that divides a circle into several sector areas to show the proportional relationship of each part of data in the whole. The central angle and area of each sector are proportional to the proportion of that part of data, intuitively presenting the relationship between "whole and parts".

## Code Examples

For more examples, see [Pie Chart](/examples#statistics-pie)

### Basic Usage



**Category share pie**

Show each category's share by slice size.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### Adjust Label Position



**Pie labels outside**

Place labels outside the pie.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      position: 'outside',
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### Custom Label

Implemented through `label.render`.



**Custom pie labels**

Customize the content and layout of outside labels.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '分类一', value: 27 },
  { type: '分类二', value: 25 },
  { type: '分类三', value: 18 },
  { type: '分类四', value: 15 },
  { type: '分类五', value: 10 },
  { type: '其他', value: 5 },
];

const customLabel = (_, datum) => (
  <div style={{ color: '#fff', padding: 4 }}>
    {datum.type} : <b>{datum.value}</b>
  </div>
);

const DemoPie = () => {
  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'type',
      position: 'outside',
      textAlign: 'center',
      transform: [
        {
          type: 'contrastReverse',
        },
      ],
      render: customLabel,
    },
    legend: false,
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### Adjust Inner Radius



**Donut with center text**

Add a text annotation to the center of the donut.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    innerRadius: 0.6,
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
    annotations: [
      {
        type: 'text',
        style: {
          text: 'AntV\nCharts',
          x: '50%',
          y: '50%',
          textAlign: 'center',
          fontSize: 40,
          fontStyle: 'bold',
        },
      },
    ],
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### Set Drawing Area



**Quarter-circle pie**

Fit all slices into a 90-degree arc.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    startAngle: Math.PI,
    endAngle: Math.PI * 1.5,
    label: {
      text: 'type',
      style: {
        fontSize: 14,
        fontWeight: 'bold',
        transform: 'rotate(40)',
      },
      transform: [
        {
          type: 'overlapHide',
        },
      ],
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### Image Fill



**Textured pie slices**

Distinguish slices with image patterns.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { sex: '男', sold: 0.45 },
      { sex: '女', sold: 0.55 },
    ],
    angleField: 'sold',
    colorField: 'sex',
    legend: false,
    label: {
      text: ({ sex, sold }) => {
        return `${sex}: ${parseInt(sold * 100)}%`;
      },
      fill: '#fff',
      fontSize: 18,
    },
    style: {
      padding: 10,
      fill: ({ sex }) => {
        if (sex === '男') {
          return 'p(a)https://gw.alipayobjects.com/zos/antfincdn/FioHMFgIld/pie-wenli1.png';
        }
        return 'p(a)https://gw.alipayobjects.com/zos/antfincdn/Ye2DqRx%2627/pie-wenli2.png';
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



## Configuration

Common properties reference: [Common Configuration](/components/plots/overview#common-configuration)

### Overview

|Configuration|Description|Type|Default|
|-----|---|----|-----|
| data | [Data](/options/plots/data/overview) | Array | [] |
| angleField | Angle mapping field | string  | - |
| colorField | Color mapping channel, see [color](/options/plots/color) | string (optional) | - |
| radius | Radius | number[0~1]  | - |
| innerRadius | Inner radius | number[0~1]  | 0 |
| startAngle | Start angle | number  | - |
| endAngle | End angle | number  | - |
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
| annotations | View is like a drawing board, `Column` component draws a pie chart on it by default, we can overlay more layers on it through annotations, see [Annotations](/examples#statistics-annotation-shape) | Array (optional) | - |

## Events

See [Options - Events](/options/plots/event).

## Methods

See [Chart Overview - Chart Methods](/components/plots/overview#chart-methods).

## FAQ

1. How to avoid label overlapping

<img alt="line-1.jpg" width=600 src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*1kI5Ra8hjJ8AAAAAQgAAAAgAemJ7AQ/fmt.webp" />

Adjust through `label.transform`, for more details see [LabelTransform](/options/plots/label#transform)

```js
label: {
  text: (d) => `${d.type}\n ${d.value}`,
  position: 'spider',
  transform: [
    {
      type: 'overlapDodgeY'
    }
  ]
},
```

## More examples

**Aligned pie callouts**

Connect slices to aligned outer labels with leader lines.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '分类一', value: 27 },
  { type: '分类二', value: 25 },
  { type: '分类三', value: 18 },
  { type: '分类四', value: 15 },
  { type: '分类五', value: 10 },
  { type: '其他', value: 5 },
];
const DemoPie = () => {
  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
      text: (d) => `${d.type}\n ${d.value}`,
      position: 'spider',
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**Rounded donut with labels**

Round the slices and show names and values where they fit.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/pie-doughnut.json',
    },
    angleField: 'value',
    colorField: 'name',
    legend: false,
    innerRadius: 0.6,
    labels: [
      { text: 'name', style: { fontSize: 10, fontWeight: 'bold' } },
      {
        text: (d, i, data) => (i < data.length - 3 ? d.value : ''),
        style: {
          fontSize: 9,
          dy: 12,
        },
      },
    ],
    style: {
      stroke: '#fff',
      inset: 1,
      radius: 10,
    },
    scale: {
      color: {
        palette: 'spectral',
        offset: (t) => t * 0.8 + 0.1,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**Custom pie tooltip**

Hover over a slice for a custom category and value display.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
    tooltip: ({ type, value }) => {
      // Extra fields
      return { type, value };
    },
    interaction: {
      tooltip: {
        render: (e, { items }) => {
          return (
            <React.Fragment>
              {items.map((item) => {
                const { type, value, color } = item;
                return (
                  <div key={type} style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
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
                      <span>{type}</span>
                    </div>
                    <b>{value}</b>
                  </div>
                );
              })}
            </React.Fragment>
          );
        },
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**Linked pie charts**

Hover over a slice to highlight the matching category.

```playground
import { Pie } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const PlotMaps = {};

const DemoPie = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/antfincdn/fKTgtjKdaN/association-pie.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  if (!Object.keys(data).length) {
    return null;
  }

  const showTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit('tooltip:show', {
          data: { data: { area: evt.data.data.area } },
        });
        PlotMaps[plot].chart.emit('element:highlight', {
          data: { data: { area: evt.data.data.area } },
        });
      }
    });
  };

  const hideTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit('tooltip:hide', {
          data: { data: { area: evt.data.data.area } },
        });
        PlotMaps[plot].chart.emit('element:unhighlight', {
          data: { data: { area: evt.data.data.area } },
        });
      }
    });
  };

  const LeftConfig = {
    angleField: 'bill',
    colorField: 'area',
    data: data.pie1,
    label: {
      text: 'bill',
    },
    legend: false,
    tooltip: {
      title: 'area',
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  const RightConfig = {
    angleField: 'value',
    colorField: 'area',
    data: data.pie2,
    label: {
      text: 'value',
    },
    legend: false,
    tooltip: {
      title: 'area',
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <Pie
        style={{ width: '50%' }}
        {...LeftConfig}
        onReady={(plot) => {
          PlotMaps.leftPie = plot;
          plot.chart.on('interval:pointerover', (evt) => {
            showTooltip(evt, 'leftPie');
          });
          plot.chart.on('interval:pointerout', (evt) => {
            hideTooltip(evt, 'leftPie');
          });
        }}
      />
      <Pie
        style={{ width: '50%' }}
        {...RightConfig}
        onReady={(plot) => {
          PlotMaps.rightPie = plot;
          plot.chart.on('interval:pointerover', (evt) => {
            showTooltip(evt, 'rightPie');
          });
          plot.chart.on('interval:pointerout', (evt) => {
            hideTooltip(evt, 'rightPie');
          });
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```
