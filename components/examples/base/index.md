# 复合视图

## 代码演示

**叠加饼图和柱状图**

在同一视图中叠放两种图表。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const config = {
    type: 'spaceLayer',
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/base-space-layer.json',
    },
    children: [
      {
        type: 'interval',
        encode: { x: 'letter', y: 'frequency', color: 'letter' },
        transform: [{ type: 'sortX', reverse: true, by: 'y' }],
        scale: { color: { palette: 'cool', offset: (t) => t * 0.8 + 0.1 } },
      },
      {
        type: 'interval',
        x: 300,
        y: 50,
        width: 300,
        height: 300,
        encode: { y: 'frequency', color: 'letter' },
        transform: [{ type: 'stackY' }],
        scale: { color: { palette: 'cool', offset: (t) => t * 0.8 + 0.1 } },
        coordinate: { type: 'theta' },
        legend: false,
      },
    ],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```

**天气组合视图**

组合天气热力图和边缘的汇总柱状图。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const config = {
    type: 'spaceFlex',
    width: 900,
    autoFit: false,
    ratio: [1, 2],
    direction: 'col',
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/seattle-weather.json',
    },
    children: [
      {
        type: 'interval',
        paddingBottom: 0,
        paddingRight: 300,
        encode: {
          x: (d) => new Date(d.date).getUTCDate(),
          y: 'temp_max',
          color: 'steelblue',
        },
        transform: [{ type: 'groupX', y: 'max' }],
        axis: { x: false },
      },
      {
        type: 'spaceFlex',
        paddingBottom: 60,
        ratio: [2, 1],
        children: [
          {
            type: 'cell',
            paddingBottom: 60,
            paddingRight: 0,
            encode: {
              x: (d) => new Date(d.date).getUTCDate(),
              y: (d) => new Date(d.date).getUTCMonth(),
              color: 'temp_max',
            },
            transform: [{ type: 'group', color: 'max' }],
            scale: { color: { palette: 'gnBu' } },
            style: { inset: 0.5 },
            axis: { x: { title: 'Date' }, y: { title: 'Month' } },
            legend: { color: false },
          },
          {
            type: 'interval',
            encode: {
              x: (d) => new Date(d.date).getUTCMonth(),
              y: 'temp_max',
              color: 'steelblue',
            },
            transform: [{ type: 'groupX', y: 'max' }],
            coordinate: { transform: [{ type: 'transpose' }] },
            axis: { x: false },
          },
        ],
      },
    ],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```

**矩形分面散点图**

