---
category: Components
type: Map
title: Maps
order: 1
---

The map components in `@ant-design/charts` use L7 3 and require WebGL 2. `DotMap` creates a single point layer. `MapView` renders the layers you declare. Both use the same basemap configuration.

```tsx
import { DotMap } from '@ant-design/charts';

<DotMap
  data={[{ lng: 120.15, lat: 30.25, name: 'West Lake' }]}
  longitudeField="lng"
  latitudeField="lat"
  getRadius={8}
  containerStyle={{ height: 320 }}
/>;
```

For tabular data, set `longitudeField` and `latitudeField` to the column names. Each row becomes the feature's `properties`, which are accessible to styles and to `onClick` and `onHover`. You can also supply point GeoJSON or its URL in `data`. An empty table or an empty GeoJSON `FeatureCollection` clears the point layer.

## Multiple layers

Pass L7 layer configurations to `MapView` through `layers`. Each layer needs a unique `id` and a layer `type`. Point layers also accept tabular data. `MapView` synchronizes layers by ID. Set `zIndex` to control stacking. Updating layers keeps the map instance and current camera.

## Basemap and instance

When `map` is omitted, the component loads the AMap basemap with the built-in browser demo key. AMap uses GCJ-02 coordinates. Pass `map={{ type: 'none' }}` for L7's standalone view, or use a `{ create(container) }` factory for another basemap or your own AMap key.

The factory can return `{ instance, destroy }` asynchronously. When the component unmounts, it releases L7 and then calls `destroy` to release the basemap. The basemap and initial camera are read on mount. Pass a new React `key` to switch basemaps.

`onReady(map)` runs once after the map and initial layers are ready. `ref.current.getMap()` provides the L7 instance. Both components support `containerStyle`, `className`, `containerAttributes`, `loading`, `loadingTemplate`, and `errorTemplate`.

[Dot Map examples](/en/examples/maps/dot-map) · [Layered Map examples](/en/examples/maps/map-view)
