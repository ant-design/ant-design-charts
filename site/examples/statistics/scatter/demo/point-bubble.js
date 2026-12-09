import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-bubble.json',
      transform: [
        {
          type: 'filter',
          callback: (d) => d.Entity !== 'All natural disasters',
        },
      ],
    },
    paddingLeft: 150,
    paddingTop: 50,
    xField: 'Year',
    yField: 'Entity',
    sizeField: 'Deaths',
    colorField: 'Entity',
    shapeField: 'point',
    scale: {
      size: {
        rangeMax: 35,
      },
    },
    legend: false,
    style: {
      stroke: 'black',
      opacity: 0.8,
      lineWidth: 1,
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