将数据拆成小图，同时保留整体作为背景。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const config = {
    type: 'facetRect',
    height: 640,
    autoFit: false,
    paddingLeft: 60,
    paddingBottom: 60,
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/penguins.json',
      transform: [
        {
          type: 'map',
          callback: ({ culmen_depth_mm: depth, culmen_length_mm: length, ...d }) => ({
            ...d,
            culmen_depth_mm: depth === 'NaN' ? NaN : depth,
            culmen_length_mm: length === 'NaN' ? NaN : length,
          }),
        },
      ],
    },
    encode: { x: 'sex', y: 'species' },
    children: [
      {
        type: 'point',
        frame: false,
        encode: { x: 'culmen_depth_mm', y: 'culmen_length_mm' },
        style: { fill: '#ddd', strokeWidth: 0 },
        facet: false,
      },
      {
        type: 'point',
        encode: { x: 'culmen_depth_mm', y: 'culmen_length_mm', color: 'island' },
      },
    ],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```

**环形分面图**

将多张小柱状图沿圆周排列。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const config = {
    type: 'facetCircle',
    width: 480,
    height: 480,
    autoFit: false,
    data: [
      { month: 'Jan.', name: 'A', value: 0.6326436603187056 },
      { month: 'Jan.', name: 'B', value: 0.9059036864077081 },
      { month: 'Jan.', name: 'C', value: 0.22780841416561715 },
      { month: 'Jan.', name: 'D', value: 0.1579683971505692 },
      { month: 'Feb.', name: 'A', value: 0.33301714406421823 },
      { month: 'Feb.', name: 'B', value: 0.03205686296291077 },
      { month: 'Feb.', name: 'C', value: 0.38611653432027015 },
      { month: 'Feb.', name: 'D', value: 0.7234835419120198 },
      { month: 'Mar.', name: 'A', value: 0.904928473886162 },
      { month: 'Mar.', name: 'B', value: 0.4484199491941676 },
      { month: 'Mar.', name: 'C', value: 0.2824508981652456 },
      { month: 'Mar.', name: 'D', value: 0.9685413602116679 },
      { month: 'Apr.', name: 'A', value: 0.041723574080341 },
      { month: 'Apr.', name: 'B', value: 0.8030787933582404 },
      { month: 'Apr.', name: 'C', value: 0.41748710621502005 },
      { month: 'Apr.', name: 'D', value: 0.5281546266115444 },
      { month: 'May', name: 'A', value: 0.8729036090146685 },
      { month: 'May', name: 'B', value: 0.28988839055401217 },
      { month: 'May', name: 'C', value: 0.33189556082639227 },
      { month: 'May', name: 'D', value: 0.21876873390293805 },
      { month: 'Jun.', name: 'A', value: 0.619594448441904 },
      { month: 'Jun.', name: 'B', value: 0.420356249903558 },
      { month: 'Jun.', name: 'C', value: 0.8796166275555974 },
      { month: 'Jun.', name: 'D', value: 0.6400454237168027 },
      { month: 'Jul.', name: 'A', value: 0.6908402378581739 },
      { month: 'Jul.', name: 'B', value: 0.12152124015288734 },
      { month: 'Jul.', name: 'C', value: 0.6033258688205794 },
      { month: 'Jul.', name: 'D', value: 0.5584958845688628 },
      { month: 'Aug.', name: 'A', value: 0.391095929118485 },
      { month: 'Aug.', name: 'B', value: 0.494137952382379 },
      { month: 'Aug.', name: 'C', value: 0.6116254958078564 },
      { month: 'Aug.', name: 'D', value: 0.5803641632635503 },
      { month: 'Sept.', name: 'A', value: 0.6506347276994731 },
      { month: 'Sept.', name: 'B', value: 0.8165757521460599 },
      { month: 'Sept.', name: 'C', value: 0.2279107933218536 },
      { month: 'Sept.', name: 'D', value: 0.37419172590345484 },
      { month: 'Oct.', name: 'A', value: 0.17980507555487946 },
      { month: 'Oct.', name: 'B', value: 0.8701220373856862 },
      { month: 'Oct.', name: 'C', value: 0.4737963124883502 },
      { month: 'Oct.', name: 'D', value: 0.7383798484457005 },
      { month: 'Nov.', name: 'A', value: 0.26679319143326663 },
      { month: 'Nov.', name: 'B', value: 0.15200589580375534 },
      { month: 'Nov.', name: 'C', value: 0.6648648719163961 },
      { month: 'Nov.', name: 'D', value: 0.5341976900165717 },
      { month: 'Dec.', name: 'A', value: 0.5889497642361026 },
      { month: 'Dec.', name: 'B', value: 0.7152071786469567 },
      { month: 'Dec.', name: 'C', value: 0.8096766390742625 },
      { month: 'Dec.', name: 'D', value: 0.8703522265977728 },
    ],
    encode: { position: 'month' },
    children: [{ type: 'interval', encode: { x: 'name', y: 'value', color: 'name' } }],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```

**天气指标折线矩阵**

把多个天气指标排列成独立折线图。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const config = {
    type: 'repeatMatrix',
    width: 300,
    height: 720,
    autoFit: false,
    paddingLeft: 60,
    paddingBottom: 60,
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/weather.json',
      transform: [
        {
          type: 'map',
          callback: ({ date, ...d }) => ({
            ...d,
            date: new Date(date).getMonth() + '',
          }),
        },
      ],
    },
    encode: { y: ['temp_max', 'precipitation', 'wind'], x: 'date' },
    children: [
      {
        type: 'line',
        encode: { color: 'location' },
        transform: [{ type: 'groupX', y: 'mean' }],
        scale: { y: { zero: true } },
      },
    ],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```

**散点图矩阵**

两两组合企鹅测量指标，查看变量关系。

```playground
import { Base } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const Demobase = () => {
  const toNaN = (d) => (d === 'NaN' ? NaN : d);
  const config = {
    type: 'repeatMatrix',
    width: 800,
    height: 800,
    autoFit: false,
    paddingLeft: 70,
    paddingBottom: 70,
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/penguins.json',
      transform: [
        {
          type: 'map',
          callback: ({
            culmen_depth_mm: cdepth,
            culmen_length_mm: clength,
            flipper_length_mm: flength,
            body_mass_g: bmass,
            ...d
          }) => ({
            ...d,
            culmen_depth_mm: toNaN(cdepth),
            culmen_length_mm: toNaN(clength),
            flipper_length_mm: toNaN(flength),
            body_mass_g: toNaN(bmass),
          }),
        },
      ],
    },
    encode: {
      position: ['culmen_length_mm', 'culmen_depth_mm', 'flipper_length_mm', 'body_mass_g'],
    },
    children: [{ type: 'point', encode: { color: 'species' } }],
  };
  return <Base {...config} />;
};

createRoot(document.getElementById('container')).render(<Demobase />);
```
