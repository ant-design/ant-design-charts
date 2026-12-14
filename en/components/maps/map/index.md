# DotMap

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



**Population bubbles from the 2020 census**

Place selected provincial records at their capitals and size bubbles by resident population.

```playground
import { DotMap } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Selected provincial records from the 2020 census, placed at their capitals.
// https://www.stats.gov.cn/sj/zxfb/202302/t20230203_1901083.html
const provinces = [
  ['新疆', 'Xinjiang', 87.62, 43.82, 25852345],
  ['西藏', 'Tibet', 91.12, 29.65, 3648100],
  ['青海', 'Qinghai', 101.78, 36.62, 5923957],
  ['四川', 'Sichuan', 104.07, 30.57, 83674866],
  ['云南', 'Yunnan', 102.83, 24.88, 47209277],
  ['内蒙古', 'Inner Mongolia', 111.75, 40.84, 24049155],
  ['黑龙江', 'Heilongjiang', 126.53, 45.8, 31850088],
  ['辽宁', 'Liaoning', 123.43, 41.81, 42591407],
  ['北京', 'Beijing', 116.41, 39.9, 21893095],
  ['山东', 'Shandong', 117.12, 36.65, 101527453],
  ['河南', 'Henan', 113.63, 34.75, 99365519],
  ['陕西', 'Shaanxi', 108.94, 34.34, 39528999],
  ['湖北', 'Hubei', 114.31, 30.59, 57752557],
  ['江苏', 'Jiangsu', 118.8, 32.06, 84748016],
  ['浙江', 'Zhejiang', 120.21, 30.25, 64567588],
  ['福建', 'Fujian', 119.3, 26.08, 41540086],
  ['广东', 'Guangdong', 113.26, 23.13, 126012510],
  ['广西', 'Guangxi', 108.37, 22.82, 50126804],
  ['海南', 'Hainan', 110.2, 20.05, 10081232],
].map(([name, nameEn, longitude, latitude, population]) => ({ name, nameEn, longitude, latitude, population }));

const zh = document.documentElement.lang.startsWith('zh');
const formatter = new Intl.NumberFormat(zh ? 'zh-CN' : 'en');

function Demo() {
  const [selected, setSelected] = useState();

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <DotMap
        data={provinces}
        longitudeField="longitude"
        latitudeField="latitude"
        getRadius={{ field: 'population', scale: { type: 'sqrt', range: [4, 15] } }}
        getFillColor="#7252c7"
        opacity={0.76}
        onReady={(map) =>
          map.fitBounds(
            [
              [84, 18],
              [130, 49],
            ],
            { padding: 20 },
          )
        }
        onClick={({ properties }) => setSelected(properties)}
        containerStyle={{ height: '100%' }}
      />
      <span aria-live="polite" style={{ fontSize: 13 }}>
        {selected
          ? `${zh ? selected.name : selected.nameEn} · ${formatter.format(selected.population)} ${zh ? '人' : 'people'}`
          : zh
          ? '点越大，常住人口越多'
          : 'Larger bubbles represent more residents'}
      </span>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
```





**West Lake landmarks**

Plot landmarks such as Broken Bridge and Three Pools Mirroring the Moon on AMap.

```playground
import { DotMap } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// Selected West Lake landmarks. Coordinates are in GCJ-02.
const landmarks = [
  [120.151347, 30.258151, '断桥残雪', 'Broken Bridge'],
  [120.14621, 30.252038, '平湖秋月', 'Autumn Moon over the Calm Lake'],
  [120.133333, 30.249287, '曲院风荷', 'Lotus in the Breeze'],
  [120.145369, 30.238845, '三潭印月', 'Three Pools Mirroring the Moon'],
  [120.148835, 30.231725, '雷峰夕照', 'Leifeng Pagoda'],
  [120.156326, 30.240389, '柳浪闻莺', 'Orioles Singing in the Willows'],
];

const data = {
  type: 'FeatureCollection',
  features: landmarks.map(([lng, lat, name, nameEn]) => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [lng, lat] },
    properties: { name, nameEn },
  })),
};
const zh = document.documentElement.lang.startsWith('zh');

function Demo() {
  const [selected, setSelected] = useState();

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <DotMap
        data={data}
        getRadius={8}
        getFillColor="#087f8c"
        onReady={(map) =>
          map.fitBounds(
            [
              [120.127, 30.226],
              [120.162, 30.263],
            ],
            { padding: 20 },
          )
        }
        onClick={({ properties }) => setSelected(properties?.[zh ? 'name' : 'nameEn'])}
        containerStyle={{ height: '100%' }}
      />
      <span aria-live="polite" style={{ fontSize: 13 }}>
        {selected ?? (zh ? '点击圆点查看景点名称' : 'Select a point to see the landmark name')}
      </span>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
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
