# MindMap

A mind-mapping tool to help users organize and express their thoughts systematically.

```js
import { MindMap } from '@ant-design/charts';
```

## When to Use

When information is complex or requires clear logical relationships, organize it into a series of nodes and branches to simplify understanding.

## Examples

<!-- prettier-ignore -->


**Mind map topics**

Expand subtopics from a central topic.

```playground tsx component
import { MindMap, type MindMapOptions } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Modeling Methods',
  children: [
    { id: 'Classification', children: [{ id: 'Logistic regression' }, { id: 'Linear discriminant analysis' }] },
    { id: 'Consensus', children: [{ id: 'Models diversity' }, { id: 'Methods' }, { id: 'Common' }] },
    { id: 'Regression', children: [{ id: 'Multiple linear regression' }, { id: 'Partial least squares' }] },
  ],
};

export default () => {
  const options: MindMapOptions = {
    autoFit: 'view',
    data,
    edge: {
      style: {
        endArrow: true,
      },
    },
    animation: false,
  };
  return <MindMap {...options} />;
};
```




**Mind map styles**

Compare linear and boxed topic styles.

```playground tsx component
import { MindMap, type MindMapOptions } from '@ant-design/charts';
import { Divider } from 'antd';
import React from 'react';

const data = {
  id: 'Modeling Methods',
  children: [
    {
      id: 'Classification',
      children: [
        { id: 'Logistic Regression' },
        { id: 'Linear Discriminant Analysis', children: [{ id: "Fisher's Linear Discriminant" }] },
        {
          id: 'Decision Trees',
          children: [{ id: 'CART (Classification and Regression Trees)' }, { id: 'C4.5 Algorithm' }],
        },
      ],
    },
    {
      id: 'Regression',
      children: [{ id: 'Linear Regression' }, { id: 'Polynomial Regression' }],
    },
    {
      id: 'Clustering',
      children: [
        { id: 'K-Means Clustering' },
        {
          id: 'Hierarchical Clustering',
          children: [{ id: 'Agglomerative Clustering' }, { id: 'Divisive Clustering' }],
        },
      ],
    },
    {
      id: 'Dimensionality Reduction',
      children: [
        { id: 'Principal Component Analysis (PCA)' },
        {
          id: 'Feature Selection Techniques',
          children: [{ id: 'Recursive Feature Elimination' }, { id: 'L1 Regularization' }],
        },
      ],
    },
    {
      id: 'Ensemble Methods',
      children: [
        { id: 'Bagging', children: [{ id: 'Bootstrap Aggregating' }] },
        { id: 'Stacking' },
        { id: 'Random Forest' },
        { id: 'Voting Classifier' },
      ],
    },
  ],
};

export default () => {
  const options: MindMapOptions = {
    autoFit: 'view',
    data,
    animation: false,
  };

  return (
    <>
      <Divider orientation="left" plain>
        Linear Style
      </Divider>
      <MindMap {...options} type="linear" />
      <Divider orientation="left" plain>
        Boxed Style
      </Divider>
      <MindMap {...options} type="boxed" />
    </>
  );
};
```




**Mind map directions**

Switch which way topic branches grow.

```playground tsx component
import { MindMap, type MindMapOptions } from '@ant-design/charts';
import { Divider, Radio } from 'antd';
import React, { useEffect, useState } from 'react';

export default () => {
  const [direction, setDirection] = useState<MindMapOptions['direction']>('right');
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: MindMapOptions = {
    data,
    autoFit: 'view',
    padding: 8,
    type: 'linear',
    direction,
    animation: false,
  };

  return (
    <>
      <Radio.Group value={direction} onChange={(e) => setDirection(e.target.value)}>
        <Radio.Button value="right">Right</Radio.Button>
        <Radio.Button value="left">Left</Radio.Button>
        <Radio.Button value="alternate">Alternate</Radio.Button>
      </Radio.Group>
      <Divider orientation="left" plain>
        Preview
      </Divider>
      <MindMap {...options} />
    </>
  );
};
```




