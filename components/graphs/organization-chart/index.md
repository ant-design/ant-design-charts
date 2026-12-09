# OrganizationChart 组织结构图

直观展示组织内部的层级结构和部门关系。

```js
import { OrganizationChart } from '@ant-design/charts';
```

## 何时使用

- 想要展示公司或团队的层级结构，明确各个职位和部门的上下级关系。
- 展示员工的职位和部门分布。
- 项目管理时，明确项目团队的成员和职责分工。
- 用于股权穿透、投资上下游公司等依赖分析。

## 代码演示

<!-- prettier-ignore -->


**组织人员层级**

用成员姓名和连接展示汇报层级。

```playground tsx component
import { OrganizationChart, type OrganizationChartOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: OrganizationChartOptions = {
    autoFit: 'view',
    data,
    labelField: 'name',
  };

  return <OrganizationChart {...options} />;
};
```




**组织架构布局切换**

在横向和纵向组织图之间切换。

```playground tsx component
import { OrganizationChart, type OrganizationChartOptions } from '@ant-design/charts';
import { Divider, Radio } from 'antd';
import React, { useEffect, useState } from 'react';

export default () => {
  const [direction, setDirection] = useState<OrganizationChartOptions['direction']>('vertical');
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: OrganizationChartOptions = {
    autoFit: 'view',
    data,
    direction,
    labelField: 'name',
  };

  return (
    <>
      <Radio.Group value={direction} onChange={(e) => setDirection(e.target.value)}>
        <Radio.Button value="vertical">Vertical</Radio.Button>
        <Radio.Button value="horizontal">Horizontal</Radio.Button>
      </Radio.Group>
      <Divider orientation="left" plain>
        Preview
      </Divider>
      <OrganizationChart {...options} />
    </>
  );
};
```




**组织成员卡片**

比较自定义成员卡片和连接线样式。

```playground tsx component
import { OrganizationChart, RCNode, type OrganizationChartOptions } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';

const { OrganizationChartNode } = RCNode;

const CustomNode = ({ text }: { text: string }) => {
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
      💡 {text}
    </div>
  );
};

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: OrganizationChartOptions = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => {
          const { name, position, status } = d.data || {};
          return <OrganizationChartNode name={name} position={position} status={status} />;
        },
        size: [240, 80],
      },
    },
    edge: {
      style: {
        radius: 16,
        lineWidth: 2,
        endArrow: true,
      },
    },
  };

  const options2: OrganizationChartOptions = {
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => <CustomNode text={d.data.name} />,
        size: [120, 40],
      },
    },
    edge: {
      style: {
        stroke: '#8B5DFF',
        radius: 8,
        lineWidth: 2,
        endArrow: true,
      },
    },
  };

  return (
    <>
      <OrganizationChart {...options} />
      <OrganizationChart {...options2} />
    </>
  );
};
```




**组织图分支折叠**

展开或收起团队，并比较折叠图标样式。

```playground tsx component
import type { OrganizationChartOptions } from '@ant-design/charts';
import { CollapseExpandIcon, OrganizationChart } from '@ant-design/charts';
import { Divider } from 'antd';
import React, { useEffect, useState } from 'react';

const { ArrowCountIcon } = CollapseExpandIcon;

export default () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options: OrganizationChartOptions = {
    autoFit: 'view',
    data,
    labelField: 'name',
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
        Click Preset Icon to Expand/Collapse
      </Divider>
      <OrganizationChart
        {...options}
        direction="horizontal"
        transforms={updateCollapseExpandBehavior({ enable: true, iconOffsetX: 12 })}
      />
      <Divider orientation="left" plain>
        Click Custom Icon to Expand/Collapse
      </Divider>
      <OrganizationChart
        {...options}
        direction="vertical"
        transforms={updateCollapseExpandBehavior({
          enable: true,
          iconRender: function (isCollapsed, data) {
            return <ArrowCountIcon style={{ display: 'flex' }} graph={this} data={data} isCollapsed={isCollapsed} />;
          },
        })}
      />
    </>
  );
};
```



