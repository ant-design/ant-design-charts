# Dendrogram 生态树图

将事物或现象分解成树枝状结构，来系统地展示其构成关系或内在逻辑关系。

```js
import { Dendrogram } from '@ant-design/charts';
```

## 何时使用

适用于展示数据的层级关系、明确问题的重点、寻求达成目标的合理步骤。

## 代码演示

<!-- prettier-ignore -->


**算法分类树**

用谱系树展开算法分类的层级关系。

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




**谱系树布局方向**

比较横向、纵向和放射三种布局。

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




**紧凑谱系树布局**

比较三个方向上的紧凑树布局。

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




**谱系树折叠节点**

收起或展开分支，聚焦特定类别。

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

通用配置参考：[图通用属性](./overview#图通用属性)

### Dendrogram

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| direction | 语法糖，设置树图节点的排布方向。当设置 layout.direction 时会以后者为准 | `vertical` \| `horizontal` \| `radial` | `horizontal` |
| compact | 是否为紧凑模式 | boolean | false |
| defaultExpandLevel | 默认展开层级，若不指定，将展开全部 | number | - |
| layout | 生态树布局配置 | [Layout](#layout) | - |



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

生态树布局，可配置的参数如下：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 布局类型 | string | `dendrogram` |
| direction | 布局方向 | `LR` \| `RL` \| `TB` \| `BT` \| `H` \| `V` | `RL` |
| nodeSep | 节点间距 | number | 40 |
| rankSep | 层与层之间的间距 | number | 200 |
| radial | 是否按照辐射状布局。若 radial 为 true，建议 direction 设置为 `LR` 或 `RL` |  |  |

## 更多示例

**横向谱系树**

从左到右展开分类，让叶节点对齐。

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

**纵向谱系树**

从上到下展开分类，让叶节点对齐。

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

**放射谱系树**

从中心向外展开分类，叶节点沿外圈排列。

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

**横向紧凑树**

从左到右排列节点，突出分类深度。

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

**纵向紧凑树**

按层级纵向排列节点，节省横向空间。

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

**放射紧凑树**

按层级将节点排在不同半径上。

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
