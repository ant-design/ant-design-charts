# NetworkGraph 网络图

展示一系列节点（如实体、对象或概念）以及它们之间的连接或关系。

```js
import { NetworkGraph } from '@ant-design/charts';
```

## 何时使用

当需要展示复杂网络结构中的节点及其相互关系时，直观地揭示连接模式和数据流动。

## 代码演示

<!-- prettier-ignore -->


**关系网络布局**

用节点和连接展示网络中的关系。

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




**网络长标签换行**

限制标签行数，悬停时显示更多文字。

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




**节点大小与重要性**

用圆点大小体现不同节点的重要性。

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

通用配置参考：[图通用属性](./overview#图通用属性)

### NetworkGraph

| 属性   | 说明              | 类型              | 默认值 |
| ------ | ----------------- | ----------------- | ------ |
| data   | 数据              | [Data](#data)     | -      |
| layout | D3 Force 布局配置 | [Layout](#layout) | -      |



### Data

图数据。若开启“展开-收起”交互，需确保数据中包含 `children` 字段。

```js
const graphData = {
  nodes: [
    { id: '1', label: 'Node 1', children: ['2', '3'] },
    { id: '2', label: 'Node 2', children: ['4'] },
    { id: '3', label: 'Node 3' },
    { id: '4', label: 'Node 4' },
  ],
  edges: [
    { source: '1', target: '2' },
    { source: '1', target: '3' },
    { source: '2', target: '4' },
  ],
};
```






### Layout

D3 Force 布局。常用参数如下：

**collide 碰撞力：** 防止节点重叠的力。

| 属性             | 说明           | 类型   | 默认值 |
| ---------------- | -------------- | ------ | ------ |
| collide.radius   | 节点的碰撞半径 | number | -      |
| collide.strength | 碰撞力的强度   | number | -      |

**link 链接力：** 用于模拟节点之间的连接关系，确保连接的节点保持在一定的距离范围内。

| 属性          | 说明                                     | 类型   | 默认值 |
| ------------- | ---------------------------------------- | ------ | ------ |
| link.distance | 两个节点之间的理想距离                   | number | -      |
| link.strength | 链接力的强度，控制节点之间的连接紧密程度 | number | -      |

**manyBody 多体力：** 节点之间的引力或斥力。

| 属性              | 说明                                 | 类型   | 默认值 |
| ----------------- | ------------------------------------ | ------ | ------ |
| manyBody.strength | 节点之间的引力或斥力的强度           | number | -      |
| manyBody.theta    | 用于计算多体力的 Barnes-Hut 近似参数 | number | -      |

完整参数见 [d3-force](https://d3js.org/d3-force)。

## 更多示例

**力导向关系网络**

用力导向布局展示节点之间的连接。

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
