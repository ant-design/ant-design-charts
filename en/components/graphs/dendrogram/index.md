# Dendrogram

A dendrogram breaks down items or phenomena into a tree-like structure to systematically display their composition or internal logic.

```js
import { Dendrogram } from '@ant-design/charts';
```

## When to Use

It is suitable for displaying hierarchical data relationships, clarifying key points of an issue, and outlining logical steps to achieve a goal.

## Examples

<!-- prettier-ignore -->


**Algorithm taxonomy**

Show the hierarchy of algorithm categories.

```playground tsx component
import { Dendrogram, type DendrogramOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: DendrogramOptions = {
    autoFit: 'view',
    data,
  };

  return <Dendrogram {...options} />;
};
```




**Dendrogram directions**

Compare horizontal, vertical, and radial layouts.

```playground tsx component
import { Dendrogram, type DendrogramOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: DendrogramOptions = {
    autoFit: 'view',
    data,
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <Dendrogram {...options} direction="vertical" />
      <Dendrogram {...options} direction="horizontal" />
      <Dendrogram {...options} direction="radial" />
    </div>
  );
};
```




**Compact dendrogram layouts**

Compare compact tree layouts in three directions.

```playground tsx component
import { Dendrogram, type DendrogramOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: DendrogramOptions = {
    autoFit: 'view',
    data,
    compact: true,
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <Dendrogram {...options} direction="vertical" />
      <Dendrogram {...options} direction="horizontal" />
      <Dendrogram {...options} direction="radial" />
    </div>
  );
};
```




**Collapsible dendrogram**

Collapse or expand branches to focus on a category.

```playground tsx component
import { Dendrogram, type DendrogramOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: DendrogramOptions = {
    autoFit: 'view',
    data,
    behaviors: (behaviors) => [...behaviors, 'collapse-expand'],
  };

  return <Dendrogram {...options} />;
};
```



## API

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### Dendrogram

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| data | The dataset | [Data](#data) | - |
| labelField | Specifies the node label content <br> - Select a field from the data, and the corresponding field value will be used as the node label <br> - Dynamically generated: this function will be called with node data as a parameter, and its return value will be used as the node label | string \| ((node: NodeData) => string) | Node ID |
| direction | Syntactic sugar for setting the arrangement direction of tree nodes. When `layout.direction` is set, it will take precedence | `vertical` \| `horizontal` \| `radial` | `horizontal` |
| compact | Whether to enable compact mode | boolean | false |
| defaultExpandLevel | The default expansion level; if not specified, all levels will be expanded | number | - |
| layout | Configuration for the dendrogram layout | [Layout](#layout) | - |



### Data

Two data formats are supported:

1. **(👍 Recommended)** Tree data

Type Definition:

```ts
type TreeData = {
  id: string;
  children?: TreeData[];
  [key: string]: unknown;
};
```

Example:

```ts
const data = {
  id: 'root',
  children: [
    {
      id: 'Child 1',
      value: 10,
      children: [
        { id: 'Sub 1-1', value: 5 },
        { id: 'Sub 1-2', value: 5 },
      ],
    },
    {
      id: 'Child 2',
      value: 20,
      children: [
        { id: 'Sub 2-1', value: 10 },
        { id: 'Sub 2-2', value: 10 },
      ],
    },
  ],
};
```

2. Graph data. If the `expand-collapse` behavior is enabled, make sure the `children` field is included in the data.

```js
const graphData = {
  nodes: [
    { id: '1', data: { label: 'Node 1' }, children: ['2', '3'] },
    { id: '2', data: { label: 'Node 2' }, children: ['4'] },
    { id: '3', data: { label: 'Node 3' } },
    { id: '4', data: { label: 'Node 4' } },
  ],
  edges: [
    { source: '1', target: '2' },
    { source: '1', target: '3' },
    { source: '2', target: '4' },
  ],
};
```




### Layout

Dendrogram layout properties are as follows:

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| type | Layout type | string | `dendrogram` |
| direction | Layout direction | `LR` \| `RL` \| `TB` \| `BT` \| `H` \| `V` | `RL` |
| nodeSep | Node separation | number | 40 |
| rankSep | Separation between layers | number | 200 |
| radial | Whether to arrange nodes in a radial layout. If `radial` is true, it is recommended to set `direction` to `LR` or `RL` |  |  |

## More examples

**Horizontal dendrogram**

Show categories left to right with aligned leaves.

```playground
import { Dendrogram, G6 } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((data) => setData(treeToGraphData(data)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```

**Vertical dendrogram**

Show categories top to bottom with aligned leaves.

```playground
import { Dendrogram, G6 } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((data) => setData(treeToGraphData(data)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
    direction: 'vertical',
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```

**Radial dendrogram**

Lay out categories from the center to a ring of leaves.

```playground
import { Dendrogram } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'view',
    data,
    direction: 'radial',
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```

**Horizontal tidy tree**

Arrange nodes left to right to show category depth.

```playground
import { Dendrogram, G6 } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((data) => setData(treeToGraphData(data)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
    compact: true,
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```

**Vertical tidy tree**

Arrange nodes in vertical levels to save horizontal space.

```playground
import { Dendrogram, G6 } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((data) => setData(treeToGraphData(data)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
    direction: 'vertical',
    compact: true,
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```

**Radial tidy tree**

Place each tree depth on a different radius.

```playground
import { Dendrogram, G6 } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoDendrogram = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((data) => setData(treeToGraphData(data)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
    direction: 'radial',
    compact: true,
  };

  return <Dendrogram {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoDendrogram />);
```
