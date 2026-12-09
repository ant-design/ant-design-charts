import type { Feature, Map as L7Map, LayerConfig, LayerUpdate, PickableLayerOptions } from '@antv/l7';
import { isEqual } from 'lodash';
import type { MapLayerConfig } from '../types';

type LayerEvents = Pick<PickableLayerOptions, 'onClick' | 'onHover'>;
type AppliedLayer = { input: MapLayerConfig & LayerEvents; options: LayerConfig & LayerEvents };
type AppliedLayers = Map<string, AppliedLayer>;

function getCoordinate(value: unknown): number {
  if (typeof value === 'number') return value;
  return typeof value === 'string' && value.trim() ? Number(value) : NaN;
}

function resolveLayer(layer: MapLayerConfig): LayerConfig | undefined {
  if (layer.type !== 'point') return layer;

  const { data, longitudeField, latitudeField, ...options } = layer;
  if (!Array.isArray(data)) {
    if (typeof data === 'object' && 'features' in data && data.features.length === 0) return;
    return { ...options, data: data as Exclude<typeof data, readonly object[]> };
  }

  if (data.length === 0) return;
  const features = data.map((row: Record<string, unknown>, index): Feature => {
    const longitude = getCoordinate(row[longitudeField]);
    const latitude = getCoordinate(row[latitudeField]);
    if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) {
      throw new Error(`Invalid coordinates in layer "${layer.id}" at row ${index + 1}.`);
    }
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [longitude, latitude] },
      properties: row,
    };
  });

  return { ...options, data: { type: 'FeatureCollection', features } };
}

function getLayerPatch(previous: LayerConfig, next: LayerConfig): LayerUpdate {
  const patch: Record<string, unknown> = {};
  for (const key of new Set([...Object.keys(previous), ...Object.keys(next)])) {
    if (key !== 'id' && key !== 'type' && !isEqual(previous[key], next[key])) {
      // L7 merges the patch with the old configuration. Explicitly reset removed props.
      patch[key] = next[key];
    }
  }
  return patch as LayerUpdate;
}

function bindEvents(options: LayerConfig & LayerEvents, applied: AppliedLayers): LayerConfig & LayerEvents {
  const { id, onClick, onHover } = options;
  if (!onClick && !onHover) return options;
  const previous = applied.get(id)?.options;
  // Replacing a React callback does not require rebuilding the GPU layer.
  return {
    ...options,
    onClick: onClick && (previous?.onClick ?? ((info) => applied.get(id)?.input.onClick?.(info))),
    onHover: onHover && (previous?.onHover ?? ((info) => applied.get(id)?.input.onHover?.(info))),
  };
}

export async function syncLayers(
  map: Pick<L7Map, 'addLayer' | 'removeLayer' | 'updateLayer'>,
  applied: AppliedLayers,
  layers: readonly MapLayerConfig[],
  cancelled: () => boolean,
) {
  const ids = new Set(layers.map(({ id }) => id));
  if (ids.size !== layers.length) throw new Error('MapView layers must have unique IDs.');

  for (const id of applied.keys()) {
    if (!ids.has(id)) {
      map.removeLayer(id);
      applied.delete(id);
    }
  }

  for (const layer of layers) {
    if (cancelled()) return;
    const { id } = layer;
    const previous = applied.get(id);
    if (previous && isEqual(previous.input, layer)) continue;

    const resolved = resolveLayer(layer);
    if (previous && (!resolved || previous.options.type !== resolved.type)) {
      map.removeLayer(id);
      applied.delete(id);
    }
    if (!resolved) continue;

    const options = bindEvents(resolved, applied);
    if (applied.has(id)) {
      const patch = getLayerPatch(previous.options, options);
      if (Object.keys(patch).length) await map.updateLayer(id, patch);
    } else {
      await map.addLayer(options);
    }
    applied.set(id, { input: layer, options });
  }
}
