import { MapView } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// West Lake piers and an illustrative sightseeing route, in GCJ-02.
const piers = [
  { lng: 120.136071, lat: 30.25084 }, // 跨虹桥码头
  { lng: 120.143674, lat: 30.238665 }, // 三潭印月码头
  { lng: 120.142795, lat: 30.231918 }, // 花港码头
];

function collection(geometry) {
  return { type: 'FeatureCollection', features: [{ type: 'Feature', geometry }] };
}

const area = {
  id: 'area',
  type: 'polygon',
  data: collection({
    type: 'Polygon',
    coordinates: [
      [
        [120.136, 30.251],
        [120.145, 30.251],
        [120.153, 30.247],
        [120.15, 30.238],
        [120.144, 30.232],
        [120.14, 30.234],
        [120.137, 30.243],
        [120.136, 30.251],
      ],
    ],
  }),
  getFillColor: '#43b9bb',
  opacity: 0.22,
  zIndex: 0,
};

const route = {
  id: 'route',
  type: 'line',
  data: collection({
    type: 'LineString',
    coordinates: [
      [piers[0].lng, piers[0].lat],
      [120.139, 30.248],
      [120.143, 30.244],
      [piers[1].lng, piers[1].lat],
      [120.144, 30.235],
      [piers[2].lng, piers[2].lat],
    ],
  }),
  getColor: '#087f8c',
  getWidth: 4,
  zIndex: 1,
};

const points = {
  id: 'piers',
  type: 'point',
  data: piers,
  longitudeField: 'lng',
  latitudeField: 'lat',
  getFillColor: '#ee8b34',
  getRadius: 7,
  zIndex: 2,
};
const zh = document.documentElement.lang.startsWith('zh');

function Demo() {
  const [showRoute, setShowRoute] = useState(true);

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <MapView
        layers={showRoute ? [area, route, points] : [area, points]}
        onReady={(map) =>
          map.fitBounds(
            [
              [120.129, 30.226],
              [120.159, 30.258],
            ],
            { padding: 20 },
          )
        }
        containerStyle={{ height: '100%' }}
      />
      <label style={{ fontSize: 13, justifySelf: 'start' }}>
        <input type="checkbox" checked={showRoute} onChange={(event) => setShowRoute(event.target.checked)} />{' '}
        {zh ? '显示游船路线' : 'Show boat route'}
      </label>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
