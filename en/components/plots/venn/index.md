# Venn

Doing...

## Examples

**Three-set Venn diagram**

Show how three sets intersect with overlapping regions.

```playground
import { Venn } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoVenn = () => {
  const config = {
    data: [
      { sets: ['A'], size: 12, label: 'A' },
      { sets: ['B'], size: 12, label: 'B' },
      { sets: ['C'], size: 12, label: 'C' },
      { sets: ['A', 'B'], size: 2, label: 'A&B' },
      { sets: ['A', 'C'], size: 2, label: 'A&C' },
      { sets: ['B', 'C'], size: 2, label: 'B&C' },
      { sets: ['A', 'B', 'C'], size: 1 },
    ],
    sizeField: 'size',
    style: { fillOpacity: 0.85 },
    label: {
      position: 'inside',
      text: (d) => d.label || '',
    },
    tooltip: {
      title: false,
      items: [
        (d) => {
          return { name: d.key, value: d.size };
        },
      ],
    },
  };
  return <Venn {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoVenn />);
```

**Venn region colors**

Color regions by set or intersection size.

```playground
import { Venn } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoVenn = () => {
  const config = {
    data: [
      { sets: ['A'], size: 12, label: 'A' },
      { sets: ['B'], size: 12, label: 'B' },
      { sets: ['C'], size: 12, label: 'C' },
      { sets: ['A', 'B'], size: 2, label: 'A&B' },
      { sets: ['A', 'C'], size: 2, label: 'A&C' },
      { sets: ['B', 'C'], size: 2, label: 'B&C' },
      { sets: ['A', 'B', 'C'], size: 1 },
    ],
    sizeField: 'size',
    label: {
      position: 'inside',
      text: (d) => d.label || '',
    },
    tooltip: {
      title: false,
      items: [
        (d) => {
          return { name: d.key, value: d.size };
        },
      ],
    },
    style: {
      fillOpacity: 0.85,
      fill: (datum, index, data) => {
        console.log(data);
        const { size } = datum;
        if (size <= 2) return '#f4bb51';
      },
    },
  };
  return <Venn {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoVenn />);
```

**Venn intersection labels**

Label the sets and their intersections directly.

```playground
import { Venn } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoVenn = () => {
  const config = {
    data: [
      { sets: ['A'], size: 12, label: 'A' },
      { sets: ['B'], size: 12, label: 'B' },
      { sets: ['C'], size: 12, label: 'C' },
      { sets: ['A', 'B'], size: 2, label: 'A&B' },
      { sets: ['A', 'C'], size: 2, label: 'A&C' },
      { sets: ['B', 'C'], size: 2, label: 'B&C' },
      { sets: ['A', 'B', 'C'], size: 1 },
    ],
    sizeField: 'size',
    style: { fillOpacity: 0.85 },
    label: {
      position: 'inside',
      text: (d) => d.label || '',
      transform: [{ type: 'contrastReverse' }],
    },
  };
  return <Venn {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoVenn />);
```

**Venn data transform**

Build overlapping regions from sets and counts.

```playground
import { Venn } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoVenn = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/c4c17fe9-0a93-4255-bc1e-1ff84966d24a.json',
      transform: [
        {
          type: 'venn',
          sets: 'sets',
          size: 'size',
          as: ['key', 'path'],
        },
      ],
    },
    setsField: 'sets',
    sizeField: 'size',
    style: { fillOpacity: 0.85 },
    scale: {
      color: {
        range: ['#9DF5CA', '#61DDAA', '#42C090'],
      },
    },
    label: {
      position: 'inside',
      style: {
        lineHeight: 20,
      },
      text: (datum) => {
        return `${datum.size}`;
      },
    },
    tooltip: {
      title: false,
      items: [
        (d) => {
          return { name: d.key, value: d.size };
        },
      ],
    },
    interaction: {
      tooltip: {
        // render 回调方法返回一个innerHTML 或者 DOM
        render: (event, { title, items }) => {
          return (
            <div>
              {items.map((d) => (
                <p key={d.name} style={{ margin: 0 }}>
                  <span>{d.name}</span>
                  <span style={{ color: d.color }}> {d.value}</span>{' '}
                </p>
              ))}
            </div>
          );
        },
      },
    },
  };
  return <Venn {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoVenn />);
```

**Highlight Venn regions**

Hover over a set or intersection to highlight it.

```playground
import { Venn } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoVenn = () => {
  const config = {
    data: [
      { sets: ['A'], size: 12, label: 'A' },
      { sets: ['B'], size: 12, label: 'B' },
      { sets: ['C'], size: 12, label: 'C' },
      { sets: ['A', 'B'], size: 2, label: 'A&B' },
      { sets: ['A', 'C'], size: 2, label: 'A&C' },
      { sets: ['B', 'C'], size: 2, label: 'B&C' },
      { sets: ['A', 'B', 'C'], size: 1 },
    ],
    sizeField: 'size',
    style: { fillOpacity: 0.85 },
    label: {
      position: 'inside',
      text: (d) => d.label || '',
    },
    tooltip: {
      title: false,
      items: [
        (d) => {
          return { name: d.key, value: d.size };
        },
      ],
    },
    state: {
      active: {
        fillOpacity: 0.8,
        stroke: 'red',
        lineWidth: 1,
      },
      inactive: {
        fillOpacity: 0.2,
        lineWidth: 0,
      },
    },
    interaction: {
      elementHighlight: true,
    },
  };
  return <Venn {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoVenn />);
```
