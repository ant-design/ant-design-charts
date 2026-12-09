# 交互

Ant Design Charts 中**交互（Interaction）** 提供了按需探索数据的能力。

```js
{
  "interaction": {
    "tooltip": {},
    "brushHighlight": {}
  }
}
```

## 交互状态

在 Ant Design Charts 中可以通过 `mark.state` 去设置标记的交互状态，比如如下设置 select 和 unselect 的状态，当使用 elementSelect 的时候会消费这两个状态。



**柱子选中样式**

点击柱子，对比选中和未选中样式。

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demo = () => {

  const config ={
    "interaction": {
      "elementSelect": true
    },
    "state": {
      "selected": { "fill": "#f4bb51" }, // 设置选中状态
      "unselected": { "opacity": 0.6 }, // 设置非选中状态
    },
    "axis": {
      "y": {
        "labelFormatter": ".0%"
      }
    },
    "yField": "frequency",
    "xField": "letter",
    "transform": [
      {
        "type": "sortX",
        "by": "y",
        "reverse": true
      }
    ],
    "data": {
      "type": "fetch",
      "value": "https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv"
    }
  };

  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```



除了 selected 和 unselected 之外，还有如下的内置状态类型：

- active
- inactive

## 交互事件

### 监听交互事件

所以的交互事件都可以监听，语法如下:

```js
chart.on('interaction name（eg: brushFilter）', (e) => {});
```

以鼠标刷选 [brushFilter](/options/plots/core/interaction/brush-filter) 为例，当用户进行鼠标刷选时，将对应的刷选阈值压入 brushHistory，当点击 reset 按钮时，依次弹出并通过 `chart.emit()` 主动触发 brushFilter 进行刷选覆盖即可：



**记录框选历史**

保存每次框选范围，点击重置返回上一步。

```playground
import { Scatter, G2 } from "@ant-design/charts";
import React from "react";
import { createRoot } from "react-dom";

const { ChartEvent } = G2;

const Demo = () => {
  const config = {
    interaction: {
      brushFilter: true,
    },
    shapeField: "point",
    colorField: "gender",
    yField: "height",
    xField: "weight",
    data: {
      type: "fetch",
      value:
        "https://gw.alipayobjects.com/os/antvdemo/assets/data/scatter.json",
    },
    onReady: ({ chart }) => {
      const brushHistory = [];
      chart.on("brush:filter", (e) => {
        if (e.target) brushHistory.push(e.data.selection);
      });
      chart.on(ChartEvent.AFTER_RENDER, () => {
        const scale = chart.getScale();
        const { x1, y1 } = scale;
        const domainX = x1.options.domain;
        const domainY = y1.options.domain;
        brushHistory.push([domainX, domainY]);
      });
      const container = chart.getContainer();
      const button = document.createElement("button");
      button.innerText = "reset";
      button.onclick = () => {
        if (brushHistory.length < 2) return;
        brushHistory.pop();
        // 主动触发刷选事件
        chart.emit("brush:filter", {
          data: {
            selection: brushHistory[brushHistory.length - 1],
          },
        });
      };
      container.appendChild(button);
    },
  };

  return <Scatter {...config} />;
};

createRoot(document.getElementById("container")).render(<Demo />);
```



### 触发交互事件

触发和监听一般是同时出现，用于主动触发某个事件，形参中的 data 会作用于对应的交互事件，起到重置、覆盖的效果。例如重置筛选区域，以 [brushFilter](/options/plots/core/interaction/brush-filter) 为例，语法如下。

```js
chart.emit('brush:filter', {
  data: {
    selection: brushHistory[brushHistory.length - 1],
  },
});
```

## 自定义交互

如果内置的交互不能满足你的需求，也可以通过自定义交互的方式去实现一些交互。下面自定义一个高亮交互。



**悬停描边高亮**

悬停柱子显示红色描边，移开后恢复。

```playground
import { Column, G2 } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const { PLOT_CLASS_NAME, ELEMENT_CLASS_NAME, register } = G2;

register('interaction.customElementHighlight', () => {
  return (context, _, emitter) => {
    const { container } = context;
    const plotArea = container.querySelector(`.${PLOT_CLASS_NAME}`);
    const elements = plotArea.querySelectorAll(`.${ELEMENT_CLASS_NAME}`);
    const elementSet = new Set(elements);

    const pointerover = (e) => {
      const { target: element } = e;
      if (!elementSet.has(element)) return;
      element.style.stroke = 'red';
      element.style.lineWidth = 2;
    };

    const pointerout = (e) => {
      const { target: element } = e;
      if (!elementSet.has(element)) return;
      element.style.stroke = null;
    };

    plotArea.addEventListener('pointerover', pointerover);
    plotArea.addEventListener('pointerout', pointerout);
    return () => {
      plotArea.removeEventListener('pointerover', pointerover);
      plotArea.removeEventListener('pointerout', pointerout);
    };
  };
});

const Demo = () => {
  const config = {
    interaction: {
      customElementHighlight: true,
    },
    colorField: 'name',
    yField: '月均降雨量',
    xField: '月份',
    transform: [
      {
        type: 'dodgeX',
      },
    ],
    data: [
      { name: 'London', 月份: 'Jan.', 月均降雨量: 18.9 },
      { name: 'London', 月份: 'Feb.', 月均降雨量: 28.8 },
      { name: 'London', 月份: 'Mar.', 月均降雨量: 39.3 },
      { name: 'London', 月份: 'Apr.', 月均降雨量: 81.4 },
      { name: 'London', 月份: 'May', 月均降雨量: 47 },
      { name: 'London', 月份: 'Jun.', 月均降雨量: 20.3 },
      { name: 'London', 月份: 'Jul.', 月均降雨量: 24 },
      { name: 'London', 月份: 'Aug.', 月均降雨量: 35.6 },
      { name: 'Berlin', 月份: 'Jan.', 月均降雨量: 12.4 },
      { name: 'Berlin', 月份: 'Feb.', 月均降雨量: 23.2 },
      { name: 'Berlin', 月份: 'Mar.', 月均降雨量: 34.5 },
      { name: 'Berlin', 月份: 'Apr.', 月均降雨量: 99.7 },
      { name: 'Berlin', 月份: 'May', 月均降雨量: 52.6 },
      { name: 'Berlin', 月份: 'Jun.', 月均降雨量: 35.5 },
      { name: 'Berlin', 月份: 'Jul.', 月均降雨量: 37.4 },
      { name: 'Berlin', 月份: 'Aug.', 月均降雨量: 42.4 },
    ],
  };

  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```

## 更多示例

**悬停高亮柱子**

悬停时突出当前柱子，弱化其他柱子。

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoInteraction = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv',
    },
    xField: 'letter',
    yField: 'frequency',
    axis: { y: { labelFormatter: '.0%' } },
    interaction: { elementHighlight: { background: true } },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**点击选中柱子**

点击柱子切换选中状态。

```playground
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoInteraction = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/column-column.json',
    },
    xField: 'letter',
    yField: 'frequency',
    state: { selected: { fill: '#f4bb51' }, unselected: { opacity: 0.6 } },
    axis: { y: { labelFormatter: '.0%' } },
    interaction: { elementSelect: true, elementHighlightByColor: false },
  };
  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**框选高亮散点**

