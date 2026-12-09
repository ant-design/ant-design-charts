import { Area } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoArea = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/range-spline-area.json',
      transform: [
        {
          type: 'map',
          callback: ([x, low, high, v2, v3]) => ({ x, low, high, v2, v3 }),
        },
      ],
    },
    xField: 'x',
    yField: ['low', 'high'],
    shapeField: 'smooth',
    style: {
      fillOpacity: 0.5,
      fill: '#64b5f6',
      lineWidth: 1,
    },
    axis: {
      y: { title: false },
    },
    scale: {
      x: { type: 'linear', tickCount: 10 },
    },
    point: {
      yField: 'v2',
      shapeField: 'point',
      sizeField: 2,
    },
    line: {
      yField: 'v3',
      style: {
        stroke: '#FF6B3B',
      },
    },
  };
  return <Area {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoArea />);
