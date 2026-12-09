import React, { forwardRef } from 'react';
import { MapView } from './map-view';
import type { DotMapConfig, MapViewRef } from './types';

export const DotMap = forwardRef(function DotMap<Row extends object>(
  {
    map,
    onReady,
    containerStyle,
    containerAttributes,
    className,
    loading,
    loadingTemplate,
    errorTemplate,
    ...point
  }: DotMapConfig<Row>,
  ref: React.ForwardedRef<MapViewRef>,
) {
  return (
    <MapView
      ref={ref}
      map={map}
      layers={[{ ...point, id: 'points', type: 'point' }]}
      onReady={onReady}
      containerStyle={containerStyle}
      containerAttributes={containerAttributes}
      className={className}
      loading={loading}
      loadingTemplate={loadingTemplate}
      errorTemplate={errorTemplate}
    />
  );
}) as <Row extends object>(props: DotMapConfig<Row> & React.RefAttributes<MapViewRef>) => React.ReactElement;
