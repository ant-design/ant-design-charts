# Area

## Examples

**Closing price area chart**

Use a filled area to show Apple's closing prices.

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

**Area chart markers**

Overlay a line and dots to mark individual values.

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

**Area chart with gaps**

Leave gaps where values are missing.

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

**Stacked area chart**

Stack unemployment by industry to show totals and mix.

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

**100% stacked area**

Track each industry's share of unemployment over time.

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

**Step area chart**

Hold values flat between observations with steps.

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

**Gradient area chart**

Apply a gradient fill to Google's price trend.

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

**Area chart by industry**

Distinguish industry unemployment trends with colored areas.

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

**Unemployment streamgraph**

Center industry unemployment bands around a baseline.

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

**Smoothed range area**

Fill between smoothed lower and upper bounds.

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

**Layered stacked areas**

Layer revenue trends by media group and format.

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

**Temperature difference area**

Shade between curves to compare temperatures in two cities.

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
