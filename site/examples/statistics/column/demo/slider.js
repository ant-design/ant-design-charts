import { Column } from '@ant-design/charts';
import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const DemoColumn = () => {
  const chartRef = useRef();
  useEffect(() => {
    console.log({ chartRef });
    if (chartRef.current) {
    }
  }, []);
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/be63e0a2-d2be-4c45-97fd-c00f752a66d4.json',
    },
    xField: '城市',
    yField: '销售额',
    slider: {
      x: {
        values: [0.1, 0.2],
      },
    },
  };
  return <Column {...config} ref={chartRef} />;
};

createRoot(document.getElementById('container')).render(<DemoColumn />);
