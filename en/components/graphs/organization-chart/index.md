# OrganizationChart

Visually displays the hierarchical structure and departmental relationships within an organization.

```js
import { OrganizationChart } from '@ant-design/charts';
```

## When to Use

- To show the hierarchical structure of a company or team, clarifying the relationships between positions and departments.
- To display the distribution of employees by position and department.
- For project management, clarifying team members and their responsibilities.
- For dependency analysis in scenarios like equity penetration and upstream/downstream company relationships.

## Examples

<!-- prettier-ignore -->


**Organizational hierarchy**

Show reporting levels with member names and links.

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




**Org chart direction toggle**

Switch between horizontal and vertical layouts.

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




**Custom org chart cards**

Compare custom profile cards and link styles.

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




**Org chart collapse controls**

Expand or collapse teams with custom toggle icons.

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

For general graph properties, refer to: [General Graph Properties](./overview#general-graph-properties)

### OrganizationChart

| Property | Description | Type | Default Value |
| --- | --- | --- | --- |
| data | The dataset | [Data](#data) | - |
| labelField | Specifies the node label content <br> - Select a field from the data, and the corresponding field value will be used as the node label <br> - Dynamically generated: this function will be called with node data as a parameter, and its return value will be used as the node label | string \| ((node: NodeData) => string) | Node ID |
| direction | Syntactic sugar for setting the arrangement direction of tree nodes. When `layout.rankdir` is set, it will take precedence | `vertical` \| `horizontal` | `vertical` |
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

**Reporting structure**

Show reporting lines in a hierarchy.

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

**Profile cards**

Show team member details in node cards.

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

**Horizontal org chart**

Lay out reporting levels from left to right.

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

**Collapse icon with counts**

Use an arrow with a count to toggle a team.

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
