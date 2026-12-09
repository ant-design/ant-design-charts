# FlowDirectionGraph

Used to visually display flow paths and value changes.

```js
import { FlowDirectionGraph } from '@ant-design/charts';
```

## When to Use

Ideal for complex information that requires clear logical relationships or decision support. It visually and clearly shows data flow and relationships, improving understanding and decision-making efficiency.

## Examples

<!-- prettier-ignore -->


**Traffic direction graph**

Read page direction from arrows and traffic from link width.

```playground tsx component
import { FlowDirectionGraph, type FlowDirectionGraphOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/flow-analysis.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: FlowDirectionGraphOptions = {
    autoFit: 'view',
    data,
    labelField: (d) => d.value.title,
    transforms: (transforms) => [
      ...transforms,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => Math.random(),
        minValue: 0,
        maxValue: 1,
        minLineWidth: 1,
        maxLineWidth: 24,
      },
    ],
  };

  return <FlowDirectionGraph {...options} />;
};
```




**Highlight flow neighbors**

Hover over a node to highlight directly connected pages.

```playground tsx component
import { FlowDirectionGraph, type FlowDirectionGraphOptions } from '@ant-design/charts';
import React from 'react';

const blue = 'rgba(99, 149, 250, 1)';
const green = 'rgba(100, 218, 171, 1)';
const gray = 'rgba(89, 89, 89, 1)';

const data = {
  nodes: [
    { id: '-3', data: { type: 'source', title: '来源页面A' } },
    { id: '-2', data: { type: 'source', title: '来源页面B' } },
    { id: '-1', data: { type: 'source', title: '来源页面C' } },
    { id: '0', data: { type: 'activity', title: '活动页面' } },
    { id: '1', data: { type: 'destination', title: '去向页面A' } },
    { id: '2', data: { type: 'destination', title: '去向页面B' } },
    { id: '3', data: { type: 'destination', title: '去向页面C' } },
    { id: '4', data: { type: 'destination', title: '去向页面D' } },
  ],
  edges: [
    { source: '-3', target: '0', data: { type: 'in', value: 40 } },
    { source: '-2', target: '0', data: { type: 'in', value: 35 } },
    { source: '-1', target: '0', data: { type: 'in', value: 25 } },
    { source: '0', target: '1', data: { type: 'out', value: 22 } },
    { source: '0', target: '2', data: { type: 'out', value: 18 } },
    { source: '0', target: '3', data: { type: 'out', value: 32 } },
    { source: '0', target: '4', data: { type: 'out', value: 38 } },
  ],
};

const CustomNode = ({ text, isActive, color }: { text: string; isActive: boolean; color: string }) => {
  const style = {
    height: 'inherit',
    width: 'inherit',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '4px',
    backgroundColor: !isActive ? color.replace('1)', '0.2)') : color,
    color: isActive ? '#fff' : '#000',
  };

  return <div style={style}>{text}</div>;
};

export default () => {
  const options: FlowDirectionGraphOptions = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => {
          const isActive = d.states?.includes('active');
          const color = d.data.type === 'source' ? blue : d.data.type === 'destination' ? green : gray;
          return <CustomNode text={d.data.title} isActive={isActive} color={color} />;
        },
        size: [130, 58],
      },
    },
    edge: {
      style: {
        stroke: (d) => (d.data.type === 'in' ? blue : green),
        strokeOpacity: 0.2,
      },
      state: {
        active: {
          halo: false,
          strokeOpacity: 1,
        },
      },
    },
    transforms: (transforms) => [
      ...transforms,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => d.data.value,
        minValue: 0,
        maxValue: 100,
        minLineWidth: 1,
        maxLineWidth: 32,
      },
    ],
    behaviors: (behaviors) => [
      ...behaviors,
      {
        type: 'hover-activate-neighbors',
        onHover: (e) => {
          e.view.setCursor('pointer');
        },
        onHoverEnd: (e) => {
          e.view.setCursor('default');
        },
      },
    ],
  };

  return <FlowDirectionGraph {...options} />;
};
```




**Highlight a traffic path**

Hover over a page or link to trace its traffic path.

