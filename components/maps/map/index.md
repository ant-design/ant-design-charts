# DotMap 点地图

`@ant-design/charts` 的地图组件基于 L7 3，需要浏览器支持 WebGL 2。`DotMap` 创建单个散点图层，`MapView` 渲染由 `layers` 声明的图层。两者可以使用同一套底图配置。

```tsx
import { DotMap } from '@ant-design/charts';

<DotMap
  data={[{ lng: 120.15, lat: 30.25, name: '西湖' }]}
  longitudeField="lng"
  latitudeField="lat"
  getRadius={8}
  containerStyle={{ height: 320 }}
/>;
```

使用经纬度表格时，`longitudeField` 和 `latitudeField` 指定列名。行数据会成为点要素的 `properties`，可供样式映射和 `onClick`、`onHover` 使用。传入点 GeoJSON 或其 URL 时，在 `data` 中提供即可。传入空表格或空的 GeoJSON 对象会清空点图层。

## 代码演示



**七普人口气泡图**

以部分省级地区的省会或首府定位，圆点大小表示常住人口。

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





**西湖经典景点**

在高德底图上标出断桥、三潭印月等景点，点击圆点查看名称。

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





**西湖游船示意图**

叠加游览水域、示意航线和码头，可开关航线图层。

```playground
import { MapView } from '@ant-design/charts';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';

// West Lake piers and an illustrative sightseeing route, in GCJ-02.
const piers = [
  { lng: 120.136071, lat: 30.25084 }, // 跨虹桥码头
  { lng: 120.143674, lat: 30.238665 }, // 三潭印月码头
  { lng: 120.142795, lat: 30.231918 }, // 花港码头
];

function collection(geometry) {
  return { type: 'FeatureCollection', features: [{ type: 'Feature', geometry }] };
}

const area = {
  id: 'area',
  type: 'polygon',
  data: collection({
    type: 'Polygon',
    coordinates: [
      [
        [120.136, 30.251],
        [120.145, 30.251],
        [120.153, 30.247],
        [120.15, 30.238],
        [120.144, 30.232],
        [120.14, 30.234],
        [120.137, 30.243],
        [120.136, 30.251],
      ],
    ],
  }),
  getFillColor: '#43b9bb',
  opacity: 0.22,
  zIndex: 0,
};

const route = {
  id: 'route',
  type: 'line',
  data: collection({
    type: 'LineString',
    coordinates: [
      [piers[0].lng, piers[0].lat],
      [120.139, 30.248],
      [120.143, 30.244],
      [piers[1].lng, piers[1].lat],
      [120.144, 30.235],
      [piers[2].lng, piers[2].lat],
    ],
  }),
  getColor: '#087f8c',
  getWidth: 4,
  zIndex: 1,
};

const points = {
  id: 'piers',
  type: 'point',
  data: piers,
  longitudeField: 'lng',
  latitudeField: 'lat',
  getFillColor: '#ee8b34',
  getRadius: 7,
  zIndex: 2,
};
const zh = document.documentElement.lang.startsWith('zh');

function Demo() {
  const [showRoute, setShowRoute] = useState(true);

  return (
    <div style={{ height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) auto', gap: 8 }}>
      <MapView
        layers={showRoute ? [area, route, points] : [area, points]}
        onReady={(map) =>
          map.fitBounds(
            [
              [120.129, 30.226],
              [120.159, 30.258],
            ],
            { padding: 20 },
          )
        }
        containerStyle={{ height: '100%' }}
      />
      <label style={{ fontSize: 13, justifySelf: 'start' }}>
        <input type="checkbox" checked={showRoute} onChange={(event) => setShowRoute(event.target.checked)} />{' '}
        {zh ? '显示游船路线' : 'Show boat route'}
      </label>
    </div>
  );
}

createRoot(document.getElementById('container')).render(<Demo />);
```



## 配置项

