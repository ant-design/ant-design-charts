# Scatter

Doing...

## Examples

**Height and weight scatter**

Plot height against weight and color points by sex.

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

**One-dimensional height plot**

Show the distribution of heights on a single axis.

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

**Strip plot**

Use short marks to compare horsepower by cylinder count.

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

**Labeled scatter plot**

Compare fuel economy and horsepower with point labels.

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

**Scatter plot with shapes**

Distinguish categories by both color and point shape.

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

**Scatter colors by value**

Apply a continuous color scale and add a zero line.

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

**Stacked population dots**

Stack individuals by age on opposite sides by sex.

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

**Bubble sizes for death counts**

Size bubbles by death count across years and locations.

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

**Log-scaled bubbles**

Size bubbles on a log scale to limit size extremes.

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

**Scatter with trend line**

Overlay a fitted line to show the overall relationship.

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
