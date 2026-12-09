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
