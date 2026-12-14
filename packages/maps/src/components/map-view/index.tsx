import { ChartLoading } from '@ant-design/charts-util';
import { Map as L7Map, type MapInput } from '@antv/l7';
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { defaultBasemap } from '../../core/basemaps/amap';
import { syncLayers } from '../../core/layers';
import type { ManagedBasemap, MapRef } from '../../types';
import type { MapViewConfig } from './types';

interface MapRuntime {
  map: L7Map;
  appliedLayers: Parameters<typeof syncLayers>[1];
  queue: Promise<void>;
  notified: boolean;
}

export const MapView = forwardRef<MapRef, MapViewConfig>(function MapView(
  { map, layers, onReady, containerStyle, containerAttributes, className, loading, loadingTemplate, errorTemplate },
  ref,
) {
  const host = useRef<HTMLDivElement>(null);
  const initialBasemap = useRef(map ?? defaultBasemap);
  const readyCallback = useRef(onReady);
  const mapRef = useRef<L7Map>(null);
  const [runtime, setRuntime] = useState<MapRuntime>();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<Error>();

  useImperativeHandle(ref, () => ({ getMap: () => mapRef.current }), []);

  useEffect(() => {
    readyCallback.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = document.createElement('div');
    container.style.cssText = 'width:100%;height:100%;position:relative;';
    host.current.appendChild(container);
    let disposed = false;
    let currentMap: L7Map | undefined;
    let managedBasemap: ManagedBasemap | undefined;

    const release = () => {
      mapRef.current = null;
      try {
        currentMap?.destroy();
      } finally {
        currentMap = undefined;
        try {
          managedBasemap?.destroy();
        } finally {
          managedBasemap = undefined;
          container.remove();
        }
      }
    };

    const initialize = async () => {
      const config = initialBasemap.current;
      const basemap =
        'type' in config && config.type === 'amap'
          ? { create: (container: HTMLElement) => defaultBasemap.create(container, config) }
          : config;
      let input: MapInput;
      if ('create' in basemap) {
        managedBasemap = await basemap.create(container);
        if (disposed) {
          managedBasemap.destroy();
          managedBasemap = undefined;
          return;
        }
        input = managedBasemap.instance;
      } else {
        input = basemap;
      }

      currentMap = new L7Map({ container, map: input });
      await currentMap.ready;
      if (disposed) return;

      mapRef.current = currentMap;
      setRuntime({ map: currentMap, appliedLayers: new globalThis.Map(), queue: Promise.resolve(), notified: false });
    };

    initialize().catch((cause: unknown) => {
      if (disposed) return;
      release();
      setError(cause instanceof Error ? cause : new Error(String(cause)));
    });

    return () => {
      disposed = true;
      release();
    };
  }, []);

  useEffect(() => {
    if (!runtime) return;
    let cancelled = false;

    runtime.queue = runtime.queue
      .then(async () => {
        if (cancelled) return;
        await syncLayers(runtime.map, runtime.appliedLayers, layers, () => cancelled);
        if (cancelled) return;

        setError(undefined);
        if (!runtime.notified) {
          runtime.notified = true;
          setReady(true);
          readyCallback.current?.(runtime.map);
        }
      })
      .catch((cause: unknown) => {
        if (!cancelled) setError(cause instanceof Error ? cause : new Error(String(cause)));
      });

    return () => {
      cancelled = true;
    };
  }, [runtime, layers]);

  return (
    <div
      {...containerAttributes}
      className={className}
      style={{ position: 'relative', height: 400, ...containerStyle }}
    >
      <div ref={host} style={{ height: '100%' }} />
      {(loading || (!ready && !error)) && <ChartLoading loading={loading} loadingTemplate={loadingTemplate} />}
      {error && (
        <div role="alert" style={{ position: 'absolute', top: 0, left: 0, zIndex: 100 }}>
          {errorTemplate ? errorTemplate(error) : error.message}
        </div>
      )}
    </div>
  );
});
