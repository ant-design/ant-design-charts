# Gauge

Doing...

## Examples

**Score gauge**

Show the current score against the maximum with a needle.

```playground
import { Gauge } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoGauge = () => {
  const config = {
    autoFit: true,
    data: {
      target: 120,
      total: 400,
      name: 'score',
    },
  };
  return <Gauge {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoGauge />);
```

**Gauge with thresholds**

Color each threshold band separately.

```playground
import { Gauge } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoGauge = () => {
  const config = {
    autoFit: true,
    data: {
      target: 159,
      total: 400,
      name: 'score',
      thresholds: [100, 200, 400],
    },
    scale: {
      color: {
        range: ['#F4664A', '#FAAD14', 'green'],
      },
    },
    style: {
      textContent: (target, total) => `得分：${target}\n占比：${(target / total) * 100}%`,
    },
  };
  return <Gauge {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoGauge />);
```

**Gradient gauge**

Customize the gauge gradient, text, and needle style.

```playground
import { Gauge } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoGauge = () => {
  const config = {
    data: {
      target: 159,
      total: 400,
      name: 'score',
    },
    scale: {
      color: {
        range: ['l(0):0:#62CFF4 1:#2C67F2', 'l(0):0:#2C67F2 1:#00008B'],
      },
      y: {
        range: [1, -0.5],
      },
    },
    style: {
      // 配置仪表盘指示文本样式
      textContent: (target, total) => `占比：${(target / total) * 100}%`,
      textFill: '#000',
      textFontSize: 24,
      textfontWeight: 300,
      textX: '35%',
      textY: '75%',
      // 配置仪表盘指针样式
      pointerStroke: '#c5c5c5',
      pointershadowColor: '#333333',
      pointershadowBlur: 10,
      pointershadowOffsetX: 5,
      pointershadowOffsetY: 5,
      // 配置仪表盘指针轴心样式
      pinStroke: '#d5d5d5',
      pinFill: '#d5d5d5',
      pinlinewidth: 6,
      pinshadowColor: '#333333',
      pinshadowBlur: 30,
      pinshadowOffsetX: 5,
      pinshadowOffsetY: 5,
      // 配置仪表盘圆弧样式
      arcLineWidth: 2,
      arcStroke: '#fff',
      arcshadowColor: '#333333',
      arcshadowBlur: 30,
      arcshadowOffsetX: 5,
      arcshadowOffsetY: 5,
    },
  };
  return <Gauge {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoGauge />);
```

**Custom gauge needle**

Replace the default needle with a custom path.

```playground
import { Gauge } from '@ant-design/charts';
import { Path } from '@antv/g';
import React from 'react';
import { createRoot } from 'react-dom/client';

function getOrigin(points) {
  if (points.length === 1) return points[0];
  const [[x0, y0, z0 = 0], [x2, y2, z2 = 0]] = points;
  return [(x0 + x2) / 2, (y0 + y2) / 2, (z0 + z2) / 2];
}
// 自定义指针形状
const customShape = (style) => {
  return (points, value, coordinate, theme) => {
    // 获取几何点中心坐标
    const [x, y] = getOrigin(points);
    const [cx, cy] = coordinate.getCenter();
    // 计算指针方向角度
    const angle = Math.atan2(y - cy, x - cx);
    const length = 100; // 指针长度
    const width = 8; // 指针底部宽度
    // 构造指针三角形路径
    return new Path({
      style: {
        d: [
          ['M', cx + Math.cos(angle) * length, cy + Math.sin(angle) * length], // 顶点
          ['L', cx + Math.cos(angle + Math.PI / 2) * width, cy + Math.sin(angle + Math.PI / 2) * width], // 底部左点
          ['L', cx + Math.cos(angle - Math.PI / 2) * width, cy + Math.sin(angle - Math.PI / 2) * width], // 底部右点
          ['Z'], // 闭合路径
        ],
        fill: '#30BF78', // 填充色
      },
    });
  };
};

const DemoGauge = () => {
  const config = {
    data: {
      target: 159,
      total: 400,
      name: 'score',
    },
    style: {
      pointerShape: customShape,
      pinShape: false,
      textContent: (target, total) => {
        return `得分：${target}\n占比：${(target / total) * 100}%`;
      },
    },
  };
  return <Gauge {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoGauge />);
```
