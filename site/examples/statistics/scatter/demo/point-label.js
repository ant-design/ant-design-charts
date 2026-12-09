import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-label.json',
    },
    xField: 'mpg',
    yField: 'hp',
    colorField: 'steelblue',
    scale: {
      x: { nice: true, domainMax: 38 },
      y: { nice: true },
    },
    label: {
      text: 'name',
      style: {
        stroke: '#fff',
        textAlign: 'start',
        textBaseline: 'middle',
        dx: 10,
        position: 'left',
        fontSize: 10,
        lineWidth: 2,
      },
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
