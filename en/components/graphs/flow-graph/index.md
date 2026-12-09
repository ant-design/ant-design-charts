# FlowGraph

Used to visually represent the steps and decision points of a process or system.

```js
import { FlowGraph } from '@ant-design/charts';
```

## When to Use

A flowchart shows the entire process from start to finish. Each node represents a specific step or decision point, and the edges indicate the sequence and relationships between steps.

- Suitable for scenarios that require displaying linear processes or steps.
- Useful for planning and tracking project progress, clarifying task order and dependencies.
- Ideal for building decision trees, showing different decision points and paths.

## Examples

<!-- prettier-ignore -->


**Page transition graph**

Follow arrows to see transitions between pages.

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




**Highlight a process path**

Hover over an element to highlight its process path.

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




**Custom flow nodes**

Show page transitions with custom nodes and links.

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

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### FlowGraph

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

**Page transition graph**

Use nodes and arrows to show transitions between pages.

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

**Highlight a flow path**

Hover over a node or link to highlight its path.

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

**Task scheduling flow**

Show task order and dependencies.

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

**Product launch flow**

Show the stages and dependencies of a product launch.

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
