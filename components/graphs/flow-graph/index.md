# FlowGraph 流程图

用于直观地表示过程或系统的步骤和决策点。

```js
import { FlowGraph } from '@ant-design/charts';
```

## 何时使用

展示了从开始到结束的整个流程。每个节点代表一个特定的步骤或决策点，边则表示步骤之间的顺序和关系。

- 适用于需要展示线性流程或步骤的场景
- 规划和跟踪项目进度，明确任务的先后顺序和依赖关系
- 构建决策树，展示不同决策点和路径的场景

## 代码演示

<!-- prettier-ignore -->


**页面流转流程图**

用带箭头的连线展示页面之间的流转。

```playground tsx component
import { FlowGraph, type FlowGraphOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/flow-analysis.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: FlowGraphOptions = {
    autoFit: 'view',
    data,
    labelField: (d) => d.value.title,
  };

  return <FlowGraph {...options} />;
};
```




**流程图高亮链路**

悬停元素，突出它所在的流程链路。

```playground tsx component
import { type FlowDirectionGraphOptions, FlowGraph, RCNode } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

const { TextNode } = RCNode;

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
    node: {
      style: {
        component: (d) => {
          const isActive = d.states?.includes('active');
          return <TextNode color={isActive ? '#5AD8A6' : '#1783FF'} text={d.value.title} type="filled" />;
        },
        size: [120, 38],
      },
    },
    edge: {
      state: {
        active: {
          stroke: '#5AD8A6',
          halo: false,
        },
      },
    },
    behaviors: (prev) => [
      ...prev,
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
    layout: {
      type: 'dagre',
      rankSep: 130,
      nodeSep: 60,
    },
  };

  return <FlowGraph {...options} />;
};
```




**流程图自定义节点**

用自定义节点和连线展示页面流转。

```playground tsx component
import { type FlowDirectionGraphOptions, FlowGraph } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

const CustomNode = ({ text }: { text: string }) => {
  return (
    <div
      style={{
        height: 'inherit',
        width: 'inherit',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxSizing: 'border-box',
        borderRadius: '16px',
        backgroundColor: '#FFF6E3',
        color: '#8B5DFF',
        border: '2px solid #8B5DFF',
        fontFamily: 'Futura',
      }}
    >
      📈 {text}
    </div>
  );
};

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
    node: {
      style: {
        component: (d) => <CustomNode text={d.value.title} />,
        size: [120, 40],
      },
    },
    edge: {
      style: {
        stroke: '#8B5DFF',
      },
    },
    layout: {
      type: 'dagre',
      rankSep: 130,
      nodeSep: 60,
    },
  };

  return <FlowGraph {...options} />;
};
```



## API

