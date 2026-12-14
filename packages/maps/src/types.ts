/// <reference types="@amap/amap-jsapi-types" preserve="true" />

import type { ContainerConfig } from '@ant-design/charts-util';
import type { BasemapInstance, DataInput, LayerConfig, Map, PointLayerConfig, StandaloneBasemap } from '@antv/l7';

export interface AMapBasemap extends AMap.MapOptions {
  type: 'amap';
  /** AMap Web JS API key. Omit to use the built-in demo registration. */
  token?: string;
}

export interface ExternalBasemap {
  /** Creates an SDK instance in the supplied element. The map component calls destroy on unmount. */
  create(container: HTMLElement): ManagedBasemap | Promise<ManagedBasemap>;
}

export interface ManagedBasemap {
  instance: BasemapInstance;
  destroy(): void;
}

export interface MapContainerConfig extends ContainerConfig {
  /** Initial basemap and camera. Defaults to AMap. Supply a different React key to switch basemaps. */
  map?: AMapBasemap | StandaloneBasemap | ExternalBasemap;
  /** Called once when the map and its initial layers are ready. */
  onReady?: (map: Map) => void;
}

export interface MapRef {
  getMap(): Map | null;
}

export type PointData<Row extends object = object, Field extends string = string> =
  | { data: DataInput; longitudeField?: never; latitudeField?: never }
  | { data: readonly Row[]; longitudeField: Field; latitudeField: Field };

export type PointLayerOptions = Omit<PointLayerConfig, 'id' | 'type' | 'data'>;

export type MapLayerConfig =
  | Exclude<LayerConfig, PointLayerConfig>
  | (PointLayerOptions &
      PointData & {
        id: string;
        type: 'point';
      });
