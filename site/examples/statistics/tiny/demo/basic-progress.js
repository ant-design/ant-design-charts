import { Tiny } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoProgress = () => {
  const percent = 0.7;

  const config = {
    width: 480,
    height: 60,
    autoFit: false,
    percent,
    color: ['#0f0f0f', '#85f231'],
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

  return <Tiny.Progress {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoProgress />);
