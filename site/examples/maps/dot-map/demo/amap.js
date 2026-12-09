import { DotMap } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Selected West Lake landmarks. Coordinates are in GCJ-02.
const landmarks = [
  [120.151347, 30.258151, '断桥残雪', 'Broken Bridge'],
  [120.14621, 30.252038, '平湖秋月', 'Autumn Moon over the Calm Lake'],
  [120.133333, 30.249287, '曲院风荷', 'Lotus in the Breeze'],
  [120.145369, 30.238845, '三潭印月', 'Three Pools Mirroring the Moon'],
  [120.148835, 30.231725, '雷峰夕照', 'Leifeng Pagoda'],
  [120.156326, 30.240389, '柳浪闻莺', 'Orioles Singing in the Willows'],
];

const data = {
  type: 'FeatureCollection',
  features: landmarks.map(([lng, lat, name, nameEn]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [lng, lat] },
    properties: { name, nameEn },
  })),
};
const zh = document.documentElement.lang.startsWith('zh');

function Demo() {
  const [selected, setSelected] = useState();

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <DotMap
        data={data}
        getRadius={8}
        getFillColor="#087f8c"
        onReady={(map) =>
          map.fitBounds(
            [
              [120.127, 30.226],
              [120.162, 30.263],
            ],
            { padding: 20 },
          )
        }
        onClick={({ properties }) => setSelected(properties?.[zh ? 'name' : 'nameEn'])}
        containerStyle={{ height: '100%' }}
      />
      <span aria-live="polite" style={{ fontSize: 13 }}>
        {selected ?? (zh ? '点击圆点查看景点名称' : 'Select a point to see the landmark name')}
      </span>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
