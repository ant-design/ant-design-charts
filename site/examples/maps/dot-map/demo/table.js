import { DotMap } from '@ant-design/charts';
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Sample station data near West Lake, in GCJ-02.
const stations = [
  { station: 'Station A', longitude: 120.121, latitude: 30.259, passengers: 180 },
  { station: 'Station B', longitude: 120.13, latitude: 30.267, passengers: 58 },
  { station: 'Station C', longitude: 120.143, latitude: 30.252, passengers: 27 },
  { station: 'Station D', longitude: 120.144, latitude: 30.233, passengers: 80 },
  { station: 'Station E', longitude: 120.159, latitude: 30.24, passengers: 44 },
  { station: 'Station F', longitude: 120.168, latitude: 30.256, passengers: 18 },
];

function Demo() {
  const [station, selectStation] = useState();

  return (
    <>
      <DotMap
        data={stations}
        longitudeField="longitude"
        latitudeField="latitude"
        getRadius={{ field: 'passengers', scale: { type: 'sqrt', range: [8, 22] } }}
        getFillColor="#1677ff"
        onReady={(map) =>
          map.fitBounds(
            [
              [120.121, 30.233],
              [120.168, 30.267],
            ],
            { padding: 36 },
          )
        }
        onClick={({ properties }) => selectStation(properties?.station)}
        containerStyle={{ height: 320 }}
      />
      <p aria-live="polite" style={{ margin: '12px 0 0' }}>
        {station ?? 'Select a station'}
      </p>
    </>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