```playground tsx component
import { FlowDirectionGraph, type FlowDirectionGraphOptions } from '@ant-design/charts';
import React from 'react';

const blue = 'rgba(99, 149, 250, 1)';
const green = 'rgba(100, 218, 171, 1)';
const gray = 'rgba(89, 89, 89, 1)';

const data = {
  nodes: [
    { id: '-3', data: { type: 'source', title: '来源页面A' } },
    { id: '-2', data: { type: 'source', title: '来源页面B' } },
    { id: '-1', data: { type: 'source', title: '来源页面C' } },
    { id: '0', data: { type: 'activity', title: '活动页面' } },
    { id: '1', data: { type: 'destination', title: '去向页面A' } },
    { id: '2', data: { type: 'destination', title: '去向页面B' } },
    { id: '3', data: { type: 'destination', title: '去向页面C' } },
    { id: '4', data: { type: 'destination', title: '去向页面D' } },
  ],
  edges: [
    { source: '-3', target: '0', data: { type: 'in', value: 40 } },
    { source: '-2', target: '0', data: { type: 'in', value: 35 } },
    { source: '-1', target: '0', data: { type: 'in', value: 25 } },
    { source: '0', target: '1', data: { type: 'out', value: 22 } },
    { source: '0', target: '2', data: { type: 'out', value: 18 } },
    { source: '0', target: '3', data: { type: 'out', value: 32 } },
    { source: '0', target: '4', data: { type: 'out', value: 38 } },
  ],
};

const CustomNode = ({ text, isActive, color }: { text: string; isActive: boolean; color: string }) => {
  const style = {
    height: 'inherit',
    width: 'inherit',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '4px',
    backgroundColor: !isActive ? color.replace('1)', '0.2)') : color,
    color: isActive ? '#fff' : '#000',
  };

  return <div style={style}>{text}</div>;
};

export default () => {
  const options: FlowDirectionGraphOptions = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => {
          const isActive = d.states?.includes('active');
          const color = d.data.type === 'source' ? blue : d.data.type === 'destination' ? green : gray;
          return <CustomNode text={d.data.title} isActive={isActive} color={color} />;
        },
        size: [130, 58],
      },
    },
    edge: {
      style: {
        stroke: (d) => (d.data.type === 'in' ? blue : green),
        strokeOpacity: 0.2,
      },
      state: {
        active: {
          halo: false,
          strokeOpacity: 1,
        },
      },
    },
    transforms: (transforms) => [
      ...transforms,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => d.data.value,
        minValue: 0,
        maxValue: 100,
        minLineWidth: 1,
        maxLineWidth: 32,
      },
    ],
    behaviors: (behaviors) => [
      ...behaviors,
      {
        type: 'hover-activate-chain',
        onHover: (e) => {
          e.view.setCursor('pointer');
        },
        onHoverEnd: (e) => {
          e.view.setCursor('default');
        },
      },
    ],
  };

  return <FlowDirectionGraph {...options} />;
};
```




**Custom traffic cards**

Show page metrics in nodes and customize the links.

