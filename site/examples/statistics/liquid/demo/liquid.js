import { Liquid } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoLiquid = () => {
  const config = {
    percent: 0.3,
    style: {
      outlineBorder: 4,
      outlineDistance: 8,
      waveLength: 128,
    },
  };
  return <Liquid {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoLiquid />);
