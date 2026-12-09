# NetworkGraph

Displays a series of nodes (such as entities, objects, or concepts) and their connections or relationships.

```js
import { NetworkGraph } from '@ant-design/charts';
```

## When to Use

Use when you need to visualize nodes and their relationships in a complex network structure, revealing connection patterns and data flow intuitively.

## Examples

<!-- prettier-ignore -->


**Network graph layout**

Show relationships between nodes in a network.

```playground tsx component
import { NetworkGraph, type NetworkGraphOptions } from '@ant-design/charts';
import React, { useEffect } from 'react';

export default () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/graph.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: NetworkGraphOptions = {
    containerStyle: { height: '400px' },
    autoFit: 'view',
    data,
    node: {
      palette: {
        field: 'group',
        color: ['#D580FF', '#4292C6'],
      },
    },
    animation: false,
  };
  return <NetworkGraph {...options} />;
};
```




**Wrapped network labels**

Limit label lines and show more text on hover.

```playground tsx component
import { NetworkGraph, type NetworkGraphOptions } from '@ant-design/charts';
import React, { useEffect } from 'react';

export default () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/graph.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: NetworkGraphOptions = {
    containerStyle: { height: '400px' },
    autoFit: 'view',
    data,
    node: {
      style: {
        labelText: d => d.id,
        labelMaxWidth: '300%',
        labelWordWrap: true,
        labelMaxLines: 3
      },
      state: {
        active: {
          labelMaxWidth: '1000%',
        }
      },
      palette: {
        field: 'group',
        color: ['#D580FF', '#4292C6'],
      },
    },
    behaviors: (behaviors) => [...behaviors, 'hover-activate'],
    animation: false,
  };
  return <NetworkGraph {...options} />;
};
```




**Node size by importance**

Size points to reflect each node's importance.

```playground tsx component
import { NetworkGraph, type NetworkGraphOptions } from '@ant-design/charts';
import React, { useEffect } from 'react';

export default () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/graph.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: NetworkGraphOptions = {
    containerStyle: { height: '400px' },
    autoFit: 'view',
    data,
    node: {
      palette: {
        field: 'group',
        color: ['#D580FF', '#4292C6'],
      },
    },
    transforms: (transforms) => [...transforms, {
      key: 'map-node-size',
      type: 'map-node-size',
      maxSize: 80,
      minSize: 16,
      scale: 'linear',
    }],
    animation: false,
  };
  return <NetworkGraph {...options} />;
};
```



## API

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### NetworkGraph

| 属性   | 说明                          | 类型              | 默认值 |
| ------ | ----------------------------- | ----------------- | ------ |
| data   | The dataset                   | [Data](#data)     | -      |
| layout | D3 Force layout configuration | [Layout](#layout) | -      |



### Data

Graph data. If the `expand-collapse` behavior is enabled, make sure the `children` field is included in the data.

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

D3 Force layout. Common parameters are as follows:

**collide:** Force to prevent node overlap.

| Property         | Description                 | Type   | Default Value |
| ---------------- | --------------------------- | ------ | ------------- |
| collide.radius   | Collision radius of nodes   | number | -             |
| collide.strength | strength of collision force | number | -             |

**link:** Used to simulate the connection relationship between nodes, ensuring that the connected nodes remain within a certain distance range.

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| link.distance | The ideal distance between two nodes | number | - |
| link.strength | The strength of the link, controlling the tightness of the connection between nodes | number | - |

**manyBody:** The gravitational or repulsive force between nodes.

| Property          | Description                                                          | Type   | Default Value |
| ----------------- | -------------------------------------------------------------------- | ------ | ------------- |
| manyBody.strength | The strength of the gravitational or repulsive force between nodes   | number | -             |
| manyBody.theta    | Barnes-Hut approximation parameter for calculating multi-body forces | number | -             |

For complete parameters, refer to [d3-force](https://d3js.org/d3-force)

## More examples

**Force-directed network**

Use a force layout to show connections between nodes.

```playground
import { NetworkGraph } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const DemoNetworkGraph = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/graph.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'view',
    data,
    node: {
      palette: {
        field: 'group',
        color: ['#D580FF', '#4292C6'],
      },
    },
    animation: false,
  };
  return <NetworkGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoNetworkGraph />);
```