### DotMap

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 点数据。支持经纬度表格、点 GeoJSON、数据 URL、二进制数据或 L7 数据表。 | `readonly Row[]` \| `DataInput` | 必填 |
| `longitudeField` | 表格中的经度列名。传入表格时必填。 | `string` | - |
| `latitudeField` | 表格中的纬度列名。传入表格时必填。 | `string` | - |
| `getRadius` | 点的半径，单位为 CSS 像素。支持固定值、取值函数和字段映射。 | `AccessorValue<number>` | `5` |
| `getFillColor` | 点的填充色。支持十六进制颜色、RGBA、取值函数和字段映射。 | `AccessorValue<ColorValue>` | `'#3873d9'` |
| `opacity` | 图层透明度，取值为 0 到 1。 | `number` | `1` |
| `visible` | 是否显示点图层。 | `boolean` | `true` |
| `zIndex` | 图层叠放顺序，数值越大越靠上。 | `number` | `0` |
| `minVisibleZoom` | 点图层可见的最低缩放级别，含该级别。 | `number` | - |
| `maxVisibleZoom` | 点图层可见的最高缩放级别，含该级别。 | `number` | - |
| `pickable` | 是否参与要素拾取。设置点击或悬停回调时默认开启。 | `boolean` | 随回调设置 |
| `onClick` | 点击圆点时触发。通过 `info.properties` 读取原始行或 GeoJSON 属性。 | `(info: PickInfo) => void` | - |
| `onHover` | 悬停目标变化时触发。移出圆点时收到 `null`。 | `(info: PickInfo \| null) => void` | - |

`AccessorValue<T>` 支持常量、`({ properties, index }) => T` 和 `{ field, scale?, fallback? }`。例如 `getRadius={{ field: 'population', scale: { type: 'sqrt', range: [4, 15] } }}` 可按人口映射半径。`ColorValue` 可使用十六进制字符串或分量为 0 到 1 的 `[r, g, b, a]`。

### MapView

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `layers` | 按 `id` 同步的图层配置列表。点、线、面配置见[多图层](#多图层)。 | `readonly MapLayerConfig[]` | 必填 |

### 通用配置

以下属性适用于 `DotMap` 和 `MapView`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `map` | 底图与初始视角配置。参见[底图和实例](#底图和实例)。 | `StandaloneBasemap` \| `ExternalBasemap` | 高德底图 |
| `onReady` | 地图和初始图层就绪后调用一次，可用于设置视角。 | `(map: Map) => void` | - |
| `ref` | 通过 `ref.current.getMap()` 获取 L7 实例。就绪前返回 `null`。 | `React.Ref<MapViewRef>` | - |
| `containerStyle` | 外层容器的 CSS 样式。 | `React.CSSProperties` | 高度 `400px` |
| `containerAttributes` | 传给外层容器的 HTML 属性，如 `aria-label`。 | `Record<string, any>` | - |
| `className` | 外层容器的类名。 | `string` | - |
| `loading` | 手动显示加载状态，或提供加载样式。地图初始化时会自动显示加载状态。 | `boolean` \| `LoadingStyle` | `false` |
| `loadingTemplate` | 自定义加载内容。 | `React.ReactElement` | 内置加载动画 |
| `errorTemplate` | 自定义初始化或图层错误的展示内容。 | `(error: Error) => React.ReactNode` | 错误消息 |

## 多图层

`MapView` 的 `layers` 接收 L7 的图层配置。每个图层需要唯一的 `id` 和图层 `type`。`point` 图层也接受经纬度表格。组件按 ID 同步图层，使用 `zIndex` 控制叠放顺序。更新图层时保留地图实例和当前视角。

| 图层 `type` | 常用配置 |
| --- | --- |
| `point` | 经纬度表格可传 `longitudeField` 和 `latitudeField`。支持 `getRadius`、`getFillColor` 等 `DotMap` 图层选项。 |
| `line` | 使用线数据，通过 `getWidth` 和 `getColor` 设置线宽和颜色。 |
| `polygon` | 使用面数据，通过 `getFillColor` 和 `opacity` 设置填充和透明度。 |

## 底图和实例

省略 `map` 时，组件会用内置的浏览器示例 Key 加载高德底图。高德使用 GCJ-02 坐标。可以传 `map={{ type: 'none' }}` 启用 L7 无底图视图，也可以用 `{ create(container) }` 工厂接入其他底图或使用自己的高德 Key。

工厂可以异步返回 `{ instance, destroy }`，组件卸载时先释放 L7，再调用 `destroy` 释放底图。底图和初始相机在挂载时读取。切换底图可以给组件传新的 React `key`。

[散点地图示例](/examples/maps/dot-map) · [多图层地图示例](/examples/maps/map-view)
