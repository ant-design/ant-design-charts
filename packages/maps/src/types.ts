import type { BasemapInstance, DataInput, LayerConfig, PointLayerConfig } from '@antv/l7';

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

export type PointLayerOptions = Omit<PointLayerConfig, 'id' | 'type' | 'data'>;

export type MapLayerConfig =
  | Exclude<LayerConfig, PointLayerConfig>
  | (PointLayerOptions &
      PointData & {
        id: string;
        type: 'point';
      });
