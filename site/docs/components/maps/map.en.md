---
category: Components
type: Map
title: DotMap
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

## Examples

```playground path="/maps/dot-map/demo/table.js"
```

```playground path="/maps/dot-map/demo/amap.js"
```

```playground path="/maps/map-view/demo/delivery-layers.js"
```

## API

### DotMap

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| `data` | Point data. Accepts coordinate rows, point GeoJSON, a data URL, binary data, or an L7 data table. | `readonly Row[]` \| `DataInput` | Required |
| `longitudeField` | Longitude column. Required for tabular data. | `string` | - |
| `latitudeField` | Latitude column. Required for tabular data. | `string` | - |
| `getRadius` | Point radius in CSS pixels. Accepts a constant, accessor, or field mapping. | `AccessorValue<number>` | `5` |
| `getFillColor` | Point fill. Accepts a hex or RGBA color, accessor, or field mapping. | `AccessorValue<ColorValue>` | `'#3873d9'` |
| `opacity` | Layer opacity from 0 to 1. | `number` | `1` |
| `visible` | Whether the point layer is visible. | `boolean` | `true` |
| `zIndex` | Layer stacking order. Larger values appear on top. | `number` | `0` |
| `minVisibleZoom` | Minimum zoom at which the layer is visible, inclusive. | `number` | - |
| `maxVisibleZoom` | Maximum zoom at which the layer is visible, inclusive. | `number` | - |
| `pickable` | Whether points participate in hit testing. Enabled by default when a click or hover callback is provided. | `boolean` | Based on callbacks |
| `onClick` | Runs when a point is clicked. Read the original row or GeoJSON properties from `info.properties`. | `(info: PickInfo) => void` | - |
| `onHover` | Runs when the hovered point changes. Receives `null` when the pointer leaves a point. | `(info: PickInfo \| null) => void` | - |

`AccessorValue<T>` accepts a constant, `({ properties, index }) => T`, or `{ field, scale?, fallback? }`. For example, `getRadius={{ field: 'population', scale: { type: 'sqrt', range: [4, 15] } }}` maps population to radius. `ColorValue` accepts a hex string or `[r, g, b, a]` with components from 0 to 1.

### MapView

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| `layers` | Layer configurations synchronized by `id`. See [Multiple layers](#multiple-layers) for point, line, and polygon options. | `readonly MapLayerConfig[]` | Required |

### Shared options

These properties apply to `DotMap` and `MapView`.

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| `map` | Basemap and initial camera. See [Basemap and instance](#basemap-and-instance). | `StandaloneBasemap` \| `ExternalBasemap` | AMap |
| `onReady` | Runs once when the map and initial layers are ready. Use it to set the camera. | `(map: Map) => void` | - |
| `ref` | Access the L7 instance through `ref.current.getMap()`. Returns `null` before initialization. | `React.Ref<MapViewRef>` | - |
| `containerStyle` | CSS styles for the outer container. | `React.CSSProperties` | Height of `400px` |
| `containerAttributes` | HTML attributes for the outer container, such as `aria-label`. | `Record<string, any>` | - |
| `className` | CSS class name for the outer container. | `string` | - |
| `loading` | Shows a loading indicator or configures its styles. The indicator also appears during map initialization. | `boolean` \| `LoadingStyle` | `false` |
| `loadingTemplate` | Custom loading content. | `React.ReactElement` | Built-in spinner |
| `errorTemplate` | Custom content for initialization or layer errors. | `(error: Error) => React.ReactNode` | Error message |

## Multiple layers

Pass L7 layer configurations to `MapView` through `layers`. Each layer needs a unique `id` and a layer `type`. Point layers also accept tabular data. `MapView` synchronizes layers by ID. Set `zIndex` to control stacking. Updating layers keeps the map instance and current camera.

| Layer `type` | Common options |
| --- | --- |
| `point` | Use `longitudeField` and `latitudeField` for coordinate rows. Supports `DotMap` layer options such as `getRadius` and `getFillColor`. |
| `line` | Pass line data and set its width and color with `getWidth` and `getColor`. |
| `polygon` | Pass polygon data and set its fill and transparency with `getFillColor` and `opacity`. |

## Basemap and instance

When `map` is omitted, the component loads the AMap basemap with the built-in browser demo key. AMap uses GCJ-02 coordinates. Pass `map={{ type: 'none' }}` for L7's standalone view, or use a `{ create(container) }` factory for another basemap or your own AMap key.

The factory can return `{ instance, destroy }` asynchronously. When the component unmounts, it releases L7 and then calls `destroy` to release the basemap. The basemap and initial camera are read on mount. Pass a new React `key` to switch basemaps.

[Dot Map examples](/en/examples/maps/dot-map) · [Layered Map examples](/en/examples/maps/map-view)
