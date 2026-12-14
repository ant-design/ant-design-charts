---
category: Components
type: Map
title: DotMap
order: 1
---

`DotMap` in `@ant-design/charts` uses L7 3 to render points on a map and requires WebGL 2.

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

### Map and container options

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| `map` | Basemap and initial camera. See [Basemap and instance](#basemap-and-instance). | `AMapBasemap` \| `StandaloneBasemap` \| `ExternalBasemap` | AMap |
| `onReady` | Runs once when the map and initial layers are ready. Use it to set the camera. | `(map: Map) => void` | - |
| `ref` | Access the L7 instance through `ref.current.getMap()`. Returns `null` before initialization. | `React.Ref<DotMapRef>` | - |
| `containerStyle` | CSS styles for the outer container. | `React.CSSProperties` | Height of `400px` |
| `containerAttributes` | HTML attributes for the outer container, such as `aria-label`. | `Record<string, any>` | - |
| `className` | CSS class name for the outer container. | `string` | - |
| `loading` | Shows a loading indicator or configures its styles. The indicator also appears during map initialization. | `boolean` \| `LoadingStyle` | `false` |
| `loadingTemplate` | Custom loading content. | `React.ReactElement` | Built-in spinner |
| `errorTemplate` | Custom content for initialization or layer errors. | `(error: Error) => React.ReactNode` | Error message |

## Basemap and instance

When `map` is omitted, the component loads the AMap basemap with the built-in browser demo key. Pass `map={{ type: 'amap', token: 'YOUR_AMAP_KEY' }}` to use your own AMap Web JS API key. Set `window._AMapSecurityConfig` before the SDK first loads if required; use `serviceHost` with a backend proxy in production. The SDK is shared across the page, so remounting the component does not switch the key of an already loaded SDK.

`AMapBasemap` extends `AMap.MapOptions`. Except for `type` and `token`, options such as `center`, `zoom`, `pitch`, and `mapStyle` are passed to the AMap constructor on mount. For example, use `map={{ type: 'amap', token: 'YOUR_AMAP_KEY', center: [120.1551, 30.2741], zoom: 14 }}`.

AMap uses GCJ-02 coordinates. Pass `map={{ type: 'none' }}` for L7's standalone view, or use a `{ create(container) }` factory for another basemap.

The factory can return `{ instance, destroy }` asynchronously. When the component unmounts, it releases L7 and then calls `destroy` to release the basemap. The basemap and initial camera are read on mount. Pass a new React `key` to switch basemaps.

[Dot Map examples](/en/examples/maps/dot-map)
