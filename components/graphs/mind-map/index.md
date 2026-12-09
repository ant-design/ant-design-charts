# MindMap 思维导图

辅助用户系统整理与表达思想的思维辅助工具。

```js
import { MindMap } from '@ant-design/charts';
```

## 何时使用

当信息繁杂或需明确逻辑关系时，将其梳理成一系列节点与分支，进而简化理解。

## 代码演示

<!-- prettier-ignore -->


**思维导图主题层级**

从中心主题展开多层子主题。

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




**思维导图节点样式**

比较线条节点与方框节点的效果。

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




**思维导图分支方向**

切换主题分支的展开方向。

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




**思维导图折叠触发**

比较不同的子主题展开和收起方式。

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




**思维导图分支配色**

用不同颜色标出各主题分支。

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




**自定义思维导图节点**

自定义主题节点和连接边的外观。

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



## API

通用配置参考：[图通用属性](./overview#图通用属性)

### MindMap

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| layout | 设置布局配置 | [Layout](#layout) | - |
| type | 语法糖，设置展示风格。当设置 `node.component` 时以后者为准 | `'default'` \| `'linear'` \| `'boxed'` | `'default'` |
| direction | 语法糖，设置节点的排布方向。当设置 `layout.direction` 时会以后者为准 | `'left'` \| `'right'` \| `'alternate'` | `'alternate'` |
| nodeMinWidth | 节点的最小宽度，当文字内容不足时将居中显示 | `number` | `0` (`default` 类型) <br> `120` (`boxed` 类型) |
| nodeMaxWidth | 节点的最大宽度，超出部分将自动换行 | `number` | `300` |
| defaultExpandLevel | 默认展开层级，若不指定，将展开全部 | number | - |



### Data

支持两种数据格式：

1. **（👍 推荐）** 树图数据

类型定义：

```ts
type TreeData = {
  id: string;
  children?: TreeData[];
  [key: string]: unknown;
};
```

例如：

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

2. 图数据。若开启“展开-收起”交互，需确保数据中包含 `children` 字段。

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

脑图布局，深度相同的节点将会被放置在同一层。参数如下：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 布局类型 | string | `mindmap` |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| direction | 树布局的方向 | `H` \| `V` | `H` |
| getWidth | 每个节点的宽度 | (node: NodeData) => number | 默认使用节点高度 |
| getHeight | 每个节点的高度 | (node: NodeData) => number | 默认使用节点宽度 |
| getHGap | 每个节点的水平间隙 | (node: NodeData) => number | - |
| getVGap | 每个节点的垂直间隙 | (node: NodeData) => number | - |
| getSide | 节点排布在根节点的左侧/右侧。若设置了该值，则所有节点会在根节点同一侧，即 direction = 'H' 不再起效。若该参数为回调函数，则可以指定每一个节点在根节点的左/右侧。 | (node: NodeData) => string | - |

## 更多示例

**双向思维导图**

自动将主题分支排在中心两侧。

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

**向右展开导图**

将所有主题分支排在中心的右侧。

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

**向左展开导图**

将所有主题分支排在中心的左侧。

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

**线条思维导图**

用线条串联主题和子主题。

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

**方框思维导图**

为节点加方框，让主题更易辨认。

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

**自定义导图节点**

替换默认节点，定制主题的显示样式。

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

**导图折叠分支**

收起或展开子主题，聚焦部分分支。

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
