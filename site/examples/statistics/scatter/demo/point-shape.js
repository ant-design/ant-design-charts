import { Scatter } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoScatter = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://render.alipay.com/p/yuyan/180020010001215413/antd-charts/scatter-point-shape.json',
    },
    xField: 'x',
    yField: 'y',
    colorField: 'category',
    sizeField: 5,
    shapeField: 'category',
    scale: {
      shape: { range: ['point', 'plus', 'diamond'] },
    },
  };
  return <Scatter {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoScatter />);