**Custom mind map nodes**

Customize the appearance of topic nodes and links.

```playground tsx component
import { MindMap, type MindMapOptions, measureTextSize } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Modeling Methods',
  children: [
    { id: 'Classification', children: [{ id: 'Logistic regression' }, { id: 'Linear discriminant analysis' }] },
    { id: 'Consensus', children: [{ id: 'Models diversity' }, { id: 'Methods' }, { id: 'Common' }] },
    { id: 'Regression', children: [{ id: 'Multiple linear regression' }, { id: 'Partial least squares' }] },
  ],
};

const CustomNode = ({ text }: { text: string }) => {
  const prefix = text === 'Modeling Methods' ? '🔍 ' : '';
  return (
    <div
      style={{
        height: 'inherit',
        width: 'inherit',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '16px',
        backgroundColor: '#FFF6E3',
        color: '#8B5DFF',
        boxShadow: '0 0 0 2px #8B5DFF',
        fontFamily: 'Futura',
      }}
    >
      {prefix}
      {text}
    </div>
  );
};

export default () => {
  const options: MindMapOptions = {
    autoFit: 'view',
    padding: 8,
    background: '#F3F3F6',
    data,
    node: {
      style: {
        component: (d) => <CustomNode text={d.id} />,
        size: (d) => measureTextSize(d.id, [24, 16]),
      },
    },
    edge: {
      style: {
        stroke: '#8B5DFF',
        endArrow: true,
      },
    },
    animation: false,
  };

  return <MindMap {...options} />;
};
```




**Mind map collapse controls**

Compare ways to expand and collapse subtopics.

```playground tsx component
import { CollapseExpandIcon, MindMap, type MindMapOptions } from '@ant-design/charts';
import { Divider } from 'antd';
import React, { useEffect, useState } from 'react';

const { PlusMinusIcon } = CollapseExpandIcon;

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: MindMapOptions = {
    type: 'linear',
    autoFit: 'view',
    data,
    defaultExpandLevel: 2
  };

  const updateCollapseExpandBehavior = (options) => {
    return (transforms) => [
      ...transforms.filter((transform) => (transform as any).key !== 'collapse-expand-react-node'),
      {
        ...(transforms.find((transform) => (transform as any).key === 'collapse-expand-react-node') || ({} as any)),
        ...options,
      },
    ];
  };

  return (
    <>
      <Divider orientation="left" plain>
        Click Icon to Expand/Collapse
      </Divider>
      <MindMap {...options} transforms={updateCollapseExpandBehavior({ enable: true })} />
      <Divider orientation="left" plain>
        Click Node to Expand/Collapse
      </Divider>
      <MindMap {...options} transforms={updateCollapseExpandBehavior({ enable: true, trigger: 'node' })} />
      <Divider orientation="left" plain>
        Custom Icon
      </Divider>
      <MindMap
        {...options}
        transforms={updateCollapseExpandBehavior({
          enable: true,
          iconRender: (isCollapsed) => <PlusMinusIcon isCollapsed={isCollapsed} />,
          iconOffsetX: 8,
        })}
      />
    </>
  );
};
```




**Mind map branch colors**

Use different colors to identify topic branches.

```playground tsx component
import { MindMap, type MindMapOptions } from '@ant-design/charts';
import React from 'react';

const data = {
  id: 'Modeling Methods',
  children: [
    { id: 'Classification', children: [{ id: 'Logistic regression' }, { id: 'Linear discriminant analysis' }] },
    { id: 'Consensus', children: [{ id: 'Models diversity' }, { id: 'Methods' }, { id: 'Common' }] },
    { id: 'Regression', children: [{ id: 'Multiple linear regression' }, { id: 'Partial least squares' }] },
  ],
};

export default () => {
  const options: MindMapOptions = {
    type: 'linear',
    autoFit: 'view',
    padding: 8,
    data,
    transforms: (transforms) => [
      ...transforms.filter((transform) => (transform as any).key !== 'assign-color-by-branch'),
      {
        ...(transforms.find((transform) => (transform as any).key === 'assign-color-by-branch') || ({} as any)),
        colors: ['rgb(78, 121, 167)', 'rgb(242, 142, 44)', 'rgb(225, 87, 89)'],
      },
    ],
    animation: false,
  };

  return <MindMap {...options} />;
};
```



