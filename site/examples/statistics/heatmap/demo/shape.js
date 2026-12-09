import { Heatmap } from '@ant-design/charts';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

const DemoHeatmap = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    asyncFetch();
  }, []);

  const asyncFetch = () => {
    fetch('https://gw.alipayobjects.com/os/bmw-prod/68d3f380-089e-4683-ab9e-4493200198f9.json')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.log('fetch data failed', error);
      });
  };
  const config = {
    data,
    xField: 'name',
    yField: 'country',
    colorField: 'value',
    sizeField: 'value',
    shapeField: 'point',
    scale: {
      size: { range: [12, 20] },
      color: { range: ['#0d5fbb', '#7eadfc', '#fd8b6f', '#aa3523'] },
    },
    label: {
      text: (d) => d.value,
      position: 'inside',
      style: {
        fill: '#fff',
        shadowBlur: 2,
        shadowColor: 'rgba(0, 0, 0, .45)',
        pointerEvents: 'none',
      },
    },
  };

  return <Heatmap {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoHeatmap />);
