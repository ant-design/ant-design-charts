import type { MapContainerConfig, MapLayerConfig } from '../../types';

export interface MapViewConfig extends MapContainerConfig {
  layers: readonly MapLayerConfig[];
}
