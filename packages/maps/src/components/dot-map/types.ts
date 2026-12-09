import type { PointData, PointLayerOptions } from '../../types';
import type { MapViewConfig } from '../map-view';

export type DotMapConfig<Row extends object = Record<string, unknown>> = Omit<MapViewConfig, 'layers'> &
  PointLayerOptions &
  PointData<Row, Extract<keyof Row, string>>;