## API

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### MindMap

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| data | The dataset | [Data](#data) | - |
| layout | Configuration for setting the layout | [Layout](#layout) | - |
| type | Syntactic sugar for setting the display style. When `node.component` is set, it takes precedence | `'default'` \| `'linear'` \| `'boxed'` | `'default'` |
| direction | Syntactic sugar for setting the arrangement direction of nodes. When `layout.direction` is set, it takes precedence | `'left'` \| `'right'` \| `'alternate'` | `'alternate'` |
| nodeMinWidth | Minimum width of a node; if the text content is insufficient, it will be centered | `number` | `0` (`default` type) <br> `120` (`boxed` type) |
| nodeMaxWidth | Maximum width of a node; excess content will automatically wrap to the next line | `number` | `300` |
| defaultExpandLevel | The default expansion level; if not specified, all levels will be expanded | number | - |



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

Mind map layout, where nodes at the same depth are placed on the same level. Parameters are as follows:

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| type | Layout type | string | `mindmap` |
| labelField | Specifies the node label content <br> - Select a field from the data, and the corresponding field value will be used as the node label <br> - Dynamically generated: this function will be called with node data as a parameter, and its return value will be used as the node label | string \| ((node: NodeData) => string) | Node ID |
| direction | Direction of the tree layout | `H` \| `V` | `H` |
| getWidth | Width of each node | (node: NodeData) => number | Default is node height |
| getHeight | Height of each node | (node: NodeData) => number | Default is node width |
| getHGap | Horizontal gap between each node | (node: NodeData) => number | - |
| getVGap | Vertical gap between each node | (node: NodeData) => number | - |
| getSide | Specifies whether nodes are arranged on the left/right side of the root node. If set, all nodes will be on the same side of the root node, making `direction = 'H'` ineffective. If this parameter is a callback function, it can specify whether each node is on the left/right side of the root node. | (node: NodeData) => string | - |

## More examples

**Two-sided mind map**

Automatically place topic branches on both sides.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Right-facing mind map**

Place all topic branches to the right of the root.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    mode: 'right',
    autoFit: 'view',
    data,
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Left-facing mind map**

Place all topic branches to the left of the root.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    mode: 'left',
    autoFit: 'view',
    data,
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Linear mind map**

Connect topics and subtopics with simple lines.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    type: 'linear',
    autoFit: 'view',
    data,
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Boxed mind map**

Box each topic so it stands out from its branch.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    type: 'boxed',
    autoFit: 'view',
    data,
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Custom mind map nodes**

Replace the default node with a custom topic design.

```playground
import { G6, MindMap, RCNode, getNodeSide, measureTextSize } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData, idOf } = G6;
const { TextNode } = RCNode;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (data) => {
          return <TextNode type="outlined" text={data.id} style={{ border: '2px dashed #1783ff' }} />;
        },
        size: (data) => measureTextSize(idOf(data), [24, 16]),
        dx: function (data) {
          const side = getNodeSide(this, data);
          const size = measureTextSize(idOf(data), [24, 16]);
          return side === 'left' ? -size[0] : side === 'center' ? -size[0] / 2 : 0;
        },
      },
    },
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```

**Collapsible mind map**

Collapse or expand subtopics to focus on a branch.

```playground
import { G6, MindMap } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoMindMap = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    type: 'boxed',
    autoFit: 'view',
    data,
    transforms: (prev) => [
      ...prev.filter((transform) => transform.type !== 'collapse-expand-react-node'),
      {
        ...prev.find((transform) => transform.type === 'collapse-expand-react-node'),
        enable: true,
      },
    ],
  };
  return <MindMap {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoMindMap />);
```
