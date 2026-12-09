# Line

## Examples

**Line with square markers**

Mark each yearly observation with a square.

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

**Smooth line chart**

Connect yearly observations with a smooth curve.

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

**Variable-width lines**

Vary line width by value and color by series.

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

**Connect across gaps**

Connect the valid points on either side of missing values.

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

**Multiple lines, one color**

Show regional unemployment trends in the same color.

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

**Normalized index lines**

Align index baselines to compare relative returns.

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

**Line colors by weather**

Color line segments by weather condition.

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

**Line threshold colors**

Color temperatures above the threshold red.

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

**Line end labels**

Name each series at the end of its line.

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

**Line chart range slider**

Drag the slider to focus on a date range.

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

**Line styles by series**

Set dashes and opacity by series with a callback.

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

**Line with area fill**

Fill beneath the line to emphasize the trend.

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

**Hand-drawn lines**

Render series trends with hand-drawn strokes.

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
