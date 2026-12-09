import type { ContainerConfig } from '@ant-design/charts-util';
import type { Map, StandaloneBasemap } from '@antv/l7';
import type { ExternalBasemap, MapLayerConfig } from '../../types';

export interface MapViewConfig extends ContainerConfig {
  /** Initial basemap and camera. Defaults to AMap. Supply a different React key to switch basemaps. */
  map?: StandaloneBasemap | ExternalBasemap;
  layers: readonly MapLayerConfig[];
  /** Called once when the map and its initial layers are ready. */
  onReady?: (map: Map) => void;
}

export interface MapViewRef {
  getMap(): Map | null;
}