```playground tsx component
import { FlowDirectionGraph, type FlowDirectionGraphOptions } from '@ant-design/charts';
import insertCss from 'insert-css';
import React from 'react';

const data = {
  nodes: [
    {
      id: 'node-0',
      name: '页面-0',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 17500000000,
        formattedValue: 175,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 1000000,
          formattedValue: 100,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-1',
      name: '页面1',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 5500000000,
        formattedValue: 55,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-2',
      name: '页面2',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 100000,
          formattedValue: 10,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-3',
      name: '页面3',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 900000000,
        formattedValue: 9,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 50000,
          formattedValue: 5,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-4',
      name: '页面4',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 5700000000,
        formattedValue: 57,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 60000,
          formattedValue: 6,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-5',
      name: '页面5',
      layerName: '层级1',
      measure: {
        name: 'DAU',
        value: 24000000000,
        formattedValue: 240,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 1600000,
          formattedValue: 160,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#4A90E2',
      },
    },
    {
      id: 'node-6',
      name: '页面6',
      layerName: '层级1',
      measure: {
        name: 'DAU',
        value: 6600000000,
        formattedValue: 66,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 110000,
          formattedValue: 11,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#4A90E2',
      },
    },
    {
      id: 'node-7',
      name: '页面7',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-8',
      name: '页面8',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-9',
      name: '页面9',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 90000000000,
        formattedValue: 90,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-10',
      name: '页面10',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 100000000000,
        formattedValue: 100,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 100000,
          formattedValue: 10,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-11',
      name: '页面11',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 90000,
          formattedValue: 9,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-12',
      name: '页面12',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 600000000,
        formattedValue: 6,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 10000,
          formattedValue: 1,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
  ],
  edges: [
    {
      id: 'edge-0',
      source: 'node-0',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 17500000000,
        formattedValue: 175,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-1',
      source: 'node-1',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 5500000000,
        formattedValue: 55,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-2',
      source: 'node-2',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-3',
      source: 'node-3',
      target: 'node-6',
      measure: {
        name: 'DAU',
        value: 900000000,
        formattedValue: 9,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-4',
      source: 'node-5',
      target: 'node-7',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-5',
      source: 'node-5',
      target: 'node-8',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-6',
      source: 'node-5',
      target: 'node-9',
      measure: {
        name: 'DAU',
        value: 9000000000,
        formattedValue: 90,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-7',
      source: 'node-5',
      target: 'node-10',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-8',
      source: 'node-6',
      target: 'node-11',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-9',
      source: 'node-4',
      target: 'node-6',
      measure: {
        name: 'DAU',
        value: 5700000000,
        formattedValue: 57,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-11',
      source: 'node-6',
      target: 'node-12',
      measure: {
        name: 'DAU',
        value: 600000000,
        formattedValue: 6,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-12',
      source: 'node-6',
      target: 'node-10',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
  ],
};

if (typeof window !== 'undefined') {
  insertCss(`
  .user-flow-node {
    width: calc(100% - 32px);
    height: calc(100% - 32px);
    background-color: #f6f7f9;
    border-radius: 8px;
    padding: 10px 16px 24px;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.12), 0 2px 4px 0 rgba(0, 0, 0, 0.1);
    box-sizing: content-box;
  }

  .user-flow-node-name {
    font-size: 16px;
    font-weight: bold;
    color: #252525;
    margin-bottom: 4px;
  }

  .user-flow-node-metric {
    font-size: 12px;
    color: #666666;
    display: flex;
    justify-content: space-between;
    line-height: 1.5;
  }

  .user-flow-node-metric--value {
    font-weight: bold;
  }
`);
}

const UserFlowNode = ({ data }) => {
  const metrics = [
    { name: 'DAU', value: data.measure.formattedValue + data.measure.formattedUnit },
    { name: 'MAU', value: data.relatedMeasures[0].formattedValue + data.relatedMeasures[0].formattedUnit },
  ];

  return (
    <div className="user-flow-node">
      <div className="user-flow-node-name">{data.name}</div>
      {metrics.map((metric) => (
        <div className="user-flow-node-metric" key={metric.name}>
          <div className="user-flow-node-metric-name">{metric.name}</div>
          <div className="user-flow-node-metric-value">{metric.value}</div>
        </div>
      ))}
    </div>
  );
};

const transformData = (data) => {
  const REF_NODE_IDS = ['node-5', 'node-6'];
  const findNodeById = (id) => data.nodes.find((node) => node.id === id);
  data.edges.forEach((edge) => {
    edge.data ||= {};
    const isSplit = REF_NODE_IDS.includes(edge.source);
    edge.data.type = isSplit ? 'split' : 'proportion';
    edge.data.ratio = edge.measure.value / findNodeById(isSplit ? edge.source : edge.target).measure.value;
  });
  return data;
};

export default () => {
  const options: FlowDirectionGraphOptions = {
    autoFit: 'view',
    padding: 8,
    data: transformData(data),
    node: {
      style: {
        component: (data) => <UserFlowNode data={data} />,
        size: [160, 90],
      },
    },
    edge: {
      style: {
        stroke: (d) =>
          d.data.type === 'split' ? 'l(0) 0:#F04864 0.5:#7EC2F3 1:#1890FF' : 'l(0) 0:#1890FF 0.5:#7EC2F3 1:#F04864',
        labelText: (d) => {
          const { type, ratio } = d.data;
          const text = type === 'split' ? '分流' : '占比';
          return `${text} ${(Number(ratio) * 100).toFixed(2)}%`;
        },
        labelBackground: true,
      },
    },
    transforms: (prev) => [
      ...prev,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => d.data.ratio,
        minValue: 0,
        maxValue: 1,
        minLineWidth: 1,
        maxLineWidth: 32,
      },
    ],
    layout: {
      type: 'dagre',
      nodesep: 40,
      ranksep: 200,
    },
  };

  return <FlowDirectionGraph {...options} />;
};
```



