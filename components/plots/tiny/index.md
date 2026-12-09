# Tiny 迷你图

## 概述

迷你图是一种紧凑、无坐标轴的极简数据可视化形式，由统计学家爱德华・塔夫特（Edward Tufte）于 1983 年提出，旨在用 “文字般的大小” 传递数据趋势。其核心特征包括：

- 去冗余设计：省略标题、坐标轴、网格线等元素，仅保留数据曲线或柱形的轮廓。
- 趋势优先：聚焦数据的波动、峰值、谷值和整体走向，而非具体数值（需配合数字标注时才显示）。
- 嵌入式属性：常嵌入表格、文本段落或仪表盘单元格中，作为数据的 “微型注解”（如 Excel 单元格内的迷你图）。


## 示例



## 迷你面积图（Tiny.Area）

### 示例



**迷你面积图**

在小空间内用填充曲线展示走势。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const data = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
  ].map((value, index) => ({ value, index }));
  const config = {
    data,
    width: 480,
    height: 80,
    padding: 8,
    shapeField: 'smooth',
    xField: 'index',
    yField: 'value',
    style: {
      fill: 'linear-gradient(-90deg, white 0%, darkgreen 100%)',
      fillOpacity: 0.6,
    },
  };
  return <Tiny.Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```





**迷你面积图参考线**

用两条水平线标出面积图的参考值。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
].map((value, index) => ({ value, index }));
const DemoArea = () => {
  const config = {
    data,
    width: 480,
    height: 80,
    padding: 8,
    shapeField: 'smooth',
    xField: 'index',
    yField: 'value',
    style: {
      fill: 'linear-gradient(-90deg, white 0%, darkgreen 100%)',
      fillOpacity: 0.6,
    },
    annotations: [
      {
        type: 'lineY',
        data: [data.reduce((acc, cur) => acc + cur.value, 0) / data.length],
        label: {
          text: '平均值',
          position: 'left',
          dx: -10,
          style: { textBaseline: 'bottom' },
        },

        style: { stroke: 'rgba(0, 0, 0)' },
      },
      {
        type: 'lineY',
        data: [800],
        label: {
          text: '目标值',
          position: 'left',
          dx: -10,
          style: { textBaseline: 'bottom' },
        },
        style: { stroke: 'rgba(0, 0, 0)' },
      },
    ],
  };
  return <Tiny.Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```



### 配置

迷你面积图和面积图配置一致，只是默认关闭了`axis`、`tooltip` 并调整了 `padding`、`margin` 值，参考 [Area](/components/plots/area#配置项)

## 迷你折线图（Tiny.Line）

### 示例



**迷你折线图**

用紧凑的平滑折线展示数据起伏。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
  ].map((value, index) => ({ value, index }));
  const config = {
    data,
    width: 480,
    height: 120,
    shapeField: 'smooth',
    xField: 'index',
    yField: 'value',
    label: {
      selector: 'last',
      text: (d) => d.value,
      textAlign: 'right',
      textBaseline: 'bottom',
      dx: -10,
      dy: -10,
      connector: true,
      style: { fontSize: 10 },
    },
  };
  return <Tiny.Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```





**迷你折线图参考线**

添加水平参考线，便于判断趋势所处区间。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';
const data = [
  264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
].map((value, index) => ({ value, index }));
const DemoLine = () => {
  const config = {
    data,
    width: 480,
    height: 120,
    shapeField: 'smooth',
    xField: 'index',
    yField: 'value',
    annotations: [
      {
        type: 'lineY',
        data: [data.reduce((acc, cur) => acc + cur.value, 0) / data.length],
        label: {
          text: '平均值',
          position: 'left',
          style: { textBaseline: 'bottom' },
        },
        style: { stroke: 'rgba(0, 0, 0)' },
      },
      {
        type: 'lineY',
        data: [800],
        label: {
          text: '目标值',
          position: 'left',
          style: { textBaseline: 'bottom' },
        },
        style: { stroke: 'rgba(0, 0, 0)' },
      },
    ],
  };
  return <Tiny.Line {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 配置

迷你折线图和折线图配置一致，只是默认关闭了`axis`、`tooltip` 并调整了 `padding`、`margin` 值，参考 [Line](/components/plots/line#配置项)

## 迷你柱状态（Tiny.Column）

### 示例



**迷你柱状图**

用紧凑的柱形比较一组数值。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
  ].map((value, index) => ({ value, index }));
  const config = {
    data,
    width: 480,
    height: 80,
    padding: 8,
    xField: 'index',
    yField: 'value',
  };
  return <Tiny.Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```





**迷你柱状图参考线**

用带标签的虚线标记参考值。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLine = () => {
  const data = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
  ].map((value, index) => ({ value, index }));
  const config = {
    data,
    width: 480,
    height: 80,
    padding: 8,
    xField: 'index',
    yField: 'value',
    annotations: [
      {
        type: 'lineY',
        data: [700],
        style: { arrow: true, stroke: 'red', lineDash: [2, 2] },
        label: {
          text: 'value = 700',
          position: 'right',
          dx: -10,
          style: { textBaseline: 'bottom' },
        },
      },
    ],
  };
  return <Tiny.Column {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLine />);
```



### 配置

迷你柱状图和柱状图配置一致，只是默认关闭了`axis`、`tooltip` 并调整了 `padding`、`margin` 值，参考 [Column](/components/plots/column#配置项)

## 更多示例

**浅色迷你面积图**

用半透明填充呈现平滑趋势。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const data = [
    264, 417, 438, 887, 309, 397, 550, 575, 563, 430, 525, 592, 492, 467, 513, 546, 983, 340, 539, 243, 226, 192,
  ].map((value, index) => ({ value, index }));
  const config = {
    data,
    width: 480,
    height: 80,
    padding: 8,
    shapeField: 'smooth',
    xField: 'index',
    yField: 'value',
    style: {
      fill: '#d6e3fd',
      fillOpacity: 0.6,
    },
  };
  return <Tiny.Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
```

**迷你进度条**

用条形填充和数字展示完成百分比。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoProgress = () => {
  const percent = 0.7;

  const config = {
    width: 480,
    height: 60,
    autoFit: false,
    percent,
    color: ['#0f0f0f', '#85f231'],
    annotations: [
      {
        type: 'text',
        style: {
          text: `${percent * 100}%`,
          x: '50%',
          y: '50%',
          textAlign: 'center',
          fontSize: 16,
          fontStyle: 'bold',
        },
      },
    ],
  };

  return <Tiny.Progress {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoProgress />);
```

**迷你进度环**

用圆环展示进度，并在中心标注百分比。

```playground
import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoRing = () => {
  const percent = 0.7;
  const config = {
    percent,
    width: 120,
    height: 120,
    color: ['#E8EFF5', '#66AFF4'],
    annotations: [
      {
        type: 'text',
        style: {
          text: `${percent * 100}%`,
          x: '50%',
          y: '50%',
          textAlign: 'center',
          fontSize: 16,
          fontStyle: 'bold',
        },
      },
    ],
  };

  return <Tiny.Ring {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoRing />);
```
