import { expect, test, vi } from 'vitest';
import { syncLayers } from '../src/core/layers';
import type { MapLayerConfig } from '../src/types';

const point: MapLayerConfig = {
  id: 'stops',
  type: 'point',
  data: [{ lng: '4.852', lat: 52.369, name: 'Stop A' }],
  longitudeField: 'lng',
  latitudeField: 'lat',
};

function createLayerFixture() {
  const map = {
    addLayer: vi.fn().mockResolvedValue(undefined),
    removeLayer: vi.fn(),
    updateLayer: vi.fn().mockResolvedValue(undefined),
  };
  const applied = new Map();
  return { map, sync: (layers: readonly MapLayerConfig[]) => syncLayers(map, applied, layers, () => false) };
}

test('converts table rows to point features, updates styles by ID, and clears an empty layer', async () => {
  const { map, sync } = createLayerFixture();
  await sync([{ ...point, getRadius: 8 }]);
  expect(map.addLayer).toHaveBeenCalledWith({
    id: 'stops',
    type: 'point',
    getRadius: 8,
    data: {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [4.852, 52.369] },
          properties: point.data[0],
        },
      ],
    },
  });

  await sync([point]);
  expect(map.updateLayer).toHaveBeenCalledWith('stops', { getRadius: undefined });
  await sync([{ ...point, data: [] }]);
  expect(map.removeLayer).toHaveBeenCalledWith('stops');
  await sync([point]);
  expect(map.addLayer).toHaveBeenCalledTimes(2);
});

test('keeps the current picking callback without rebuilding the layer', async () => {
  const { map, sync } = createLayerFixture();
  const previous = vi.fn();
  const current = vi.fn();
  await sync([{ ...point, onClick: previous }]);
  await sync([{ ...point, onClick: current }]);

  const info = { properties: { name: 'Stop A' } };
  map.addLayer.mock.calls[0][0].onClick(info);
  expect(current).toHaveBeenCalledWith(info);
  expect(previous).not.toHaveBeenCalled();
  expect(map.updateLayer).not.toHaveBeenCalled();
});

test('supports adding and removing overlays without affecting the other layers', async () => {
  const { map, sync } = createLayerFixture();
  const route: MapLayerConfig = { id: 'route', type: 'line', data: '/route.geojson' };
  await sync([route, point]);
  await sync([point]);
  expect(map.removeLayer).toHaveBeenCalledTimes(1);
  expect(map.removeLayer).toHaveBeenCalledWith('route');
  expect(map.updateLayer).not.toHaveBeenCalled();
  expect(map.addLayer).toHaveBeenCalledTimes(2);
});
