---
title: Style
order: 12
---

Style in Ant Design Charts is mainly used to control the visual style of mark and view. Supported styles refer to @antv/g supported styles.

Mark can set its own style or the style of the view:

```js
({
  style: {
    // own style
    stroke: 'black',
    strokeWidth: 2,
  },
  viewStyle: {
    // View style
    viewFill: 'red',
    contentFill: 'yellow',
  },
});
```

## Mark Style

In addition to `mark.encode`, the visual properties of the mark can also be set through `mark.style`. There are two main differences between the two:

- The channel set by `mark.encode` will be a bit special, either unique to the mark, such as the src channel of image; or it has some special logic, such as the x channel that affects the generation of the x-direction coordinate axis.
- `mark.encode` is more inclined to set up channels related to data, but `mark.style` prefers to set up channels that have nothing to do with data. Although `mark.style` also supports callbacks to set up data-driven channels.

```js | ob { autoMount: true }
import { Column } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demo = () => {

  const config ={
    "axis": {
      "y": {
        "labelFormatter": ".0%"
      }
    },
    "style": {
      "stroke": (d) => (d.frequency > 0.1 ? 'red' : 'black'),
      "strokeWidth": (d) => (d.frequency > 0.1 ? 2 : 1),
      "fill": "steelblue"
    },
    "yField": "frequency",
    "xField": "letter",
    "data": {
      "type": "fetch",
      "value": "https://gw.alipayobjects.com/os/bmw-prod/fb9db6b7-23a5-4c23-bbef-c54a55fee580.csv"
    }
  };

  return <Column {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```

## Drawing Properties

Mark styles and component styles such as `label.style` use the graphics engine's drawing properties. Common options include `fill` and `fillOpacity` for interiors; `stroke`, `strokeOpacity`, `lineWidth`, and `lineDash` for outlines; and `opacity` for the whole shape. For examples of passing these properties to a mark, see [Mark Style](#mark-style).

## View Style

The styles of each area can be set in the form of `${name}${Style}`, among them, Style is all styles supported by the rectangle of G, such as `fill`，`stroke`,etc. Please note that the first letter should be capitalized to form camel case.

- **view${Style}**- Set the style of the view area
- **plot${Style}**- Set the style of the drawing area
- **main${Style}**- Set the style of the main area
- **content${Style}**- Set styles of the content areas

For example, color each area in the picture below:

```js | ob { autoMount: true }
import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demo = () => {

  const config ={
      height: 280,
      inset: 10,
      marginTop: 30,
      marginLeft: 40,
      marginBottom: 10,
      marginRight: 20,
      style: {
        // Set the view style
        viewFill: '#4e79a7',
        plotFill: '#f28e2c',
        mainFill: '#e15759',
        contentFill: '#76b7b2',
      },
      children: [
        {
          type: 'point',
          data: {
            type: 'fetch',
            value: 'https://assets.antv.antgroup.com/g2/commits.json',
          },
          encode: {
            x: (d) => new Date(d.time).getUTCHours(),
            y: (d) => new Date(d.time).getUTCDay(),
            size: 'count',
            shape: 'point',
          },
          transform: [{ type: 'group', size: 'sum' }, { type: 'sortY' }],
          scale: { y: { type: 'point' } },
          style: { shape: 'point', fill: '#59a14f' },
          axis: {
            x: { title: 'time (hours)', tickCount: 24 },
            y: { title: 'time (day)', grid: true },
          },
          legend: false,
        },
      ]
  };

  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<Demo />);
```
