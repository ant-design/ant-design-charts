# Pie 饼图

## 简介

饼图（Pie）是一种圆形统计图表，通过将圆形划分为若干扇形区域，来展示各部分数据在总体中所占的比例关系。每个扇形的圆心角度数、面积大小均与该部分数据的占比成正比，直观呈现 “整体与部分” 的关系。

## 代码演示



### 基础用法



**分类占比饼图**

用扇区大小展示各类别占比。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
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

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### 调整标签位置



**饼图外侧标签**

把标签移到饼图外侧。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'value',
      position: 'outside',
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

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### 自定义标签

通过 `label.render` 实现。



**自定义饼图标签**

自定义外侧标签的内容和排版。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '分类一', value: 27 },
  { type: '分类二', value: 25 },
  { type: '分类三', value: 18 },
  { type: '分类四', value: 15 },
  { type: '分类五', value: 10 },
  { type: '其他', value: 5 },
];

const customLabel = (_, datum) => (
  <div style={{ color: '#fff', padding: 4 }}>
    {datum.type} : <b>{datum.value}</b>
  </div>
);

const DemoPie = () => {
  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    label: {
      text: 'type',
      position: 'outside',
      textAlign: 'center',
      transform: [
        {
          type: 'contrastReverse',
        },
      ],
      render: customLabel,
    },
    legend: false,
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### 调整内径



**环图中心文字**

在环图中心添加说明文字。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    innerRadius: 0.6,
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
    annotations: [
      {
        type: 'text',
        style: {
          text: 'AntV\nCharts',
          x: '50%',
          y: '50%',
          textAlign: 'center',
          fontSize: 40,
          fontStyle: 'bold',
        },
      },
    ],
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### 设置绘制区域



**四分之一圆饼图**

把所有扇区绘在 90° 范围内。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
    angleField: 'value',
    colorField: 'type',
    startAngle: Math.PI,
    endAngle: Math.PI * 1.5,
    label: {
      text: 'type',
      style: {
        fontSize: 14,
        fontWeight: 'bold',
        transform: 'rotate(40)',
      },
      transform: [
        {
          type: 'overlapHide',
        },
      ],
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

createRoot(document.getElementById('container')).render(<DemoPie />);
```



### 图片填充



**纹理填充饼图**

用图片纹理区分扇区。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { sex: '男', sold: 0.45 },
      { sex: '女', sold: 0.55 },
    ],
    angleField: 'sold',
    colorField: 'sex',
    legend: false,
    label: {
      text: ({ sex, sold }) => {
        return `${sex}: ${parseInt(sold * 100)}%`;
      },
      fill: '#fff',
      fontSize: 18,
    },
    style: {
      padding: 10,
      fill: ({ sex }) => {
        if (sex === '男') {
          return 'p(a)https://gw.alipayobjects.com/zos/antfincdn/FioHMFgIld/pie-wenli1.png';
        }
        return 'p(a)https://gw.alipayobjects.com/zos/antfincdn/Ye2DqRx%2627/pie-wenli2.png';
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```



## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| angleField | 角度映射字段 | string  | - |
| colorField | 颜色映射通道，详见[color](/options/plots/color) | string（可选） | - |
| radius | 半径 | number[0~1]  | - |
| innerRadius | 内径 | number[0~1]  | 0 |
| startAngle | 起始角度 | number  | - |
| endAngle | 起始角度 | number  | - |
| title | 用于指定图表的标题内容，详见[标题](/options/plots/title) | object（可选） | - |
| legend | 图表的辅助元素，使用颜色、大小、形状区分不同的数据类型，用于图表中数据的筛选，详见[图例](/options/plots/legend) | object（可选） | - |
| label | 数据标签是给图表添加标注的手段之一，详见[标签](/options/plots/label) | object（可选） | - |
| tooltip | 用于动态展示数据点的详细信息，详见[提示](/options/plots/tooltip) | object（可选） | - |
| style | 视觉样式，配置项详见[绘图属性](/options/plots/style#绘图属性) | object（可选） | - |
| theme | 用于控制图表的整体外观，包括颜色、字体、边距等视觉属性，详见[主题](/options/plots/theme/overview) | string \| object（可选） | `light` |
| onReady | 图表加载回调，用于后续的事件[事件](/options/plots/event)绑定 | Function（可选） | - |
| scale | 将抽象数据映射为视觉数据，详见[比例尺](/options/plots/scale/overview) | object（可选） | - |
| animate | 动画作为可视化的重要组成部分，能显著提高数据可视化的表现力，详见[动画](/options/plots/animate/overview) | object（可选） | - |
| interaction | 提供了按需探索数据的能力，详见[交互](/options/plots/interaction/overview) | object（可选） | - |
| state | 实现交互反馈、高亮、选中等效果，详见[状态](/options/plots/state)，不同交互下图表样式 | object（可选） | - |
| annotations | 视图好比一个画板，`Column` 组件默认在其上绘制了一个饼图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。

## 常见问题

1. 如何避免标签遮挡

<img alt="line-1.jpg" width=600 src="https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*1kI5Ra8hjJ8AAAAAQgAAAAgAemJ7AQ/fmt.webp" />

通过 `label.transform` 调整，更多详见[LabelTransform](/options/plots/label#transform)

```js
label: {
  text: (d) => `${d.type}\n ${d.value}`,
  position: 'spider',
  transform: [
    {
      type: 'overlapDodgeY'
    }
  ]
},
```

## 更多示例

**饼图蜘蛛标签**

用引导线连接扇区与对齐的外侧标签。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const data = [
  { type: '分类一', value: 27 },
  { type: '分类二', value: 25 },
  { type: '分类三', value: 18 },
  { type: '分类四', value: 15 },
  { type: '分类五', value: 10 },
  { type: '其他', value: 5 },
];
const DemoPie = () => {
  const config = {
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
      text: (d) => `${d.type}\n ${d.value}`,
      position: 'spider',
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

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**带标签的圆角环图**

为扇区加圆角，并按空间显示名称和数值。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/pie-doughnut.json',
    },
    angleField: 'value',
    colorField: 'name',
    legend: false,
    innerRadius: 0.6,
    labels: [
      { text: 'name', style: { fontSize: 10, fontWeight: 'bold' } },
      {
        text: (d, i, data) => (i < data.length - 3 ? d.value : ''),
        style: {
          fontSize: 9,
          dy: 12,
        },
      },
    ],
    style: {
      stroke: '#fff',
      inset: 1,
      radius: 10,
    },
    scale: {
      color: {
        palette: 'spectral',
        offset: (t) => t * 0.8 + 0.1,
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**自定义饼图提示框**

悬停扇区，查看自定义的分类和数值。

```playground
import { Pie } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoPie = () => {
  const config = {
    data: [
      { type: '分类一', value: 27 },
      { type: '分类二', value: 25 },
      { type: '分类三', value: 18 },
      { type: '分类四', value: 15 },
      { type: '分类五', value: 10 },
      { type: '其他', value: 5 },
    ],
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
    tooltip: ({ type, value }) => {
      // Extra fields
      return { type, value };
    },
    interaction: {
      tooltip: {
        render: (e, { items }) => {
          return (
            <React.Fragment>
              {items.map((item) => {
                const { type, value, color } = item;
                return (
                  <div key={type} style={{ margin: 0, display: 'flex', justifyContent: 'space-between' }}>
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
                      <span>{type}</span>
                    </div>
                    <b>{value}</b>
                  </div>
                );
              })}
            </React.Fragment>
          );
        },
      },
    },
  };
  return <Pie {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```

**双饼图联动**

悬停一个扇区，联动突出另一图的同类数据。

```playground
import { Pie } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const PlotMaps = {};

const DemoPie = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/antfincdn/fKTgtjKdaN/association-pie.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };

  if (!Object.keys(data).length) {
    return null;
  }

  const showTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit('tooltip:show', {
          data: { data: { area: evt.data.data.area } },
        });
        PlotMaps[plot].chart.emit('element:highlight', {
          data: { data: { area: evt.data.data.area } },
        });
      }
    });
  };

  const hideTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit('tooltip:hide', {
          data: { data: { area: evt.data.data.area } },
        });
        PlotMaps[plot].chart.emit('element:unhighlight', {
          data: { data: { area: evt.data.data.area } },
        });
      }
    });
  };

  const LeftConfig = {
    angleField: 'bill',
    colorField: 'area',
    data: data.pie1,
    label: {
      text: 'bill',
    },
    legend: false,
    tooltip: {
      title: 'area',
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  const RightConfig = {
    angleField: 'value',
    colorField: 'area',
    data: data.pie2,
    label: {
      text: 'value',
    },
    legend: false,
    tooltip: {
      title: 'area',
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <Pie
        style={{ width: '50%' }}
        {...LeftConfig}
        onReady={(plot) => {
          PlotMaps.leftPie = plot;
          plot.chart.on('interval:pointerover', (evt) => {
            showTooltip(evt, 'leftPie');
          });
          plot.chart.on('interval:pointerout', (evt) => {
            hideTooltip(evt, 'leftPie');
          });
        }}
      />
      <Pie
        style={{ width: '50%' }}
        {...RightConfig}
        onReady={(plot) => {
          PlotMaps.rightPie = plot;
          plot.chart.on('interval:pointerover', (evt) => {
            showTooltip(evt, 'rightPie');
          });
          plot.chart.on('interval:pointerout', (evt) => {
            hideTooltip(evt, 'rightPie');
          });
        }}
      />
    </div>
  );
};

createRoot(document.getElementById('container')).render(<DemoPie />);
```
