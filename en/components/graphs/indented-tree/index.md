# IndentedTree

An indented tree is used to represent hierarchical data, displaying parent-child relationships through indentation.

```js
import { IndentedTree } from '@ant-design/charts';
```

## When to Use

- **File Directory Structure**: Show hierarchy of directories and files in a file system.
- **Organizational Structure**: Display the hierarchy of a company or team, and department relationships.
- **Navigation Menus**: Show hierarchical navigation menus for websites or applications.
- **Category Hierarchy**: Represent hierarchical relationships in classification systems, such as product categories or article categories.

## Examples

<!-- prettier-ignore -->


**Category indented tree**

Show category depth with indented nodes.

```playground tsx component
import { IndentedTree, type IndentedTreeOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    autoFit: 'view',
    data,
  };

  return <IndentedTree {...options} />;
};
```




**Indented tree styles**

Compare linear and boxed nodes.

```playground tsx component
import { IndentedTree, type IndentedTreeOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    autoFit: 'view',
    data,
    animation: false,
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' }}>
      <IndentedTree {...options} type="linear" />
      <IndentedTree {...options} type="boxed" />
    </div>
  );
};
```




**Indented tree directions**

Change the direction to rearrange child nodes.

```playground tsx component
import { IndentedTree, type IndentedTreeOptions } from '@ant-design/charts';
import { Divider, Radio } from 'antd';
import React, { useEffect, useState } from 'react';

export default () => {
  const [direction, setDirection] = useState<IndentedTreeOptions['direction']>('right');
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    direction,
    autoFit: 'view',
    data,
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
      <IndentedTree {...options} />
    </>
  );
};
```




**Custom indented tree nodes**

Render tree nodes with a custom component.

```playground tsx component
import { IndentedTree, type IndentedTreeOptions, measureTextSize } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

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
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    autoFit: 'view',
    padding: 8,
    background: '#F3F3F6',
    data,
    node: {
      style: {
        component: (d) => <CustomNode text={d.id} />,
        size: (data) => measureTextSize(data.id, [24, 16]),
      },
    },
    edge: {
      style: {
        stroke: '#8B5DFF',
      },
    },
    animation: false,
  };
  return <IndentedTree {...options} />;
};
```




**Indented tree collapse controls**

Compare icon clicks, node clicks, and disabled collapsing.

```playground tsx component
import { CollapseExpandIcon, IndentedTree, type IndentedTreeOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

const { PlusMinusIcon } = CollapseExpandIcon;

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    type: 'linear',
    autoFit: 'view',
    data,
    defaultExpandLevel: 2,
    animation: false,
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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
      <IndentedTree {...options} transforms={updateCollapseExpandBehavior({ enable: true })} />
      <IndentedTree {...options} transforms={updateCollapseExpandBehavior({ enable: true, trigger: 'node' })} />
      <IndentedTree
        {...options}
        transforms={updateCollapseExpandBehavior({
          enable: true,
          iconRender: (isCollapsed) => <PlusMinusIcon isCollapsed={isCollapsed} />,
          iconOffsetY: 8,
        })}
      />
    </div>
  );
};
```




**Indented tree branch colors**

Color by top-level branch to show where nodes belong.

```playground tsx component
import { IndentedTree, type IndentedTreeOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: IndentedTreeOptions = {
    type: 'linear',
    autoFit: 'view',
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

  return <IndentedTree {...options} />;
};
```



## API

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### IndentedTree

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| data | The dataset | [Data](#data) | - |
| labelField | Specifies the node label content <br> - Select a field from the data, and the corresponding field value will be used as the node label <br> - Dynamically generated: this function will be called with node data as a parameter, and its return value will be used as the node label | string \| ((node: NodeData) => string) | Node ID |
| type | Syntactic sugar for setting the display style. When `node.component` is set, it takes precedence | `'default'` \| `'linear'` \| `'boxed'` | `'default'` |
| direction | Syntactic sugar for setting the arrangement direction of nodes. When `layout.direction` is set, it takes precedence | `'left'` \| `'right'` \| `'alternate'` | `'right'` |
| nodeMinWidth | Minimum width of a node; if the text content is not enough, it will be centered | `number` | `0` |
| nodeMaxWidth | Maximum width of a node; excess content will automatically wrap to the next line | `number` | `300` |
| defaultExpandLevel | The default expansion level; if not specified, all levels will be expanded | number | - |
| layout | Configuration for the indented tree layout | [Layout](#layout) | - |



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

Indented tree layout, where the hierarchy of tree nodes is represented by horizontal indentation. Each element occupies a single line/column. Parameters are as follows:

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| type | Layout type | string | `indented` |
| direction | Direction of the tree layout | `LR` \| `RL` \| `H` | `LR` |
| indent | Spacing between columns. When the type is Number, the spacing is fixed; when the type is Function, the spacing between the node and the root node is the return value of the function | number \| (node: NodeData) => string | 20 |
| getWidth | Width of each node, effective when `direction` is `H` | (node: NodeData) => number | Default is node width |
| getHeight | Height of each node | (node: NodeData) => number | Default is node height |
| getSide | Specifies whether nodes are arranged on the left/right side of the root node. If set, all nodes will be on the same side of the root node, making `direction = 'H'` ineffective. If this parameter is a callback function, it can specify whether each node is on the left/right side of the root node | (node: NodeData) => string | - |
| dropCap | Whether the first child node of each node is positioned on the next line | boolean | true |

## More examples

**Right-facing indented tree**

Grow all branches to the right of the root.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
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
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```

**Left-facing indented tree**

Grow all branches to the left of the root.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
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
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```

**Two-sided indented tree**

Automatically distribute branches on both sides of the root.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/algorithm-category.json')
      .then((res) => res.json())
      .then((res) => setData(treeToGraphData(res)));
  }, []);

  const options = {
    mode: 'alternate',
    autoFit: 'view',
    data,
  };
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```

**Linear indented tree**

Connect categories with lines and omit node borders.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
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
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```

**Boxed indented tree**

Box each node and indent it by depth.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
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
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```

**Collapsible indented tree**

Use the toggle to hide or show subcategories.

```playground
import { G6, IndentedTree } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { treeToGraphData } = G6;

const DemoIndentedTree = () => {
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
  return <IndentedTree {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoIndentedTree />);
```
