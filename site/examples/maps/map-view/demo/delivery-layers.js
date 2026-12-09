import { MapView } from '@ant-design/charts';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Sample delivery data near West Lake, in GCJ-02.
const stops = [
  { lng: 120.13, lat: 30.266 },
  { lng: 120.145, lat: 30.268 },
  { lng: 120.159, lat: 30.264 },
  { lng: 120.163, lat: 30.253 },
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
        [120.123, 30.259],
        [120.126, 30.272],
        [120.15, 30.276],
        [120.17, 30.267],
        [120.169, 30.247],
        [120.143, 30.246],
        [120.123, 30.259],
      ],
    ],
  }),
  getFillColor: '#66c4bd',
  opacity: 0.35,
  zIndex: 0,
};

const route = {
  id: 'route',
  type: 'line',
  data: collection({ type: 'LineString', coordinates: stops.map(({ lng, lat }) => [lng, lat]) }),
  getColor: '#147a73',
  getWidth: 4,
  zIndex: 1,
};

const points = {
  id: 'stops',
  type: 'point',
  data: stops,
  longitudeField: 'lng',
  latitudeField: 'lat',
  getFillColor: '#6947b9',
  getRadius: 8,
  zIndex: 2,
};

function Demo() {
  const [showRoute, setShowRoute] = useState(true);

  return (
    <>
      <label style={{ display: 'inline-block', marginBottom: 8 }}>
        <input type="checkbox" checked={showRoute} onChange={(event) => setShowRoute(event.target.checked)} /> Show
        route
      </label>
      <MapView
        layers={showRoute ? [area, route, points] : [area, points]}
        onReady={(map) =>
          map.fitBounds(
            [
              [120.123, 30.246],
              [120.17, 30.276],
            ],
            { padding: 28 },
          )
        }
        containerStyle={{ height: 320 }}
      />
    </>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
