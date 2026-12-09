---
category: Components
type: Map
title: 地图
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

## 多图层

`MapView` 的 `layers` 接收 L7 的图层配置。每个图层需要唯一的 `id` 和图层 `type`。`point` 图层也接受经纬度表格。组件按 ID 同步图层，使用 `zIndex` 控制叠放顺序。更新图层时保留地图实例和当前视角。

## 底图和实例

省略 `map` 时，组件会用内置的浏览器示例 Key 加载高德底图。高德使用 GCJ-02 坐标。可以传 `map={{ type: 'none' }}` 启用 L7 无底图视图，也可以用 `{ create(container) }` 工厂接入其他底图或使用自己的高德 Key。

工厂可以异步返回 `{ instance, destroy }`，组件卸载时先释放 L7，再调用 `destroy` 释放底图。底图和初始相机在挂载时读取。切换底图可以给组件传新的 React `key`。

`onReady(map)` 在地图和初始图层就绪后调用一次。也可通过 `ref.current.getMap()` 读取 L7 实例。两个组件都支持 `containerStyle`、`className`、`containerAttributes`、`loading`、`loadingTemplate` 和 `errorTemplate`。

[散点地图示例](/examples/maps/dot-map) · [多图层地图示例](/examples/maps/map-view)
