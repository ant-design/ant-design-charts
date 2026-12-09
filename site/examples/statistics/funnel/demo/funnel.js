import { Funnel } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoFunnel = () => {
  const data = [
    { stage: '简历筛选', number: 253 },
    { stage: '初试人数', number: 151 },
    { stage: '复试人数', number: 113 },
    { stage: '录取人数', number: 87 },
    { stage: '入职人数', number: 59 },
  ];

  const config = {
    data,
    xField: 'stage',
    yField: 'number',
    label: {
      text: (d) => `${d.stage}\n${d.number}`,
    },
  };

  return <Funnel {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoFunnel />);
