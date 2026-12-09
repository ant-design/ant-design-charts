# Rose

Doing...

## Examples

**Category rose chart**

Compare category values by sector radius.

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    autoFit: false,
    data: [
      { value: 40, name: 'rose 1' },
      { value: 33, name: 'rose 2' },
      { value: 28, name: 'rose 3' },
      { value: 22, name: 'rose 4' },
      { value: 20, name: 'rose 5' },
      { value: 15, name: 'rose 6' },
      { value: 12, name: 'rose 7' },
      { value: 10, name: 'rose 8' },
    ],
    xField: 'name',
    yField: 'value',
    innerRadius: 0.2,
    colorField: 'name',
    style: {
      radius: 5,
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```

**Labeled rose chart**

Label each sector with its category name.

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    data: [
      { value: 30, name: 'rose 1' },
      { value: 28, name: 'rose 2' },
      { value: 26, name: 'rose 3' },
      { value: 24, name: 'rose 4' },
      { value: 22, name: 'rose 5' },
      { value: 20, name: 'rose 6' },
      { value: 18, name: 'rose 7' },
      { value: 16, name: 'rose 8' },
    ],
    xField: 'name',
    yField: 'value',
    colorField: 'name',
    innerRadius: 0.2,
    scale: { x: { padding: 0 } },
    axis: false,
    legend: false,
    label: {
      text: 'value',
      position: 'outside',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```

**Stacked population rose**

Stack age groups by region to compare population mix.

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const colors = ['#98abc5', '#8a89a6', '#7b6888', '#6b486b', '#a05d56', '#d0743c', '#ff8c00'];

  const config = {
    width: 800,
    height: 800,
    autoFit: false,
    innerRadius: 0.4,
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/rose-stacked-rose.json',
      transform: [
        {
          type: 'fold',
          fields: [
            'Under 5 Years',
            '5 to 13 Years',
            '14 to 17 Years',
            '18 to 24 Years',
            '25 to 44 Years',
            '45 to 64 Years',
            '65 Years and Over',
          ],
          key: 'Age',
          value: 'Population',
        },
      ],
    },
    xField: 'State',
    yField: 'Population',
    colorField: 'Age',
    stack: true,
    scale: {
      y: { type: 'sqrt' },
      color: {
        range: colors,
      },
    },
    axis: {
      x: { position: 'inner' },
      y: {
        labelFormatter: '~s',
        tickFilter: (_, i) => i !== 0,
        direction: 'center',
      },
    },
    legend: { color: { position: 'center', display: 'grid', gridCol: 1 } },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```

**Donut rose chart**

Compare population by year around a center opening.

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRose = () => {
  const config = {
    data: [
      { year: '2001', population: 41.8 },
      { year: '2002', population: 38 },
      { year: '2003', population: 33.7 },
      { year: '2004', population: 30.7 },
      { year: '2005', population: 25.8 },
      { year: '2006', population: 31.7 },
      { year: '2007', population: 33 },
      { year: '2008', population: 46 },
      { year: '2009', population: 38.3 },
      { year: '2010', population: 28 },
      { year: '2011', population: 42.5 },
      { year: '2012', population: 30.3 },
    ],
    xField: 'year',
    yField: 'population',
    colorField: 'year',
    innerRadius: 0.2,
    state: {
      active: {
        fill: '#288AFF',
        stroke: 'black',
        lineWidth: 1,
        zIndex: 101,
      },
      inactive: {
        opacity: 0.5,
        zIndex: 100,
      },
    },
    legend: {
      color: {
        position: 'right',
        layout: {
          justifyContent: 'center',
        },
      },
    },
    interaction: {
      elementHighlight: true,
    },
    scale: { x: { padding: 0 } },
    axis: false,
    style: {
      lineWidth: 1,
      stroke: '#fff',
    },
    label: {
      text: 'year',
      fontSize: 16,
      fontWeight: 800,
      position: 'inside',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```

**Wind rose chart**

Stack wind speed bands by direction to show frequency.

```playground
import { Rose } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { direction: 'N', level: '< 0.5 m/s', value: 1.81 },
  { direction: 'N', level: '0.5-2 m/s', value: 1.78 },
  { direction: 'N', level: '2-4 m/s', value: 0.16 },
  { direction: 'N', level: '4-6 m/s', value: 0.0 },
  { direction: 'N', level: '6-8 m/s', value: 0.0 },
  { direction: 'N', level: '8-10 m/s', value: 0.0 },
  { direction: 'N', level: '> 10 m/s', value: 0.0 },
  { direction: 'NNE', level: '< 0.5 m/s', value: 0.62 },
  { direction: 'NNE', level: '0.5-2 m/s', value: 1.09 },
  { direction: 'NNE', level: '2-4 m/s', value: 0.0 },
  { direction: 'NNE', level: '4-6 m/s', value: 0.0 },
  { direction: 'NNE', level: '6-8 m/s', value: 0.0 },
  { direction: 'NNE', level: '8-10 m/s', value: 0.0 },
  { direction: 'NNE', level: '> 10 m/s', value: 0.0 },
  { direction: 'NE', level: '< 0.5 m/s', value: 0.82 },
  { direction: 'NE', level: '0.5-2 m/s', value: 0.82 },
  { direction: 'NE', level: '2-4 m/s', value: 0.07 },
  { direction: 'NE', level: '4-6 m/s', value: 0.0 },
  { direction: 'NE', level: '6-8 m/s', value: 0.0 },
  { direction: 'NE', level: '8-10 m/s', value: 0.0 },
  { direction: 'NE', level: '> 10 m/s', value: 0.0 },
  { direction: 'ENE', level: '< 0.5 m/s', value: 0.59 },
  { direction: 'ENE', level: '0.5-2 m/s', value: 1.22 },
  { direction: 'ENE', level: '2-4 m/s', value: 0.07 },
  { direction: 'ENE', level: '4-6 m/s', value: 0.0 },
  { direction: 'ENE', level: '6-8 m/s', value: 0.0 },
  { direction: 'ENE', level: '8-10 m/s', value: 0.0 },
  { direction: 'ENE', level: '> 10 m/s', value: 0.0 },
  { direction: 'E', level: '< 0.5 m/s', value: 0.62 },
  { direction: 'E', level: '0.5-2 m/s', value: 2.2 },
  { direction: 'E', level: '2-4 m/s', value: 0.49 },
  { direction: 'E', level: '4-6 m/s', value: 0.0 },
  { direction: 'E', level: '6-8 m/s', value: 0.0 },
  { direction: 'E', level: '8-10 m/s', value: 0.0 },
  { direction: 'E', level: '> 10 m/s', value: 0.0 },
  { direction: 'ESE', level: '< 0.5 m/s', value: 1.22 },
  { direction: 'ESE', level: '0.5-2 m/s', value: 2.01 },
  { direction: 'ESE', level: '2-4 m/s', value: 1.55 },
  { direction: 'ESE', level: '4-6 m/s', value: 0.3 },
  { direction: 'ESE', level: '6-8 m/s', value: 0.13 },
  { direction: 'ESE', level: '8-10 m/s', value: 0.0 },
  { direction: 'ESE', level: '> 10 m/s', value: 0.0 },
  { direction: 'SE', level: '< 0.5 m/s', value: 1.61 },
  { direction: 'SE', level: '0.5-2 m/s', value: 3.06 },
  { direction: 'SE', level: '2-4 m/s', value: 2.37 },
  { direction: 'SE', level: '4-6 m/s', value: 2.14 },
  { direction: 'SE', level: '6-8 m/s', value: 1.74 },
  { direction: 'SE', level: '8-10 m/s', value: 0.39 },
  { direction: 'SE', level: '> 10 m/s', value: 0.13 },
  { direction: 'SSE', level: '< 0.5 m/s', value: 2.04 },
  { direction: 'SSE', level: '0.5-2 m/s', value: 3.42 },
  { direction: 'SSE', level: '2-4 m/s', value: 1.97 },
  { direction: 'SSE', level: '4-6 m/s', value: 0.86 },
  { direction: 'SSE', level: '6-8 m/s', value: 0.53 },
  { direction: 'SSE', level: '8-10 m/s', value: 0.49 },
  { direction: 'SSE', level: '> 10 m/s', value: 0.0 },
  { direction: 'S', level: '< 0.5 m/s', value: 2.66 },
  { direction: 'S', level: '0.5-2 m/s', value: 4.74 },
  { direction: 'S', level: '2-4 m/s', value: 0.64 },
  { direction: 'S', level: '4-6 m/s', value: 0.0 },
  { direction: 'S', level: '6-8 m/s', value: 0.0 },
  { direction: 'S', level: '8-10 m/s', value: 0.49 },
  { direction: 'S', level: '> 10 m/s', value: 0.0 },
  { direction: 'SSW', level: '< 0.5 m/s', value: 2.96 },
  { direction: 'SSW', level: '0.5-2 m/s', value: 4.23 },
  { direction: 'SSW', level: '2-4 m/s', value: 0.34 },
  { direction: 'SSW', level: '4-6 m/s', value: 1.03 },
  { direction: 'SSW', level: '6-8 m/s', value: 0.3 },
  { direction: 'SSW', level: '8-10 m/s', value: 0.0 },
  { direction: 'SSW', level: '> 10 m/s', value: 0.0 },
  { direction: 'SW', level: '< 0.5 m/s', value: 2.53 },
  { direction: 'SW', level: '0.5-2 m/s', value: 4.01 },
  { direction: 'SW', level: '2-4 m/s', value: 1.22 },
  { direction: 'SW', level: '4-6 m/s', value: 0.49 },
  { direction: 'SW', level: '6-8 m/s', value: 0.13 },
  { direction: 'SW', level: '8-10 m/s', value: 0.0 },
  { direction: 'SW', level: '> 10 m/s', value: 0.0 },
  { direction: 'WSW', level: '< 0.5 m/s', value: 1.97 },
  { direction: 'WSW', level: '0.5-2 m/s', value: 2.66 },
  { direction: 'WSW', level: '2-4 m/s', value: 1.97 },
  { direction: 'WSW', level: '4-6 m/s', value: 0.79 },
  { direction: 'WSW', level: '6-8 m/s', value: 0.3 },
  { direction: 'WSW', level: '8-10 m/s', value: 0.0 },
  { direction: 'WSW', level: '> 10 m/s', value: 0.0 },
  { direction: 'W', level: '< 0.5 m/s', value: 1.64 },
  { direction: 'W', level: '0.5-2 m/s', value: 1.71 },
  { direction: 'W', level: '2-4 m/s', value: 0.92 },
  { direction: 'W', level: '4-6 m/s', value: 1.45 },
  { direction: 'W', level: '6-8 m/s', value: 0.26 },
  { direction: 'W', level: '8-10 m/s', value: 0.1 },
  { direction: 'W', level: '> 10 m/s', value: 0.0 },
  { direction: 'WNW', level: '< 0.5 m/s', value: 1.32 },
  { direction: 'WNW', level: '0.5-2 m/s', value: 2.4 },
  { direction: 'WNW', level: '2-4 m/s', value: 0.99 },
  { direction: 'WNW', level: '4-6 m/s', value: 1.61 },
  { direction: 'WNW', level: '6-8 m/s', value: 0.33 },
  { direction: 'WNW', level: '8-10 m/s', value: 0.0 },
  { direction: 'WNW', level: '> 10 m/s', value: 0.0 },
  { direction: 'NW', level: '< 0.5 m/s', value: 1.58 },
  { direction: 'NW', level: '0.5-2 m/s', value: 4.28 },
  { direction: 'NW', level: '2-4 m/s', value: 1.28 },
  { direction: 'NW', level: '4-6 m/s', value: 0.76 },
  { direction: 'NW', level: '6-8 m/s', value: 0.66 },
  { direction: 'NW', level: '8-10 m/s', value: 0.69 },
  { direction: 'NW', level: '> 10 m/s', value: 0.03 },
  { direction: 'NNW', level: '< 0.5 m/s', value: 1.51 },
  { direction: 'NNW', level: '0.5-2 m/s', value: 5.0 },
  { direction: 'NNW', level: '2-4 m/s', value: 1.32 },
  { direction: 'NNW', level: '4-6 m/s', value: 0.13 },
  { direction: 'NNW', level: '6-8 m/s', value: 0.23 },
  { direction: 'NNW', level: '8-10 m/s', value: 0.13 },
  { direction: 'NNW', level: '> 10 m/s', value: 0.07 },
];

const colors = ['#E3F4BF', '#BEF7C8', '#86E6C8', '#36CFC9', '#209BDD', '#1581E6', '#0860BF'];

const DemoRose = () => {
  const config = {
    data,
    xField: 'direction',
    yField: 'value',
    colorField: 'level',
    sizeField: 18,
    stack: true,
    state: {
      active: {
        fill: '#288AFF',
        stroke: 'black',
        lineWidth: 1,
        zIndex: 101,
      },
      inactive: {
        opacity: 0.5,
        zIndex: 100,
      },
    },
    interaction: {
      elementHighlight: true,
      tooltip: {
        shared: true,
      },
    },
    scale: { x: { padding: 0 }, color: { range: colors } },
    axis: {
      x: {
        line: true,
        grid: true,
        gridLineDash: [0, 0],
        gridLineWidth: 1,
      },
      y: {
        title: false,
        line: true,
        gridLineWidth: 1,
      },
    },
    style: {
      lineWidth: 1,
      stroke: '#fff',
    },
  };
  return <Rose {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRose />);
```
