# DualAxes

Doing...

## Examples

**Wait time and headcount**

Compare wait time and headcount with columns and a curve.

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

**Segmented lines on one axis**

Draw differently styled line segments on one scale.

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

**Three-axis weather chart**

Compare temperature, precipitation, and evaporation by axis.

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

**Columns and line, shared axis**

Compare stacked columns and a line on a shared axis.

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

**Defect Pareto chart**

Rank defects by frequency and overlay a cumulative percentage.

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

**Columns and line**

Compare two series on one time axis and separate value axes.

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

**Columns and line with notes**

Use in-column labels and text notes to flag key values.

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

**Range columns and line**

Use columns for ranges and a line for another metric.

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

**Columns and multiple lines**

Overlay several trends on one column series.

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

**Column and line range slider**

Drag the slider to filter columns and line together.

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

**Dual-axis lines**

Give each of two time series its own value axis.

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

**Labeled dual-axis lines**

Style each line's labels and value axis separately.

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

**Step line and smooth line**

Show discrete steps alongside a smooth trend.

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

**Multiple lines on dual axes**

Use two axes and line styles to separate groups of series.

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

**Stacked columns and line**

Show composition in stacks and a trend on another axis.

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

**Stack labels and custom legend**

Label segments and customize the combined legend.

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

**100% stacks and line**

Show shares on the left axis and a trend on the right.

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

**Stacked columns and lines**

Compare stacked composition alongside multiple trends.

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

**Grouped columns and line**

Compare categories in groups with one trend line.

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

**Labeled groups and line**

Label grouped columns internally and keep a separate line.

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

**Grouped columns and lines**

Compare groups of columns and lines on one time axis.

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

**Grouped stacks and line**

Overlay a trend line on side-by-side stacks.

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
