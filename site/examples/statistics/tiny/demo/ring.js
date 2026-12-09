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
