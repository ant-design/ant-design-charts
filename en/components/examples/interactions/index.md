# Advanced interactions

## Examples

**Linked chart tooltips**

Hover over either chart to see the same date in both.

```playground
import { Column, Line } from '@ant-design/charts';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

const CHART_MAP = {};

const DemoLine = () => {
  const [data, setData] = useState([]);
  const dataRef = useRef();
  dataRef.current = data;

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/sp500.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  const config = {
    data,
    xField: 'date',
    yField: 'price',
    height: 200,
  };

  const showTooltip = (data) => {
    const { line, column } = CHART_MAP;
    //  连续图表
    line.emit('tooltip:show', {
      data: { data: { x: data.date } },
    });
    column.emit('tooltip:show', {
      data: { data },
    });
  };

  const hideTooltip = () => {
    const { line, column } = CHART_MAP;
    line.emit('tooltip:hide');
    column.emit('tooltip:hide');
  };

  const setTooltipPosition = (evt, chart) => {
    const { x } = evt;
    const { layout } = chart.getView();
    // 根据位置粗略计算出 tooltip data
    const percent = x / layout.width;
    showTooltip(dataRef.current[Math.floor(percent * dataRef.current.length)]);
  };

  return (
    <div>
      <Line
        {...config}
        onReady={({ chart }) => {
          CHART_MAP['line'] = chart;
          chart.on('plot:pointermove', (evt) => {
            setTooltipPosition(evt, chart);
          });
          chart.on('plot:pointerout', hideTooltip);
        }}
      />
      <Column
        {...config}
        onReady={({ chart }) => {
          CHART_MAP['column'] = chart;
          chart.on('plot:pointermove', (evt) => {
            setTooltipPosition(evt, chart);
          });
          chart.on('plot:pointerout', hideTooltip);
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```

**Tooltip on load**