拖出选框，突出框内的散点。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

function tip({ container, onRemove = () => {}, offsetX = 20, offsetY = 0 }) {
  let div;

  const render = (data, [x, y]) => {
    if (div) remove();
    div = document.createElement('div');
    div.innerHTML = `
    Select a node:
    <ul>${data.map((d) => `<li>x:${d.weight},y:${d.height}</li>`).join('')}</ul>
    `;
    div.style.position = 'absolute';
    div.style.background = '#eee';
    div.style.padding = '0.5em';
    div.style.left = x + offsetX + 'px';
    div.style.top = y + offsetY + 'px';
    div.onclick = () => {
      remove();
      onRemove();
    };
    container.append(div);
  };

  const remove = () => {
    if (div) div.remove();
    div = null;
  };

  return [render, remove];
}

const DemoInteraction = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/scatter.json',
    },
    xField: 'weight',
    yField: 'height',
    colorField: 'gender',
    shapeField: 'point',
    style: {
      fillOpacity: 0.2,
      lineWidth: 1,
      transform: 'scale(1, 1)',
      transformOrigin: 'center center',
    },
    state: {
      inactive: { fill: 'black', fillOpacity: 0.5, transform: 'scale(0.5, 0.5)' },
    },
    interaction: { brushHighlight: true },
  };
  return (
    <Scatter
      {...config}
      onReady={(plot) => {
        const chart = plot.chart;
        const [render, remove] = tip({
          container: document.getElementById('container'),
          onRemove: () => plot.emit('brush:remove', {}),
        });

        chart.on('brush:start', () => {
          chart.emit('tooltip:disable');
          remove();
        });

        chart.on('brush:end', async (e) => {
          const data = await fetch('https://gw.alipayobjects.com/os/antvdemo/assets/data/scatter.json').then((res) =>
            res.json(),
          );

          const { canvas } = chart.getContext();
          const [mask] = canvas.document.getElementsByClassName('mask');
          const bounds = mask.getBounds();
          const x = bounds.max[0];
          const y = bounds.center[1];
          const [X, Y] = e.data.selection;

          const filtered = data.filter(({ weight, height }) => {
            return weight >= X[0] && weight <= X[1] && height >= Y[0] && height <= Y[1];
          });

          render(filtered, [x, y]);
        });

        chart.on('brush:remove', (e) => {
          const { nativeEvent } = e;
          if (nativeEvent) remove();
          chart.emit('tooltip:enable');
        });
      }}
    />
  );
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**框选范围提示**