## API

通用配置参考：[图通用属性](./overview#图通用属性)

### OrganizationChart

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 数据 | [Data](#data) | - |
| labelField | 指定节点标签内容 <br> - 从数据中选择一个字段，对应字段的值作为节点的标签 <br> - 动态生成，将以节点数据为参数调用该函数，并使用返回值作为节点的标签 | string \| ((node: NodeData) => string) | 节点 ID |
| direction | 语法糖，设置节点的排布方向。当设置 `layout.rankdir` 时会以后者为准 | `'vertical'` \| `'horizontal'` | `'vertical'` |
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

**组织汇报关系**

用树状层级展示组织的汇报关系。

```playground
import { OrganizationChart } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const DemoOrganizationChart = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'view',
    data,
  };
  return <OrganizationChart {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoOrganizationChart />);
```

**组织成员信息卡**

在节点卡片中展示成员信息。

```playground
import { OrganizationChart, RCNode } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { OrganizationChartNode } = RCNode;

const DemoOrganizationChart = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    padding: [40, 0, 0, 120],
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => {
          const { name, position, status } = d.data || {};
          const isActive = d.states?.includes('active');
          return <OrganizationChartNode name={name} position={position} status={status} isActive={isActive} />;
        },
        size: [240, 80],
      },
    },
    edge: {
      style: {
        radius: 16,
        lineWidth: 2,
        endArrow: true,
      },
    },
    layout: {
      type: 'antv-dagre',
    },
    transforms: (prev) => [
      ...prev.filter((transform) => transform.type !== 'collapse-expand-react-node'),
      {
        ...prev.find((transform) => transform.type === 'collapse-expand-react-node'),
        enable: true,
        iconOffsetY: 24,
      },
    ],
  };
  return <OrganizationChart {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoOrganizationChart />);
```

**横向组织架构图**

从左到右展示组织层级。

```playground
import { OrganizationChart, RCNode } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { OrganizationChartNode } = RCNode;

const DemoOrganizationChart = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    direction: 'horizontal',
    padding: [40, 0, 0, 120],
    autoFit: 'view',
    data,
    node: {
      style: {
        component: (d) => {
          const { name, position, status } = d.data || {};
          const isActive = d.states?.includes('active');
          return <OrganizationChartNode name={name} position={position} status={status} isActive={isActive} />;
        },
        size: [240, 80],
      },
    },
    edge: {
      style: {
        radius: 16,
        lineWidth: 2,
        endArrow: true,
      },
    },
    layout: {
      type: 'antv-dagre',
    },
    transforms: (prev) => [
      ...prev.filter((transform) => transform.type !== 'collapse-expand-react-node'),
      {
        ...prev.find((transform) => transform.type === 'collapse-expand-react-node'),
        enable: true,
        iconOffsetX: 12,
      },
    ],
  };
  return <OrganizationChart {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoOrganizationChart />);
```

**带计数的折叠图标**

用带计数的箭头自定义团队折叠按钮。

```playground
import { CollapseExpandIcon, OrganizationChart } from '@ant-design/charts';
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

const { ArrowCountIcon } = CollapseExpandIcon;

const DemoOrganizationChart = () => {
  const [data, setData] = React.useState();

  useEffect(() => {
    fetch('https://assets.antv.antgroup.com/g6/organization-chart.json')
      .then((res) => res.json())
      .then(setData);
  }, []);

  const options = {
    autoFit: 'view',
    data,
    transforms: (prev) => [
      ...prev.filter((transform) => transform.type !== 'collapse-expand-react-node'),
      {
        ...prev.find((transform) => transform.type === 'collapse-expand-react-node'),
        enable: true,
        iconRender: function (isCollapsed, data) {
          return <ArrowCountIcon style={{ display: 'flex' }} graph={this} data={data} isCollapsed={isCollapsed} />;
        },
      },
    ],
  };
  return <OrganizationChart {...options} />;
};

createRoot(document.getElementById('container')).render(<DemoOrganizationChart />);
```