Show a tooltip for one data point after rendering.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDefaultTooltip = () => {
  const data = [
    { letter: 'A', frequency: 8167 },
    { letter: 'B', frequency: 1492 },
    { letter: 'C', frequency: 2782 },
    { letter: 'D', frequency: 4253 },
    { letter: 'E', frequency: 12702 },
    { letter: 'F', frequency: 2288 },
    { letter: 'G', frequency: 2015 },
    { letter: 'H', frequency: 6094 },
    { letter: 'I', frequency: 6966 },
    { letter: 'J', frequency: 153 },
    { letter: 'K', frequency: 772 },
    { letter: 'L', frequency: 4025 },
    { letter: 'M', frequency: 2406 },
    { letter: 'N', frequency: 6749 },
    { letter: 'O', frequency: 7507 },
    { letter: 'P', frequency: 1929 },
    { letter: 'Q', frequency: 95 },
    { letter: 'R', frequency: 5987 },
    { letter: 'S', frequency: 6327 },
    { letter: 'T', frequency: 9056 },
    { letter: 'U', frequency: 2758 },
    { letter: 'V', frequency: 978 },
    { letter: 'W', frequency: 236 },
    { letter: 'X', frequency: 15 },
    { letter: 'Y', frequency: 1974 },
    { letter: 'Z', frequency: 74 },
  ];
  const config = {
    data,
    xField: 'letter',
    yField: 'frequency',
    onReady: ({ chart }) => {
      try {
        const { height } = chart._container.getBoundingClientRect();
        const tooltipItem = data[Math.floor(Math.random() * data.length)];
        chart.on(
          'afterrender',
          () => {
            chart.emit('tooltip:show', {
              data: {
                data: tooltipItem,
              },
              offsetY: height / 2 - 60,
            });
          },
          true,
        );
      } catch (e) {
        console.error(e);
      }
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDefaultTooltip />);
```

**Segmented line chart**

Give different sections of a line their own styles.

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSegmentedLine = () => {
  const data = [
    {
      year: '1991',
      value: 3,
      type: 'Lon',
    },
    {
      year: '1992',
      value: 4,
      type: 'Lon',
    },
    {
      year: '1993',
      value: 3.5,
      type: 'Lon',
    },
    {
      year: '1994',
      value: 5,
      type: 'Lon',
    },
    {
      year: '1995',
      value: 4.9,
      type: 'Lon',
    },
    {
      year: '1996',
      value: 6,
      type: 'Lon',
    },
    {
      year: '1997',
      value: null,
      type: 'Lon',
    },
    {
      year: '1998',
      value: null,
      type: 'Lon',
    },
    {
      year: '1999',
      value: null,
      type: 'Lon',
    },
    {
      year: '1991',
      value: null,
      type: 'Bor',
    },
    {
      year: '1992',
      value: null,
      type: 'Bor',
    },
    {
      year: '1993',
      value: null,
      type: 'Bor',
    },
    {
      year: '1994',
      value: null,
      type: 'Bor',
    },
    {
      year: '1995',
      value: null,
      type: 'Bor',
    },
    {
      year: '1996',
      value: 6,
      type: 'Bor',
    },
    {
      year: '1997',
      value: 7,
      type: 'Bor',
    },
    {
      year: '1998',
      value: 9,
      type: 'Bor',
    },
    {
      year: '1999',
      value: 13,
      type: 'Bor',
    },
  ];
  const config = {
    data,
    xField: 'year',
    yField: 'value',
    colorField: 'type',
    scale: {
      color: {
        range: ['#2688FF', 'red'],
      },
    },
    style: {
      lineWidth: 2,
      lineDash: (items) => {
        const { type } = items[0];
        return type === 'Bor' ? [2, 4] : [0, 0];
      },
    },
    interaction: {
      tooltip: {
        render: (e, { title, items }) => {
          const list = items.filter((item) => item.value);
          return (
            <div key={title}>
              <h4>{title}</h4>
              {list.map((item) => {
                const { name, value, color } = item;
                return (
                  <div>
                    <div style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
                      <div>
                        <span
                          style={{
                            display: 'inline-block',
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            backgroundColor: color,
                            marginRight: 6,
                          }}
                        ></span>
                        <span>{name}</span>
                      </div>
                      <b>{value}</b>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        },
      },
    },
    legend: false,
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSegmentedLine />);
```

**Memoized pie chart**

Changing the count leaves the pie alone; new data redraws it.

```playground
import { Pie } from '@ant-design/charts';
import { Button } from 'antd';
import { isEqual } from 'lodash';
import React, { memo, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = memo(
  ({ data, onReady }) => {
    var config = {
      data,
      angleField: 'value',
      colorField: 'type',
      label: {
        text: 'value',
        position: 'outside',
      },
      onReady,
    };
    return <Pie {...config} />;
  },
  (pre, next) => {
    return isEqual(pre?.data, next?.data);
  },
);

const DemoMemo = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState([
    {
      type: '分类一',
      value: 27,
    },
    {
      type: '分类二',
      value: 25,
    },
    {
      type: '分类三',
      value: 18,
    },
    {
      type: '分类四',
      value: 15,
    },
    {
      type: '分类五',
      value: 10,
    },
    {
      type: '其他',
      value: 5,
    },
  ]);

  return (
    <div>
      <Button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        不会重新渲染
      </Button>
      <Button
        style={{ margin: '0 10px' }}
        type="primary"
        onClick={() => {
          setData(data.map((d) => ({ ...d, value: Math.floor(Math.random() * 100) })));
        }}
      >
        重新渲染
      </Button>
      <span>{count}</span>
      <DemoPie data={data} onReady={({ chart }) => {}} />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<DemoMemo />);
```

**Preset rainfall filter**

Start with the legend filtered to London rainfall.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoDefaultTooltip = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/iPY8JFnxdb/dodge-padding.json',
    },
    xField: '月份',
    yField: '月均降雨量',
    colorField: 'name',
    group: true,
    style: {
      inset: 5,
    },
    onReady: ({ chart }) => {
      try {
        chart.on('afterrender', () => {
          chart.emit('legend:filter', {
            data: { channel: 'color', values: ['London'] },
          });
        });
      } catch (e) {
        console.error(e);
      }
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoDefaultTooltip />);
```

**Delayed pie data**

Start empty and show category shares when data arrives.

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoChangeData = () => {
  const [data, setData] = React.useState([]);
  React.useEffect(() => {
    setTimeout(() => {
      setData([
        { type: '分类一', value: 27 },
        { type: '分类二', value: 25 },
        { type: '分类三', value: 18 },
        { type: '分类四', value: 15 },
        { type: '分类五', value: 10 },
        { type: '其他', value: 5 },
      ]);
    }, 1000);
  }, []);
  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      style: {
        fontWeight: 'bold',
      },
    },
    legend: {
      color: {
        title: false,
        position: 'right',
        rowPadding: 5,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoChangeData />);
```

**Custom column caps**

Add custom shapes to the tops of columns.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoCustomShape = () => {
  const config = {
    data: [
      { type: '1-3秒', value: 0.36 },
      { type: '4-10秒', value: 0.25 },
      { type: '11-30秒', value: 0.24 },
      { type: '31-60秒', value: 0.19 },
      { type: '1-3分', value: 0.12 },
      { type: '3-10分', value: 0.15 },
      { type: '10-30分', value: 0.16 },
      { type: '30+分', value: 0.1 },
    ],
    xField: 'type',
    yField: 'value',
    annotations: [
      {
        type: 'shape',
        xField: 'type',
        yField: 'value',
        style: {
          render: ({ x, y }, context) => {
            const { document } = context;
            const g = document.createElement('g', {});
            const { width } = document.getElementsByClassName('element')[0].getBBox();
            const rect = document.createElement('rect', {
              style: {
                x: x - width / 2,
                y: y - 20,
                width,
                height: 10,
                fill: '#FF8C16',
                cursor: 'pointer',
              },
            });
            g.appendChild(rect);
            return g;
          },
        },
      },
    ],
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCustomShape />);
```

**Preselected column**

Select the first category when the chart loads.

```playground
import { Bar } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSelected = () => {
  const config = {
    data: [
      { type: '分类一', value: 87 },
      { type: '分类二', value: 65 },
      { type: '分类三', value: 48 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    xField: 'type',
    yField: 'value',
    colorField: 'type',
    state: {
      unselected: { opacity: 0.5 },
      selected: { lineWidth: 3, stroke: 'red' },
    },
    interaction: {
      elementSelect: true,
    },
    onReady: ({ chart, ...rest }) => {
      chart.on(
        'afterrender',
        () => {
          // const { document } = chart.getContext().canvas;
          // const elements = document.getElementsByClassName('element');
          // elements[0]?.emit('click');
          chart.emit('element:select', {
            data: { data: [{ type: '分类一', value: 87 }] },
          });
        },
        true,
      );
    },
  };
  return <Bar {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSelected />);
```

**Sales colors by category**

Assign custom colors to product categories.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoCustomColor = () => {
  const config = {
    data: [
      {
        type: '家具家电',
        sales: 38,
      },
      {
        type: '粮油副食',
        sales: 52,
      },
      {
        type: '生鲜水果',
        sales: 61,
      },
      {
        type: '美容洗护',
        sales: 145,
      },
      {
        type: '母婴用品',
        sales: 48,
      },
      {
        type: '进口食品',
        sales: 38,
      },
      {
        type: '食品饮料',
        sales: 8,
      },
      {
        type: '家庭清洁',
        sales: 28,
      },
    ],
    xField: 'type',
    yField: 'sales',
    colorField: 'type',
    scale: {
      color: {
        range: ['#f4664a', '#faad14', '#a0d911', '#52c41a', '#13c2c2', '#1890ff', '#2f54eb', '#722ed1'],
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCustomColor />);
```

**Single-color sales bars**

Show sales by product category in one color.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoCustomSingleColor = () => {
  const config = {
    data: [
      {
        type: '家具家电',
        sales: 38,
      },
      {
        type: '粮油副食',
        sales: 52,
      },
      {
        type: '生鲜水果',
        sales: 61,
      },
      {
        type: '美容洗护',
        sales: 145,
      },
      {
        type: '母婴用品',
        sales: 48,
      },
      {
        type: '进口食品',
        sales: 38,
      },
      {
        type: '食品饮料',
        sales: 8,
      },
      {
        type: '家庭清洁',
        sales: 28,
      },
    ],
    xField: 'type',
    yField: 'sales',
    style: {
      fill: ({ type }) => {
        if (type === '美容洗护') {
          return '#f4664a';
        }
        return '#1890ff';
      },
    },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoCustomSingleColor />);
```

**Positive and negative areas**

Fill positive and negative values in different colors.

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const ORIGIN_DATA = [
  { x: 1246406400000, y: 0.1 },
  { x: 1246492800000, y: 0.6 },
  { x: 1246579200000, y: 1 },
  { x: 1246665600000, y: 2.8 },
  { x: 1246752000000, y: 3.4 },
  { x: 1246838400000, y: 4.3 },
  { x: 1246924800000, y: 5.3 },
  { x: 1247011200000, y: 4.4 },
  { x: 1247097600000, y: 7.4 },
  { x: 1247184000000, y: 9.7 },
  { x: 1247270400000, y: 10.5 },
  { x: 1247356800000, y: 9.6 },
  { x: 1247443200000, y: 9.7 },
  { x: 1247529600000, y: 5.8 },
  { x: 1247616000000, y: 6.7 },
  { x: 1247702400000, y: 2.3 },
  { x: 1247788800000, y: 0 },
  { x: 1247875200000, y: -1.1 },
  { x: 1247961600000, y: -2.2 },
  { x: 1248048000000, y: -3.4 },
  { x: 1248134400000, y: -5.7 },
  { x: 1248220800000, y: -6.7 },
  { x: 1248307200000, y: -7.6 },
  { x: 1248393600000, y: -8.3 },
  { x: 1248480000000, y: -5.3 },
  { x: 1248566400000, y: -9.8 },
  { x: 1248652800000, y: -6.2 },
  { x: 1248739200000, y: -4.8 },
  { x: 1248825600000, y: -10.4 },
  { x: 1248912000000, y: -11 },
  { x: 1248998400000, y: -13.6 },
];

function splitAtZeroWithCrossings(data) {
  const result = [];

  data.forEach((p) => {
    const isPos = p.y >= 0;
    result.push({ ...p, type: isPos ? 'pos' : 'neg' }, { ...p, y: null, type: isPos ? 'neg' : 'pos' });
  });
  // 中间值填充为 0，避免断裂
  const middle = Math.floor(result.length / 2) + 1;
  if (!result[middle + 1].y) result[middle + 1].y = 0;

  return result;
}

const color = (d) => (d[0].type === 'pos' ? '#22CBCB' : 'red');
const colorCircle = (d) => (d.type === 'pos' ? '#22CBCB' : 'red');

const DemoSegmentedArea = () => {
  const config = {
    data: splitAtZeroWithCrossings(ORIGIN_DATA),
    scale: { x: { range: [0, 1] }, y: { nice: true } },
    xField: (d) => new Date(d.x).toLocaleDateString(),
    yField: 'y',
    seriesField: 'type',
    shapeField: 'smooth',
    color,
    line: {
      style: {
        stroke: color,
      },
    },
    point: {
      shape: 'circle',
      size: 2,
      style: {
        fill: colorCircle,
        stroke: '#fff',
      },
    },
    style: {
      fill: color,
      fillOpacity: 0.6,
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSegmentedArea />);
```

**Columns with an axis break**

Skip part of the value axis to make smaller values visible.

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoBreaks = () => {
  const config = {
    data: [
      { name: 'Mon', value: 1800, type: 'Sports' },
      { name: 'Mon', value: 950, type: 'Strategy' },
      { name: 'Mon', value: 101200, type: 'Shooter' },
      { name: 'Mon', value: 4120500, type: 'Other' },
      { name: 'Tue', value: 2500, type: 'Sports' },
      { name: 'Tue', value: 1400, type: 'Strategy' },
      { name: 'Tue', value: 104800, type: 'Shooter' },
      { name: 'Tue', value: 4107800, type: 'Other' },
      { name: 'Wed', value: 3100, type: 'Sports' },
      { name: 'Wed', value: 2200, type: 'Strategy' },
      { name: 'Wed', value: 102600, type: 'Shooter' },
      { name: 'Wed', value: 4112300, type: 'Other' },
      { name: 'Thu', value: 4200, type: 'Sports' },
      { name: 'Thu', value: 1750, type: 'Strategy' },
      { name: 'Thu', value: 103500, type: 'Shooter' },
      { name: 'Thu', value: 4109500, type: 'Other' },
      { name: 'Fri', value: 3890, type: 'Sports' },
      { name: 'Fri', value: 2800, type: 'Strategy' },
      { name: 'Fri', value: 104200, type: 'Shooter' },
      { name: 'Fri', value: 4115000, type: 'Other' },
      { name: 'Sat', value: 5200, type: 'Sports' },
      { name: 'Sat', value: 3300, type: 'Strategy' },
      { name: 'Sat', value: 102900, type: 'Shooter' },
      { name: 'Sat', value: 4111200, type: 'Other' },
      { name: 'Sun', value: 5600, type: 'Sports' },
      { name: 'Sun', value: 2900, type: 'Strategy' },
      { name: 'Sun', value: 103800, type: 'Shooter' },
      { name: 'Sun', value: 4108800, type: 'Other' },
    ],
    xField: 'name',
    yField: 'value',
    colorField: 'type',
    group: true,
    scale: {
      y: {
        nice: true,
        breaks: [
          { start: 6000, end: 100000, gap: 0.03 },
          {
            start: 105000,
            end: 4100000,
            gap: 0.03,
            vertices: 60,
            verticeOffset: 4,
            compress: 'end',
          },
        ],
      },
    },
    axis: {
      x: { title: false },
      y: {
        title: false,
        labelAutoHide: false,
        transform: [],
        breaks: [
          { start: 6000, end: 100000, gap: '3%' },
          {
            start: 105000,
            end: 4100000,
            gap: '3%',
            vertices: 60,
            verticeOffset: 4,
            compress: 'end',
          },
        ],
      },
    },
    interaction: { tooltip: { shared: true } },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoBreaks />);
```

**Quadrant scatter plot**

Use four shaded quadrants to compare country metrics.

```playground
import { Mix } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoQuadrants = () => {
  const colors = ['red', 'blue', 'yellow', 'green'];

  const config = {
    type: 'view',
    height: 500,
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/top-30-countries-by-quality-of-life.json',
    },
    style: { mainStroke: '#5B8FF9', mainLineWidth: 2 },
    axis: { x: false, y: false },
    xField: 'x',
    yField: 'y',
    children: [
      {
        type: 'range',
        data: [
          { x: [0, 0.5], y: [0, 0.5] },
          { x: [0.5, 1], y: [0, 0.5] },
          { x: [0, 0.5], y: [0.5, 1] },
          { x: [0.5, 1], y: [0.5, 1] },
        ],

        scale: {
          x: { independent: true, domain: [0, 1] },
          y: { independent: true, domain: [0, 1] },
        },
        style: {
          lineWidth: 1,
          fill: (_, index) => colors[index],
          fillOpacity: 0.15,
        },
        animate: false,
        tooltip: false,
      },
      {
        type: 'point',
        shapeField: 'circle',
        scale: { x: { domain: [137.5, 212] }, y: { domain: [0, 80] } },
        label: { text: 'name', fontSize: 10, dy: 6 },
      },
    ],
  };
  return <Mix {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoQuadrants />);
```