框选时间段后查看提示，并可清除选区。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

function tip({ container, onRemove = () => {}, offsetX = 20, offsetY = 0 }) {
  let div;

  const render = (data, [x, y]) => {
    if (div) remove();
    div = document.createElement('div');
    div.innerHTML = `
    Select a node:
    <ul>${data.map((d) => `<li>${d.date}</li>`).join('')}</ul>
    `;
    div.style.position = 'absolute';
    div.style.background = '#eee';
    div.style.padding = '0.5em';
    div.style.left = x + offsetX + 'px';
    div.style.top = y + offsetY + 'px';
    div.onclick = () => {
      remove();
      onRemove();
    };
    container.append(div);
  };

  const remove = () => {
    if (div) div.remove();
    div = null;
  };

  return [render, remove];
}

const DemoInteraction = () => {
  const data = [
    { date: '2007-04-23', close: 93.24 },
    { date: '2007-04-24', close: 95.35 },
    { date: '2007-04-25', close: 98.84 },
    { date: '2007-04-26', close: 99.92 },
    { date: '2007-04-29', close: 99.8 },
    { date: '2007-05-01', close: 99.47 },
    { date: '2007-05-02', close: 100.39 },
    { date: '2007-05-03', close: 100.4 },
    { date: '2007-05-04', close: 100.81 },
    { date: '2007-05-07', close: 103.92 },
  ];

  const config = {
    data,
    xField: (d) => new Date(d.date),
    yField: 'close',
    scale: { y: { nice: true } },
    interaction: { brushXHighlight: true },
  };
  return (
    <Line
      {...config}
      onReady={(plot) => {
        const chart = plot.chart;
        const [render, remove] = tip({
          container: document.getElementById('container'),
          onRemove: () => plot.emit('brush:remove', {}),
        });

        chart.on('brush:start', () => {
          chart.emit('tooltip:disable');
          remove();
        });

        chart.on('brush:end', async (e) => {
          const { canvas } = chart.getContext();
          const [mask] = canvas.document.getElementsByClassName('mask');
          const bounds = mask.getBounds();
          const x = bounds.max[0];
          const y = bounds.center[1];
          const [X] = e.data.selection;
          const filtered = data.filter(({ date }) => new Date(date) >= X[0] && new Date(date) <= X[1]);
          render(filtered, [x, y]);
        });

        chart.on('brush:remove', (e) => {
          const { nativeEvent } = e;
          if (nativeEvent) remove();
          chart.emit('tooltip:enable');
        });
      }}
    />
  );
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**移动收益基准**

移动参考线，按所选日期重算相对涨跌。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoInteraction = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/indices.json',
    },
    xField: (d) => new Date(d.Date),
    yField: 'Close',
    colorField: 'Symbol',
    legend: false,
    scale: { y: { type: 'log' } },
    axis: { y: { title: '↑ Change in price (%)', labelAutoRotate: false } },
    labels: [{ text: 'Symbol', selector: 'last', fontSize: 10 }],
    interaction: {
      chartIndex: {
        ruleStroke: '#aaa',
        labelDx: 5,
        labelTextAlign: 'center',
        labelStroke: '#fff',
        labelLineWidth: 5,
        labelFormatter: (d) => `${d.toLocaleDateString()}`,
      },
      tooltip: false,
    },
  };
  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**鱼眼放大散点**

移动指针，放大附近散点而保留整体视图。

```playground
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoInteraction = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/bubble.json',
    },
    xField: 'GDP',
    yField: 'LifeExpectancy',
    sizeField: 'Population',
    colorField: 'continent',
    shapeField: 'point',
    scale: { size: { type: 'log', range: [4, 20] } },
    style: { fillOpacity: 0.3, lineWidth: 1 },
    legend: { size: false },
    interaction: { fisheye: true },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**概览与细节联动**

在下方概览中拖选，更新上方的放大视图。

```playground
import { Area } from '@ant-design/charts';
import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

document.getElementById('container').innerHTML = `
<div id="focus" ></div>
<div id="context"></div>
`;

const commonConfig = {
  autoFit: false,
  data: {
    type: 'fetch',
    value: 'https://gw.alipayobjects.com/os/bmw-prod/551d80c6-a6be-4f3c-a82a-abd739e12977.csv',
  },
  xField: 'date',
  yField: 'close',
  animate: false,
};

