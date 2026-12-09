# WordCloud

Doing...

## Examples

**Keyword word cloud**

Use text size to show relative word frequency.

```playground
import { WordCloud } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoWordCloud = () => {
  const config = {
    data: {
      type: 'fetch',
      value: 'https://assets.antv.antgroup.com/g2/philosophy-word.json',
    },
    layout: { spiral: 'rectangular' },
    colorField: 'text',
  };
  return <WordCloud {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoWordCloud />);
```

**Image-shaped word cloud**

Fit keywords inside an image silhouette.

```playground
import { WordCloud } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const DemoWordCloud = () => {
  const config = {
    autoFit: false,
    data: {
      type: 'fetch',
      value: 'https://gw.alipayobjects.com/os/antvdemo/assets/data/antv-keywords.json',
    },
    layout: {
      imageMask: 'https://mdn.alipayobjects.com/huamei_qa8qxu/afts/img/A*LKU4TYEiB-4AAAAAAAAAAAAADmJ7AQ/original',
      fontSize: 10,
    },
    colorField: 'name',
    textField: 'name',
    legend: false,
  };
  return <WordCloud {...config} />;
};

createRoot(document.getElementById('container')).render(<DemoWordCloud />);
```
