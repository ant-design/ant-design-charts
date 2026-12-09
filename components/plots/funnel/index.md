# Funnel 漏斗图

## 简介

漏斗图（Funnel）是一种形似漏斗的可视化图表，核心用于展示业务流程中各环节的转化效率，其特征包括：

- 上宽下窄形态：顶部代表初始阶段（如潜在用户），底部代表最终阶段（如成交用户），各环节的宽度与数值成比例。
- 流程化展示：按业务逻辑顺序排列环节（如 “曝光→点击→咨询→下单”），直观呈现每一步的损耗与留存。
- 数据标注：每个环节通常标注具体数值和转化率（如 “点击量 1000，转化率 20%”），便于量化分析。

## 代码演示



### 基础用法



**转化漏斗图**

用逐级变窄的段落展示各步骤人数。

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { stage: '简历筛选', number: 253 },
    { stage: '初试人数', number: 151 },
    { stage: '复试人数', number: 113 },
    { stage: '录取人数', number: 87 },
    { stage: '入职人数', number: 59 },
  ];

  const config = {
    data,
    xField: 'stage',
    yField: 'number',
    label: {
      text: (d) => `${d.stage}\n${d.number}`,
    },
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### 不同形状



**金字塔漏斗图**

用金字塔形状展示各阶段数量和转化率。

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { action: '浏览网站', pv: 50000 },
    { action: '放入购物车', pv: 35000 },
    { action: '生成订单', pv: 25000 },
    { action: '支付订单', pv: 15000 },
    { action: '完成交易', pv: 8000 },
  ];

  const config = {
    data,
    xField: 'action',
    yField: 'pv',
    shapeField: 'pyramid',
    label: [
      {
        text: (d) => d.pv,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 1,
                  width: 30,
                  background: '#aaa',
                  margin: '0 20',
                }}
              ></div>
            );
        },
        position: 'top-right',
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.pv / data[i - 1].pv) * 100).toFixed(2) + '%';
        },
        position: 'top-right',
        textAlign: 'left',
        textBaseline: 'middle',
        dx: 40,
      },
    ],
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### 转置



**横向转化漏斗**

横向排列各阶段，并标出阶段转化率。

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { stage: '简历筛选', number: 253 },
    { stage: '初试人数', number: 151 },
    { stage: '复试人数', number: 113 },
    { stage: '录取人数', number: 87 },
    { stage: '入职人数', number: 59 },
  ];

  const config = {
    data: data,
    xField: 'stage',
    yField: 'number',
    isTransposed: false,
    label: [
      {
        text: (d) => d.number,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 30,
                  width: 1,
                  background: '#aaa',
                  marginTop: -30,
                }}
              ></div>
            );
        },
        position: 'top-left',
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.number / data[i - 1].number) * 100).toFixed(2) + '%';
        },
        position: 'top-left',
        textAlign: 'middle',
        textBaseline: 'bottom',
        dy: -30,
      },
    ],
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```



### 镜像对比



**镜像漏斗对比**

对照两个站点在各步骤的人数和转化率。

```playground
import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { action: '访问', visitor: 500, site: '站点1' },
    { action: '浏览', visitor: 400, site: '站点1' },
    { action: '交互', visitor: 300, site: '站点1' },
    { action: '下单', visitor: 200, site: '站点1' },
    { action: '完成', visitor: 100, site: '站点1' },
    { action: '访问', visitor: 550, site: '站点2' },
    { action: '浏览', visitor: 420, site: '站点2' },
    { action: '交互', visitor: 280, site: '站点2' },
    { action: '下单', visitor: 150, site: '站点2' },
    { action: '完成', visitor: 80, site: '站点2' },
  ];

  const uPosition = (item, values) => {
    if (item.site === '站点2') {
      return values[0];
    }
    return values[1];
  };

  const config = {
    data,
    xField: 'action',
    yField: 'visitor',
    compareField: 'site',
    style: {
      stroke: '#fff',
    },
    label: [
      {
        text: (d) => d.visitor,
        position: 'inside',
        fontSize: 16,
      },
      {
        render: ($, _, i) => {
          if (i)
            return (
              <div
                style={{
                  height: 1,
                  width: 30,
                  background: '#aaa',
                  marginLeft: _.site === '站点2' ? -30 : 0,
                }}
              ></div>
            );
        },
        position: (item) => uPosition(item, ['top-left', 'top-right']),
      },
      {
        text: (d, i, data) => {
          if (i) return ((d.visitor / data[i - 1].visitor) * 100).toFixed(2) + '%';
        },
        position: (item) => uPosition(item, ['top-left', 'top-right']),
        textAlign: (item) => uPosition(item, ['right', 'left']),
        textBaseline: 'middle',
        dx: (item) => uPosition(item, [-40, 40]),
      },
    ],
    legend: false,
  };
  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
```




## 配置项

通用属性参考：[通用配置](/components/plots/overview#通用配置项)

### 概览

|配置项|说明|类型|默认值|
|-----|---|----|-----|
| data | [数据](/options/plots/data/overview) | Array | [] |
| xField | 横轴字段 | string | - |
| yField | 纵轴字段 | string \| string[] | - |
| shapeField | 阶梯形状 | `funnel` \| `pyramid` | funnel |
| compareField | 对比字段。声明此字段时会自动渲染为对比漏斗图 | string | - |
| isTransposed | 漏斗图布局是否转置 | boolean | false |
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
| annotations | 视图好比一个画板，`Funnel` 组件默认在其上绘制了一个漏斗图，我们可以通过 annotations 在上面叠加更多的图层，详见[标注](/examples#statistics-annotation-shape) | Array（可选） | - |

## 事件

详见[选项-事件](/options/plots/event)。

## 方法

详见[图表概览-图表方法](/components/plots/overview#图表方法)。