function createPathRender(compute) {
  return (group, options, document) => {
    if (!group.handle) {
      const path = document.createElement('path');
      group.handle = path;
      group.appendChild(group.handle);
    }
    const { handle } = group;
    const { width, height, ...rest } = options;
    if (width === undefined || height === undefined) return handle;
    handle.attr({ ...compute(width, height), ...rest });
    return handle;
  };
}

const DemoInteraction = () => {
  const focusRef = useRef();
  const contextRef = useRef();

  useEffect(() => {
    const focusChart = focusRef.current.chart;
    const contextChart = contextRef.current.chart;

    focusChart.on('brush:filter', (e) => {
      const { nativeEvent } = e;
      if (!nativeEvent) return;
      const { selection } = e.data;
      const { x: scaleX } = focusChart.getScale();
      const [[x1, x2]] = selection;
      const domainX = scaleX.getOptions().domain;
      if (x1 === domainX[0] && x2 === domainX[1]) {
        contextChart.emit('brush:remove', {});
      } else {
        contextChart.emit('brush:highlight', { data: { selection } });
      }
    });

    contextChart.on('brush:highlight', (e) => {
      const { nativeEvent, data } = e;
      if (!nativeEvent) return;
      const { selection } = data;
      focusChart.emit('brush:filter', { data: { selection } });
    });

    contextChart.on('brush:remove', (e) => {
      const { nativeEvent } = e;
      if (!nativeEvent) return;
      const { x: scaleX, y: scaleY } = contextChart.getScale();
      const selection = [scaleX.getOptions().domain, scaleY.getOptions().domain];
      focusChart.emit('brush:filter', { data: { selection } });
    });
  }, []);

  const focusConfig = {
    ...commonConfig,
    height: 360,
    paddingLeft: 60,
    interaction: {
      tooltip: false,
      brushXFilter: true,
    },
  };

  const contextConfig = {
    ...commonConfig,
    paddingTop: 0,
    paddingBottom: 0,
    height: 90,
    paddingLeft: 60,
    axis: false,
    interaction: {
      tooltip: false,
      brushXHighlight: {
        series: true,
        maskOpacity: 0.3,
        maskFill: '#777',
        maskHandleWRender: createPathRender((width, height) => ({
          d: 'M-0.5,31.5c-2.5,0,-4.5,2,-4.5,4.5v30c0,2.5,2,4.5,4.5,4.5V31.5z',
          transform: `translate(${width / 2}, ${-height / 2})`,
        })),
        maskHandleERender: createPathRender((width, height) => ({
          d: 'M0.5,31.5c2.5,0,4.5,2,4.5,4.5v30c0,2.5,-2,4.5,-4.5,4.5V31.5z',
          transform: `translate(${width / 2}, ${-height / 2})`,
        })),
        maskHandleEFill: '#D3D8E0',
        maskHandleWFill: '#D3D8E0',
      },
    },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <Area {...focusConfig} getElementById="focus" onReady={(plot) => (focusRef.current = plot)} />
      <Area {...contextConfig} getElementById="context" onReady={(plot) => (contextRef.current = plot)} />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<DemoInteraction />);
```

**框选过滤折线**

沿横轴拖选时间段，双击恢复完整范围。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demo = () => {
  const config = {
    interaction: {
      brushFilter: true,
    },
    colorField: 'series',
    yField: 'value',
    xField: (d) => new Date(d['Date']),
    axis: {
      x: {
        labelAutoRotate: false,
      },
    },
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antfincdn/3PtP0m%26VuK/trend-data.json',
    },
  };

  return <Line {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```

**撤回框选过滤**

可逐步回到先前的框选范围。

```playground
import { G2, Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const { ChartEvent } = G2;

const Demo = () => {
  const chartRef = React.useRef(null);
  const brushHistory = [];
  const config = {
    interaction: {
      brushFilter: true,
    },
    shapeField: 'point',
    colorField: 'gender',
    yField: 'height',
    xField: 'weight',
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/scatter.json',
    },
    onReady: ({ chart }) => {
      chartRef.current = chart;
      chart.on('brush:filter', (e) => {
        if (e.target) brushHistory.push(e.data.selection);
      });
      chart.on(ChartEvent.AFTER_RENDER, () => {
        const scale = chart.getScale();
        const { x1, y1 } = scale;
        const domainX = x1.options.domain;
        const domainY = y1.options.domain;
        brushHistory.push([domainX, domainY]);
      });
    },
  };

  return (
    <div>
      <button
        onClick={() => {
          if (brushHistory.length < 2) return;
          brushHistory.pop();
          // 主动触发刷选事件
          chartRef.current.emit('brush:filter', {
            data: {
              selection: brushHistory[brushHistory.length - 1],
            },
          });
        }}
      >
        rest
      </button>
      <Scatter {...config} />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<Demo />);
```
