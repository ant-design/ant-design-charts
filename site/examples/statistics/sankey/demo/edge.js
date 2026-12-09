import { Sankey } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoSankey = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/bmw-prod/fa3414cc-75ed-47b4-8306-f2ffe8c40127.json',
    },
    scale: { color: { range: ['red', 'green', 'yellow'] } },
    layout: { nodeWidth: 0.01, nodePadding: 0.01 },
    linkColorField: (d) => d.source.key,
    style: { linkFillOpacity: 0.4 },
  };
  return <Sankey {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoSankey />);
