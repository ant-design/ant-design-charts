# 事件

Ant Design Charts 对外暴露了一些事件，用于获取图表的生命周期，以及交互信息。Ant Design Charts 导出了一个 `ChartEvent` 类型，用于定义事件的类型。

<img alt="click event" src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*z61ZQ5DM5IUAAAAAAAAAAAAADmJ7AQ/original" width="800" />

```js
{
  onReady: ({ chart }) => {
    chart.on('interval:click', (e) => {
      console.log(e.data.data); // 展示点击的数据
    });
    chart.on('element:click', (e) => {
      console.log(e.data.data); // 展示点击的数据
    });
  }
}
```

## 交互事件

如果你想要获取图表的交互信息，可以通过下面的方式：

- 监听全局 `element` 事件

```js
chart.on(`element:${ChartEvent.EventType}`, (ev) => {
  console.log(ev);
});
```

- 监听指定 `element` 事件

```js
chart.on(`${markType}:${ChartEvent.EventType}`, (ev) => {
  console.log(ev);
});
chart.on(`interval:${ChartEvent.CLICK}`, (ev) => {
  console.log(ev);
});
```

- 监听 plot 区域事件

```js
chart.on('plot:click', (event) => console.log(event));
```

- 监听全局 component 事件

```js
chart.on('component:click', (event) => console.log(event));
```

- 监听全局 label 事件

```js
chart.on('label:click', (event) => console.log(event));
```

### 点击事件

| 事件名                | 说明 | 回调参数 |
| --------------------- | ---- | -------- |
| `ChartEvent.`CLICK    | 点击 | `Event`  |
| `ChartEvent.`DBLCLICK | 双击 | `Event`  |

### 指针事件

| 事件名                         | 说明                           | 回调参数 |
| ------------------------------ | ------------------------------ | -------- |
| `ChartEvent.`POINTER_TAP       |                                | `Event`  |
| `ChartEvent.`POINTER_DOWN      | 当指针按下时                   | `Event`  |
| `ChartEvent.`POINTER_UP        | 当指针松开时                   | `Event`  |
| `ChartEvent.`POINTER_OVER      | 当指针进入目标元素时           | `Event`  |
| `ChartEvent.`POINTER_OUT       | 当指针离开目标元素时           | `Event`  |
| `ChartEvent.`POINTER_MOVE      | 当指针改变坐标时               | `Event`  |
| `ChartEvent.`POINTER_ENTER     | 当指针进入目标元素或其子元素时 | `Event`  |
| `ChartEvent.`POINTER_LEAVE     | 当指针离开目标元素或其子元素时 | `Event`  |
| `ChartEvent.`POINTER_UPOUTSIDE |                                | `Event`  |

### 拖拽事件

如果希望监听拖拽事件，需要设置 draggable 和 droppable 属性

```js
{
  "style": {
    "droppable": true,
    "draggable": true
  }
}
```

| 事件名                  | 说明                         | 回调参数 |
| ----------------------- | ---------------------------- | -------- |
| `ChartEvent.`DRAG_START | 开始拖拽时                   | `Event`  |
| `ChartEvent.`DRAG       | 拖拽过程中                   | `Event`  |
| `ChartEvent.`DRAG_END   | 拖拽完成时                   | `Event`  |
| `ChartEvent.`DRAG_ENTER | 元素被拖拽进入目标元素内时   | `Event`  |
| `ChartEvent.`DRAG_LEAVE | 元素被拖拽离开目标元素时     | `Event`  |
| `ChartEvent.`DRAG_OVER  | 元素被拖拽悬停在目标元素内时 | `Event`  |
| `ChartEvent.`DROP       | 元素被放置到目标元素内时     | `Event`  |


## 典型案例

详见交互-事件[示例](/examples#interaction-event)

## 代码演示

**点击折线图取值**

点击绘图区，把点击位置映射到数据值。

```playground
import { Line } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Chart = React.memo(
  ({ onReady }) => {
    const config = {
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
      onReady,
    };
    return <Line {...config} />;
  },
  () => true,
);

const Demo = () => {
  const [data, setData] = React.useState([]);
  return (
    <div style={{ height: '100%' }}>
      {data.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 10,
            background: '#ccc',
            padding: '10px',
            borderRadius: '6px',
          }}
        >
          {data.map((d, i) => (
            <div key={i}>
              {d.series} : {d.value}
            </div>
          ))}
        </div>
      )}
      <Chart
        onReady={({ chart }) => {
          chart.on('plot:click', (e) => {
            const { x, y } = e;
            setData(chart.getDataByXY({ x, y }, { shared: true }));
          });
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<Demo />);
```

**点击面积图取值**

点击堆叠面积图，读取对应横轴值。

```playground
import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Chart = React.memo(
  ({ onReady }) => {
    const config = {
      data: {
        type: 'fetch',
        value: 'https://gw.alipayobjects.com/os/bmw-prod/b21e7336-0b3e-486c-9070-612ede49284e.json',
      },
      xField: 'date',
      yField: 'value',
      colorField: 'country',
      shapeField: 'smooth',
      stack: true,
      onReady,
    };
    return <Area {...config} />;
  },
  () => true,
);

const Demo = () => {
  const [data, setData] = React.useState([]);
  return (
    <div style={{ height: '100%' }}>
      {data.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            zIndex: 10,
            background: '#ccc',
            padding: '10px',
            borderRadius: '6px',
          }}
        >
          {data.map((d, i) => (
            <div key={i}>
              {d.country} : {d.value}
            </div>
          ))}
        </div>
      )}
      <Chart
        onReady={({ chart }) => {
          chart.on('plot:click', (e) => {
            const { x, y } = e;
            setData(chart.getDataByXY({ x, y }, { shared: true }));
          });
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<Demo />);
```

**监听图例点击**

点击饼图图例，监听分类筛选事件。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { item: '事例一', percent: 0.4 },
      { item: '事例二', percent: 0.21 },
      { item: '事例三', percent: 0.17 },
      { item: '事例四', percent: 0.13 },
      { item: '事例五', percent: 0.09 },
    ],
    angleField: 'percent',
    colorField: 'item',
    radius: 0.8,
    label: {
      position: 'outside',
      text: (data) => `${data.item}: ${data.percent * 100}%`,
    },
    tooltip: {
      items: [
        (data) => ({
          name: data.item,
          value: `${data.percent * 100}%`,
        }),
      ],
    },
    onReady: ({ chart }) => {
      chart.on('afterrender', () => {
        const { canvas } = chart.getContext();
        const { document } = canvas;
        // https://github.com/antvis/G2/blob/v5/src/interaction/legendFilter.ts
        const items = document.getElementsByClassName('items-item');
        const datum = items.map((item) => item.__data__);
        items.forEach((item, index) => {
          item.addEventListener('click', (ev) => {
            console.log(datum[index]);
          });
        });
        // 简单点击事件
        // document
        //   .getElementsByClassName('legend-category')[0]
        //   .addEventListener('click', (ev) => {
        //     console.log('click legend');
        //   });
      });
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```
