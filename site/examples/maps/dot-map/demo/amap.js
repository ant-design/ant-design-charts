import { DotMap } from '@ant-design/charts';
import React from 'react';
import { createRoot } from 'react-dom/client';

const places = [
  { lng: 120.148, lat: 30.249 },
  { lng: 120.137, lat: 30.253 },
  { lng: 120.151, lat: 30.266 },
  { lng: 120.145, lat: 30.236 },
];

createRoot(document.getElementById('container')).render(
  <DotMap
    data={places}
    longitudeField="lng"
    latitudeField="lat"
    getRadius={9}
    getFillColor="#1677ff"
    onReady={(map) =>
      map.fitBounds(
        [
          [120.137, 30.236],
          [120.151, 30.266],
        ],
        { padding: 48 },
      )
    }
    containerStyle={{ height: 320 }}
  />,
);
