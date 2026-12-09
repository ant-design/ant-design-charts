# Events

Ant Design Charts exposes some events to get the chart life cycle and interaction information. Ant Design Charts exports a `ChartEvent` type, used to define the type of event.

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

## Interaction events

If you want to get the interactive information of the chart, you can do the following:

- Monitor the global `element` event

```js
chart.on(`element:${ChartEvent.EventType}`, (ev) => {
  console.log(ev);
});
```

- Monitor specified `element` event

```js
chart.on(`${markType}:${ChartEvent.EventType}`, (ev) => {
  console.log(ev);
});
chart.on(`interval:${ChartEvent.CLICK}`, (ev) => {
  console.log(ev);
});
```

- Listen to plot area events

```js
chart.on('plot:click', (event) => console.log(event));
```

- Listen to global component events

```js
chart.on('component:click', (event) => console.log(event));
```

- Listen to global label events

```js
chart.on('label:click', (event) => console.log(event));
```

### Click event

| Event name            | Explanation  | Callback parameters |
| --------------------- | ------------ | ------------------- |
| `ChartEvent.`CLICK    | Click        | `Event`             |
| `ChartEvent.`DBLCLICK | Double click | `Event`             |

### Pointer event

| Event name                     | Explanation                                                      | Callback parameters |
| ------------------------------ | ---------------------------------------------------------------- | ------------------- |
| `ChartEvent.`POINTER_TAP       |                                                                  | `Event`             |
| `ChartEvent.`POINTER_DOWN      | When the pointer is pressed                                      | `Event`             |
| `ChartEvent.`POINTER_UP        | When the pointer is released                                     | `Event`             |
| `ChartEvent.`POINTER_OVER      | When the pointer enters the target element                       | `Event`             |
| `ChartEvent.`POINTER_OUT       | When the pointer leaves the target element                       | `Event`             |
| `ChartEvent.`POINTER_MOVE      | When the pointer changes coordinates                             | `Event`             |
| `ChartEvent.`POINTER_ENTER     | When the pointer enters the target element or its child elements | `Event`             |
| `ChartEvent.`POINTER_LEAVE     | When the pointer leaves the target element or its child elements | `Event`             |
| `ChartEvent.`POINTER_UPOUTSIDE |                                                                  | `Event`             |

### Drag event

If you want to listen to drag events, you need to set the draggable and droppable properties.

```js
{
  "style": {
    "droppable": true,
    "draggable": true
  }
}
```

| Event name              | Explanation                                                       | Callback parameters |
| ----------------------- | ----------------------------------------------------------------- | ------------------- |
| `ChartEvent.`DRAG_START | When starting to drag                                             | `Event`             |
| `ChartEvent.`DRAG       | During dragging                                                   | `Event`             |
| `ChartEvent.`DRAG_END   | When dragging is complete                                         | `Event`             |
| `ChartEvent.`DRAG_ENTER | When the element is dragged into the target element               | `Event`             |
| `ChartEvent.`DRAG_LEAVE | When the element is dragged away from the target element          | `Event`             |
| `ChartEvent.`DRAG_OVER  | When the element is dragged and hovered within the target element | `Event`             |
| `ChartEvent.`DROP       | When the element is placed inside the target element              | `Event`             |

## Typical cases

For details, see Interaction - Events [Examples](/en/examples#interaction-event)

## Examples

**Read line data on click**

Click the plot to map its position back to data values.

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

**Read area data on click**

Click the stacked area to read the corresponding x value.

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

**Legend click events**

Click a pie legend item to capture its filter event.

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
