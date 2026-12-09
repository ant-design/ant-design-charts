# CirclePacking

Doing...

## Examples

**Circle packing**

Use nested circles for hierarchy and size for value.

```playground
import { CirclePacking } from '@ant-design/charts';
import { interpolateHcl } from 'd3-interpolate';
import React from 'react';
import { createRoot } from 'react-dom/client';
const DemoCirclePacking = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/flare.json',
    },
    valueField: 'value',
    scale: {
      color: {
        domain: [0, 5],
        range: ['hsl(152,80%,80%)', 'hsl(228,30%,40%)'],
        interpolate: interpolateHcl,
      },
    },
  };
  return <CirclePacking {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCirclePacking />);
```

**Circle packing labels**

Name circles and hide labels that do not fit.

```playground
import { CirclePacking } from '@ant-design/charts';
import { interpolateHcl } from 'd3-interpolate';
import React from 'react';
import { createRoot } from 'react-dom/client';
const DemoCirclePackingLabel = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/flare.json',
    },
    valueField: 'value',
    scale: {
      color: {
        domain: [0, 5],
        range: ['hsl(152,80%,80%)', 'hsl(228,30%,40%)'],
        interpolate: interpolateHcl,
      },
    },
    label: {
      text: (d) => (d.height === 0 ? d.data.name : ''),
      position: 'inside',
      transform: [
        {
          type: 'overflowHide',
        },
      ],
    },
  };
  return <CirclePacking {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCirclePackingLabel />);
```

**Circle packing spacing**

Adjust the space between circles to clarify the hierarchy.

```playground
import { CirclePacking } from '@ant-design/charts';
import { interpolateHcl } from 'd3-interpolate';
import React from 'react';
import { createRoot } from 'react-dom/client';
const DemoCirclePackingPadding = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/flare.json',
    },
    valueField: 'value',
    scale: {
      color: {
        domain: [0, 5],
        range: ['hsl(152,80%,80%)', 'hsl(228,30%,40%)'],
        interpolate: interpolateHcl,
      },
    },
    layout: {
      padding: 10,
    },
  };
  return <CirclePacking {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCirclePackingPadding />);
```
