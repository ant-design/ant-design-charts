# Annotation Shape

## Examples

**Target ticks on bars**

Mark each bar's reference value with a red tick.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoAnnotationShape = () => {
  const data = [
    { x: 'Jan', tick: 9.3, value: 11.5 },
    { x: 'Feb', tick: 10.5, value: 12 },
    { x: 'Mar', tick: 11.2, value: 11.7 },
    { x: 'Apr', tick: 11.2, value: 12.4 },
    { x: 'May', tick: 12.7, value: 13.5 },
    { x: 'Jun', tick: 13.1, value: 11.9 },
    { x: 'Jul', tick: 12.2, value: 14.6 },
    { x: 'Aug', tick: 12.2, value: 17.2 },
    { x: 'Sep', tick: 10.1, value: 16.9 },
    { x: 'Oct', tick: 14.5, value: 15.4 },
    { x: 'Nov', tick: 14.5, value: 16.9 },
    { x: 'Dec', tick: 15.5, value: 17.2 },
  ];

  const config = {
    data,
    xField: 'x',
    yField: 'value',
    paddingRight: 30,
    sizeField: 20,
    axis: { x: { title: false } },
    labels: [
      {
        text: 'value',
        position: 'right',
        formatter: (v) => `${v}min`,
        dx: 4,
        textAlign: 'start',
      },
    ],
    style: { fillOpacity: 0.65, lineWidth: 1 },
    annotations: [
      {
        type: 'point',
        xField: 'x',
        yField: 'tick',
        shapeField: 'line',
        sizeField: 15,
        style: { stroke: 'red' },
        tooltip: false,
      },
    ],
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoAnnotationShape />);
```

**Badges on lines**

Add badges at line ends to identify each series.

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoAnnotationShape = () => {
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
    axis: { x: { labelAutoHide: 'greedy' } },
    annotations: [
      {
        type: 'text',
        data: [new Date('2017-12-17'), 100],
        shape: 'badge',
        style: {
          text: '100',
          dy: -1,
          markerSize: 24,
          markerFill: '#6395FA',
          markerFillOpacity: 0.55,
        },
        tooltip: false,
      },
    ],
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoAnnotationShape />);
```

**Chart watermark**

Overlay repeated diagonal text on the chart.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoAnnotationShape = () => {
  const data = [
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
  ];

  const config = {
    data,
    xField: 'month',
    yField: ['end', 'start'],
    colorField: (d) => (d.month === 'Total' ? 'Total' : d.profit > 0 ? 'Increase' : 'Decrease'),
    axis: { y: { labelFormatter: '~s' } },
    tooltip: {
      items: [
        { channel: 'y', valueFormatter: '~s' },
        { channel: 'y1', valueFormatter: '~s' },
      ],
    },
    annotations: [
      {
        type: 'shape',
        style: {
          x: '80%',
          y: '70%',
          render: ({ x, y }, context) => {
            const { document } = context;
            const g = document.createElement('g', {});
            const c1 = document.createElement('circle', {
              style: {
                cx: x,
                cy: y,
                lineWidth: 4,
                r: 65,
                stroke: 'red',
                opacity: 0.3,
              },
            });
            const c2 = document.createElement('circle', {
              style: {
                cx: x,
                cy: y,
                lineWidth: 2,
                r: 50,
                stroke: 'red',
                opacity: 0.3,
              },
            });
            const text = document.createElement('text', {
              style: {
                x,
                y,
                text: '数据保密',
                transformOrigin: 'center',
                transform: 'rotate(30)',
                fontSize: 20,
                fill: 'red',
                textAlign: 'center',
                textBaseline: 'middle',
                fillOpacity: 0.3,
              },
            });
            g.appendChild(c1);
            g.appendChild(c2);
            g.appendChild(text);
            return g;
          },
        },
      },
    ],
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoAnnotationShape />);
```

**Scatter reference lines**

Mark comparison thresholds with labeled reference lines.

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoAnnotations = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/top-30-countries-by-quality-of-life.json',
    },
    xField: 'x',
    yField: 'y',
    shapeField: 'circle',
    scale: { x: { domain: [137.5, 212] }, y: { domain: [0, 80] } },
    label: { text: 'name', fontSize: 10, dy: 6 },
    annotations: [
      {
        type: 'lineX',
        data: [200],
        style: {
          lineWidth: 2,
          stroke: 'red',
        },
      },
      {
        type: 'lineY',
        data: [30],
        style: {
          lineWidth: 2,
          stroke: 'red',
        },
        labels: [
          {
            text: 'lineX text',
            position: 'right',
            textBaseline: 'bottom',
            fill: '#000',
            fillOpacity: 0.45,
            background: true,
            backgroundFill: '#000',
            backgroundOpacity: 0.15,
          },
        ],
      },
      {
        type: 'text',
        data: [200, 80],
        style: {
          text: `2017-12-17, 受比特币影响，blockchain 搜索热度达到峰值：100`,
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
      },
    ],
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoAnnotations />);
```
