import type { MapContainerConfig, MapRef, PointData, PointLayerOptions } from '../../types';

export type DotMapConfig<Row extends object = Record<string, unknown>> = MapContainerConfig &
  PointLayerOptions &
  PointData<Row, Extract<keyof Row, string>>;

export type DotMapRef = MapRef;
