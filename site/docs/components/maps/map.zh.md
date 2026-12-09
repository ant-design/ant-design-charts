---
category: Components
type: Map
title: DotMap 点地图
order: 1
---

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

```playground path="/maps/dot-map/demo/table.js"
```

```playground path="/maps/dot-map/demo/amap.js"
```

```playground path="/maps/map-view/demo/delivery-layers.js"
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