通用配置参考：[图通用属性](./overview#图通用属性)

### FlowGraph

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| layout | Dagre 布局配置 | [Layout](#layout) | - |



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

Dagre 层次布局。配置如下：

也可以参考 [Dagre Wiki](https://github.com/dagrejs/dagre/wiki)

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| rankdir | 节点排列方向。可以是 `TB`、`BT`、`LR` 或 `RL`，其中 T = 上，B = 下，L = 左，R = 右 | string | `TB` |
| align | 节点排列对齐方式。可以是 `UL`、`UR`、`DL` 或 `DR`，其中 U = 上，D = 下，L = 左，R = 右 | string | `undefined` |
| nodesep | 布局中节点水平间隔的像素数 | number | `50` |
| edgesep | 布局中边水平间隔的像素数 | number | `10` |
| ranksep | 布局中每个等级之间的像素数 | number | `50` |
| marginx | 图表左右两侧的边距像素数 | number | `0` |
| marginy | 图表上下两侧的边距像素数 | number | `0` |
| acyclicer | 如果设置为 greedy，则使用贪婪启发式算法来找到图的反馈弧集。反馈弧集是可以移除以使图无环的边集 | string | `undefined` |
| ranker | 为输入图中的每个节点分配等级的算法类型。可能的值：`network-simplex`、`tight-tree` 或 `longest-path` | string | `network-simplex` |

## 更多示例

**页面流转流程图**

用节点和有向连线展示页面间的流转。

```playground
import { FlowGraph } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoFlowGraph = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/flow-analysis.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'center',
    data,
  };

  return <FlowGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowGraph />);
```

**悬停高亮流程链路**

悬停节点或连线，突出它所在的链路。

```playground
import { FlowGraph, RCNode } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { TextNode } = RCNode;

const DemoFlowGraph = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/flow-analysis.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'center',
    data,
    node: {
      style: {
        component: (d) => {
          const isActive = d.states?.includes('active');
          return <TextNode text={d.id} isActive={isActive} type="outlined" />;
        },
      },
    },
    behaviors: (prev) => [...prev, 'hover-activate-chain'],
  };

  return <FlowGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowGraph />);
```

**任务调度流程**

展示任务的执行顺序和依赖关系。

```playground
import { FlowGraph } from '@ant-design/charts';
import { Typography } from 'antd';
import insertCss from 'insert-css';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const { Text } = Typography;

insertCss(`
  .end-node {
    width: inherit;
    height: inherit;
    box-sizing: border-box;
    border: 1px solid #f1f5fe;
    border-radius: 4px;
    display: flex;
    font-size: 12px;
  }
  .end-node-name {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .end-node-type {
    width: 40px;
    background: #f1f5fe;
    color: #808692;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .task-node {
    width: inherit;
    height: inherit;
    border-radius: 4px;
    color: #fff;
    align-content: center;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }

  .task-node-title {
    height: 50%;
  }

  .task-node-name {
    font-size: 12px;
    padding-left: 6px;
    color: #fff;
  }

  .task-node-delay {
    font-size: 12px;
    padding-left: 6px;
    color: #252525;
    flex: 1;
    align-content: center;
  }
  `);

const EndNode = (props) => {
  const {
    data: { type, name },
  } = props;
  return (
    <div className="end-node">
      <div className="end-node-type">{type === 'source' ? '来源' : '结束'}</div>
      <div className="end-node-name">{name}</div>
    </div>
  );
};

const TaskNode = (props) => {
  const {
    data: { type, name, delay },
    isActive,
  } = props;

  const colors = ['#1890ff', '#52c41a', '#ff4d4f'];
  const lightColors = ['rgba(24, 144, 255, 0.5)', 'rgba(82, 196, 26, 0.5)', 'rgba(255, 77, 79, 0.5)'];

  const getColor = (colors) => (type === 'store' ? colors[0] : Number(delay) < 10 ? colors[1] : colors[2]);

  return (
    <div className="task-node" style={{ border: `1px solid ${getColor(isActive ? colors : lightColors)}` }}>
      <div className="task-node-title" style={{ backgroundColor: getColor(colors) }}>
        <Text className="task-node-name" ellipsis={{ tooltip: true }}>
          {name}
        </Text>
      </div>

      <div className="task-node-delay">{`delay: ${delay}min`}</div>
    </div>
  );
};

const DemoFlowGraph = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/antd-charts/task-scheduling.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'center',
    data,
    node: {
      style: {
        component: (d) => {
          const isActive = d.states?.includes('active');
          const Component = ['source', 'target'].includes(d.data.type) ? EndNode : TaskNode;
          return <Component data={d.data} isActive={isActive} />;
        },
        size: (d) => (['source', 'target'].includes(d.data.type) ? [120, 40] : [194, 58]),
      },
    },
    edge: {
      style: {
        lineWidth: 1,
      },
      state: {
        active: {
          stroke: '#1890ff',
          halo: false,
        },
      },
    },
    layout: {
      type: 'dagre',
      nodeSize: [194, 58],
      nodesep: 40,
      ranksep: 80,
    },
    behaviors: (prev) => [...prev, 'hover-activate-chain'],
  };

  return <FlowGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowGraph />);
```

**产品上线流程**

展示产品上线的各阶段及依赖关系。

```playground
import { FlowGraph } from '@ant-design/charts';
import insertCss from 'insert-css';
import { isBoolean } from 'lodash';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

insertCss(`
  .step-card-wrapper {
    height: 58px;
    width: 120px;
    background: #ecf2fe;
    border-radius: 4px;
    box-sizing: border-box;
    padding: 6px 12px;
    font-size: 10px;
    font-weight: 500;
    color: #252525;
    display: flex;
    flex-direction: column;
    justify-content: center;

    .elapsed-time {
      margin-top: 8px;

      .elapsed-time-title {
        color: #aaa;
        font-size: 8px;
      }
    }
  }

  .step-group-card-wrapper {
    width: inherit;
    height: inherit;
    border-radius: 4px;
    box-sizing: border-box;
    border: 1px solid #eee;

    .header {
      height: 32px;
      line-height: 32px;
      background-color: #3875f7;
      color: #fff;
      border-radius: 4px 4px 0 0;
      display: flex;
      font-size: 10px;
      padding: 0 12px;
      gap: 2px;

      .header-content {
        flex: 1;
        display: flex;
        justify-content: space-between;

        .elapsed-time {
          display: flex;
          gap: 2px;
          font-size: 9px;

          &-title {
            color: #acc7fb;
          }
        }
      }

      .header-extra {
        cursor: pointer;
        width: fit-content;
        color: #acc7fb;
      }
    }

    .header-collapsed {
      border-radius: 4px;
    }

    .step-card-group {
      display: flex;
      gap: 8px;
      flex-direction: column;
      align-items: center;
      padding: 16px 0;
    }
  }
`);

const StepCard = ({ name, elapsed_time }) => {
  return (
    <div className="step-card-wrapper">
      <div className="name">{name}</div>
      {elapsed_time && (
        <div className="elapsed-time">
          <div className="elapsed-time-title">80分位耗时</div>
          <div className="elapsed-time-value">{elapsed_time}</div>
        </div>
      )}
    </div>
  );
};

const StepGroupCard = (props) => {
  const { name, elapsed_time, children, isCollapsed, toggleCollapse } = props;
  return (
    <div className="step-group-card-wrapper" $isCollapsed={isCollapsed}>
      <div className={`header ${isCollapsed ? 'header-collapsed' : ''}`}>
        <div className="header-content">
          <div className="name">{name}</div>
          {elapsed_time && (
            <div className="elapsed-time">
              <div className="elapsed-time-title">80分位耗时</div>
              <div className="elapsed-time-value">{elapsed_time}</div>
            </div>
          )}
        </div>
        <div className="header-extra" onClick={toggleCollapse}>
          {isCollapsed ? '展开' : '收起'}
        </div>
      </div>
      {!isCollapsed && (
        <div className="step-card-group">
          {children?.map((child, index) => (
            <StepCard key={index} {...child} />
          ))}
        </div>
      )}
    </div>
  );
};

function isGroupCollapsed(data) {
  return isBoolean(data.style?.collapsed) ? data.style?.collapsed : data.data.status === 'finished';
}

function isSingleStep(data) {
  return !data.data.children;
}

const DemoFlowGraph = () => {
  const [data, setData] = useState(undefined);

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/antd-charts/product-activation.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: function (data) {
          if (isSingleStep(data)) return <StepCard {...data.data} />;
          const toggleCollapse = async () => {
            const graph = this;
            graph.updateNodeData([{ id: data.id, style: { collapsed: !isGroupCollapsed(data) } }]);
            await graph.render();
          };
          return <StepGroupCard {...data.data} isCollapsed={isGroupCollapsed(data)} toggleCollapse={toggleCollapse} />;
        },
        size: (data) => {
          if (isSingleStep(data)) return [120, 58];
          const GAP = 8;
          const height = isGroupCollapsed(data) ? 32 : 56 + (58 + GAP) * (data.data?.children?.length || 0);
          return [200, height];
        },
      },
    },
    edge: {
      style: {
        lineWidth: 1,
        labelBackground: true,
        labelBackgroundOpacity: 1,
        labelFill: '#aaa',
        labelFontSize: 8,
        labelFontWeight: 500,
        labelText: (data) => (data.data?.elapsed_time ? `80分位耗时\n${data.data.elapsed_time}` : ''),
      },
    },
    layout: {
      type: 'dagre',
      nodeSize: (data) => (isSingleStep(data) ? 160 : 400),
      animation: false,
    },
  };

  return <FlowGraph {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoFlowGraph />);
```