## API

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### FlowDirectionGraph

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| data | The dataset | [Data](#data) | - |
| labelField | Specifies the node label content <br> - Select a field from the data, and the corresponding field value will be used as the node label <br> - Dynamically generated: this function will be called with node data as a parameter, and its return value will be used as the node label | string \| ((node: NodeData) => string) | Node ID |
| layout | Dagre layout configuration | [Layout](#layout) | - |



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

**Dagre Hierarchical Layout**. The configuration options are as follows:

For more details, refer to the [Dagre Wiki](https://github.com/dagrejs/dagre/wiki).

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| `rankdir` | The direction of node arrangement. Options include `TB`, `BT`, `LR`, or `RL`, where T = Top, B = Bottom, L = Left, and R = Right. | string | `TB` |
| `align` | Node alignment mode. Options include `UL`, `UR`, `DL`, or `DR`, where U = Up, D = Down, L = Left, and R = Right. | string | `undefined` |
| `nodesep` | The horizontal spacing between nodes in the layout, in pixels. | number | `50` |
| `edgesep` | The horizontal spacing between edges in the layout, in pixels. | number | `10` |
| `ranksep` | The spacing between levels in the layout, in pixels. | number | `50` |
| `marginx` | The margin on the left and right sides of the graph, in pixels. | number | `0` |
| `marginy` | The margin on the top and bottom sides of the graph, in pixels. | number | `0` |
| `acyclicer` | If set to `greedy`, uses a greedy heuristic algorithm to find the feedback arc set of the graph. The feedback arc set consists of edges that can be removed to make the graph acyclic. | string | `undefined` |
| `ranker` | The algorithm used to assign ranks to nodes in the input graph. Possible values are `network-simplex`, `tight-tree`, or `longest-path`. | string | `network-simplex` |

## More examples

**Page traffic flow**

Use arrows for direction and line width for traffic volume.

```playground
import { FlowDirectionGraph } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoFlowDirectionGraph = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/flow-analysis.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'center',
    data,
    transforms: (prev) => [
      ...prev,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => Math.random(),
        minValue: 0,
        maxValue: 1,
        minLineWidth: 1,
        maxLineWidth: 24,
      },
    ],
    layout: {
      type: 'antv-dagre',
      nodesep: 10,
      ranksep: 60,
    },
  };

  return <FlowDirectionGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowDirectionGraph />);
```

**Custom traffic nodes**

Show metrics inside page nodes and style their links.

```playground
import { FlowDirectionGraph } from '@ant-design/charts';
import insertCss from 'insert-css';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = {
  nodes: [
    {
      id: 'node-0',
      name: '页面-0',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 17500000000,
        formattedValue: 175,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 1000000,
          formattedValue: 100,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-1',
      name: '页面1',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 5500000000,
        formattedValue: 55,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-2',
      name: '页面2',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 100000,
          formattedValue: 10,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-3',
      name: '页面3',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 900000000,
        formattedValue: 9,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 50000,
          formattedValue: 5,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-4',
      name: '页面4',
      layerName: '层级0',
      measure: {
        name: 'DAU',
        value: 5700000000,
        formattedValue: 57,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 60000,
          formattedValue: 6,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#F5A623',
      },
    },
    {
      id: 'node-5',
      name: '页面5',
      layerName: '层级1',
      measure: {
        name: 'DAU',
        value: 24000000000,
        formattedValue: 240,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 1600000,
          formattedValue: 160,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#4A90E2',
      },
    },
    {
      id: 'node-6',
      name: '页面6',
      layerName: '层级1',
      measure: {
        name: 'DAU',
        value: 6600000000,
        formattedValue: 66,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 110000,
          formattedValue: 11,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#4A90E2',
      },
    },
    {
      id: 'node-7',
      name: '页面7',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-8',
      name: '页面8',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-9',
      name: '页面9',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 90000000000,
        formattedValue: 90,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 500000,
          formattedValue: 50,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-10',
      name: '页面10',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 100000000000,
        formattedValue: 100,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 100000,
          formattedValue: 10,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-11',
      name: '页面11',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 90000,
          formattedValue: 9,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
    {
      id: 'node-12',
      name: '页面12',
      layerName: '层级2',
      measure: {
        name: 'DAU',
        value: 600000000,
        formattedValue: 6,
        formattedUnit: '万',
      },
      relatedMeasures: [
        {
          name: 'MAU',
          value: 10000,
          formattedValue: 1,
          formattedUnit: '万',
        },
      ],
      compareMeasures: [],
      style: {
        stroke: '#7ED321',
      },
    },
  ],
  edges: [
    {
      id: 'edge-0',
      source: 'node-0',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 17500000000,
        formattedValue: 175,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-1',
      source: 'node-1',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 5500000000,
        formattedValue: 55,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-2',
      source: 'node-2',
      target: 'node-5',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-3',
      source: 'node-3',
      target: 'node-6',
      measure: {
        name: 'DAU',
        value: 900000000,
        formattedValue: 9,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-4',
      source: 'node-5',
      target: 'node-7',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-5',
      source: 'node-5',
      target: 'node-8',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-6',
      source: 'node-5',
      target: 'node-9',
      measure: {
        name: 'DAU',
        value: 9000000000,
        formattedValue: 90,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-7',
      source: 'node-5',
      target: 'node-10',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-8',
      source: 'node-6',
      target: 'node-11',
      measure: {
        name: 'DAU',
        value: 1000000000,
        formattedValue: 10,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-9',
      source: 'node-4',
      target: 'node-6',
      measure: {
        name: 'DAU',
        value: 5700000000,
        formattedValue: 57,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-11',
      source: 'node-6',
      target: 'node-12',
      measure: {
        name: 'DAU',
        value: 600000000,
        formattedValue: 6,
        formattedUnit: '万',
      },
    },
    {
      id: 'edge-12',
      source: 'node-6',
      target: 'node-10',
      measure: {
        name: 'DAU',
        value: 5000000000,
        formattedValue: 50,
        formattedUnit: '万',
      },
    },
  ],
};

insertCss(`
  .user-flow-node {
    width: calc(100% - 32px);
    height: calc(100% - 32px);
    background-color: #f6f7f9;
    border-radius: 8px;
    padding: 16px;
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.12), 0 2px 4px 0 rgba(0, 0, 0, 0.1);
    box-sizing: content-box;
  }

  .user-flow-node-name {
    font-size: 16px;
    font-weight: bold;
    color: #252525;
    margin-bottom: 8px;
  }

  .user-flow-node-metric {
    font-size: 12px;
    color: #666666;
    display: flex;
    justify-content: space-between;
  }

  .user-flow-node-metric--value {
    font-weight: bold;
  }
`);

const UserFlowNode = ({ data }) => {
  const metrics = [
    { name: 'DAU', value: data.measure.formattedValue + data.measure.formattedUnit },
    { name: 'MAU', value: data.relatedMeasures[0].formattedValue + data.relatedMeasures[0].formattedUnit },
  ];

  return (
    <div className="user-flow-node">
      <div className="user-flow-node-name">{data.name}</div>
      {metrics.map((metric) => (
        <div className="user-flow-node-metric" key={metric.name}>
          <div className="user-flow-node-metric-name">{metric.name}</div>
          <div className="user-flow-node-metric-value">{metric.value}</div>
        </div>
      ))}
    </div>
  );
};

const transformData = (data) => {
  const REF_NODE_IDS = ['node-5', 'node-6'];
  const findNodeById = (id) => data.nodes.find((node) => node.id === id);
  data.edges.forEach((edge) => {
    edge.data ||= {};
    const isSplit = REF_NODE_IDS.includes(edge.source);
    edge.data.type = isSplit ? 'split' : 'proportion';
    edge.data.ratio = edge.measure.value / findNodeById(isSplit ? edge.source : edge.target).measure.value;
  });
  return data;
};

const DemoFlowDirectionGraph = () => {
  const options = {
    autoFit: 'view',
    padding: 120,
    data: transformData(data),
    node: {
      style: {
        component: (data) => <UserFlowNode data={data} />,
        size: [160, 90],
      },
    },
    edge: {
      style: {
        stroke: (d) =>
          d.data.type === 'split' ? 'l(0) 0:#F04864 0.5:#7EC2F3 1:#1890FF' : 'l(0) 0:#1890FF 0.5:#7EC2F3 1:#F04864',
        labelText: (d) => {
          const { type, ratio } = d.data;
          const text = type === 'split' ? '分流' : '占比';
          return `${text} ${(Number(ratio) * 100).toFixed(2)}%`;
        },
        labelBackground: true,
      },
    },
    transforms: (prev) => [
      ...prev,
      {
        type: 'map-edge-line-width',
        key: 'map-edge-line-width',
        value: (d) => d.data.ratio,
        minValue: 0,
        maxValue: 1,
        minLineWidth: 1,
        maxLineWidth: 32,
      },
    ],
    layout: {
      type: 'antv-dagre',
      nodesep: 16,
      ranksep: 100,
    },
  };

  return <FlowDirectionGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowDirectionGraph />);
```
