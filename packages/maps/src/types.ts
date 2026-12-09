import type { ContainerConfig } from '@ant-design/charts-util';
import type { BasemapInstance, DataInput, LayerConfig, Map, PointLayerConfig, StandaloneBasemap } from '@antv/l7';

export interface ExternalBasemap {
  /** Creates an SDK instance in the supplied element. The map component calls destroy on unmount. */
  create(container: HTMLElement): ManagedBasemap | Promise<ManagedBasemap>;
}

export interface ManagedBasemap {
  instance: BasemapInstance;
  destroy(): void;
}

export type PointData<Row extends object = object, Field extends string = string> =
  | { data: DataInput; longitudeField?: never; latitudeField?: never }
  | { data: readonly Row[]; longitudeField: Field; latitudeField: Field };

type PointLayerOptions = Omit<PointLayerConfig, 'id' | 'type' | 'data'>;

export type MapLayerConfig =
  | Exclude<LayerConfig, PointLayerConfig>
  | (PointLayerOptions &
      PointData & {
        id: string;
        type: 'point';
      });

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

export type DotMapConfig<Row extends object = Record<string, unknown>> = Omit<MapViewConfig, 'layers'> &
  PointLayerOptions &
  PointData<Row, Extract<keyof Row, string>>;
