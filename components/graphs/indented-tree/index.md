# IndentedTree 缩进树图

用于表示层次结构数据的图形结构，通过缩进来展示父子关系。

```js
import { IndentedTree } from '@ant-design/charts';
```

## 何时使用

- 文件目录结构：展示文件系统中的目录和文件层级关系。
- 组织结构：展示公司或团队的层级结构和部门关系。
- 导航菜单：展示网站或应用程序中的导航菜单层级。
- 分类层次：展示分类系统中的层级关系，例如产品分类、文章分类等。

## 代码演示

<!-- prettier-ignore -->


**分类缩进树**

用逐级缩进的节点展示分类层级。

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




**缩进树节点样式**

对比线条和方框两种节点样式。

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




**缩进树分支方向**

切换分支方向，调整子节点分布。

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




**自定义缩进树节点**

用自定义组件呈现树节点。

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




**缩进树折叠触发**

比较点击图标、节点或关闭折叠的效果。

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




**缩进树分支配色**

按一级分支区分颜色，追踪子节点归属。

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

通用配置参考：[图通用属性](./overview#图通用属性)

### IndentedTree

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| type | 语法糖，设置展示风格。当设置 `node.component` 时以后者为准 | `'default'` \| `'linear'` \| `'boxed'` | `'default'` |
| direction | 语法糖，设置节点的排布方向。当设置 `layout.direction` 时会以后者为准 | `'left'` \| `'right'` \| `'alternate'` | `'right'` |
| nodeMinWidth | 节点的最小宽度，当文字内容不够时将居中显示 | `number` | `0` |
| nodeMaxWidth | 节点的最大宽度，超出部分将自动换行 | `number` | `300` |
| defaultExpandLevel | 默认展开层级，若不指定，将展开全部 | number | - |
| layout | 缩进树布局配置 | [Layout](#layout) | - |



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

缩进树布局，树节点的层级通过水平方向的缩进量来表示。每个元素会占一行/一列。参数如下：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 布局类型 | string | `indented` |
| direction | 树布局的方向 | `LR` \| `RL` \| `H` | `LR` |
| indent | 列间间距。类型为 Number 时，列间间距是固定值；类型为 Function 时，节点与根结点的间距是函数返回值 | number \| (node: NodeData) => string | 20 |
| getWidth | 每个节点的宽度，direction 为 `H` 时有效 | (node: NodeData) => number | 默认使用节点宽度 |
| getHeight | 每个节点的高度 | (node: NodeData) => number | 默认使用节点高度 |
| getSide | 节点排布在根节点的左侧/右侧。若设置了该值，则所有节点会在根节点同一侧，即 direction = 'H' 不再起效。若该参数为回调函数，则可以指定每一个节点在根节点的左/右侧 | (node: NodeData) => string | - |
| dropCap | 每个节点的第一个自节点是否位于下一行 | boolean | true |

## 更多示例

**右向缩进树**

让所有子节点从根节点向右展开。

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

**左向缩进树**

让所有子节点从根节点向左展开。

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

**双向缩进树**

自动将分支分配到根节点两侧。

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

**线条缩进树**

用线条连接分类，去掉节点边框。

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

**方框缩进树**

用方框标出节点，按深度逐级缩进。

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

**缩进树折叠分支**

点击折叠按钮，收起或展开子分类。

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
