# Sunburst

Doing...

## Examples

**Coffee flavor sunburst**

Show coffee flavor categories in rings from the center out.

```playground
import { Sunburst } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSunburst = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/ryp44nvUYZ/coffee.json',
    },
    animate: {
      enter: { type: 'waveIn' },
    },
    innerRadius: 0,
  };
  return <Sunburst {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSunburst />);
```

**Sunburst slice labels**

Name slices and hide labels that do not fit.

```playground
import { Sunburst } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSunburst = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/sunburst.json',
    },
    valueField: 'sum',
    label: {
      text: 'name',
      transform: [
        {
          type: 'overflowHide',
        },
      ],
    },
  };
  return <Sunburst {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSunburst />);
```

**Sunburst colors by category**

Assign slice colors by category label.

```playground
import { Sunburst } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSunburst = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/sunburst.json',
    },
    valueField: 'sum',
    colorField: 'label',
  };
  return <Sunburst {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSunburst />);
```

**Highlighted sunburst slices**

Use a distinct fill to emphasize selected categories.

```playground
import { Sunburst } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSunburst = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/sunburst.json',
    },
    valueField: 'sum',
    style: {
      fill: (v) => {
        if (v['path'] === '类别 3') return 'red';
        if (v['name'] === '类别 2.1.1') return 'red';
      },
    },
  };
  return <Sunburst {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSunburst />);
```

**Sunburst drill-down**

Click a slice to drill down and use breadcrumbs to go back.

```playground
import { Sunburst } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSunburst = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/sunburst.json',
    },
    valueField: 'sum',
    label: {
      text: 'name',
      transform: [
        {
          type: 'overflowHide',
        },
      ],
    },
    interaction: {
      drillDown: {
        breadCrumb: {
          rootText: '起始',
          style: {
            fontSize: '18px',
            fill: '#333',
          },
          active: {
            fill: 'red',
          },
        },
        // FixedColor default: true, true -> drillDown update scale, false -> scale keep.
        fixedColor: false,
      },
    },
    state: {
      active: { zIndex: 2, stroke: 'red' },
      inactive: { zIndex: 1, stroke: '#fff' },
    },
  };
  return <Sunburst {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSunburst />);
```
