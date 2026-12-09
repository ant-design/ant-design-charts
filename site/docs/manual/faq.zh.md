---
title: FAQ
order: 8
---

## FAQ

以下整理了一些 Ant Design Charts 社区常见的问题和官方答复。

### 1、Object(...) is not a function

<img src="https://gw.alipayobjects.com/mdn/rms_d314dd/afts/img/A*GnrEQZUVa5AAAAAAAAAAAAAAARQnAQ" alt="示例" />

可能原因：

- React 版本过低，不支持 hooks 引起的，升级到 16.8.4 版本或最新版本即可。
- 使用了 2.x 版本的 ant-design-pro ，导致底层依赖冲突，建议升级 pro 到最新版本。
- 使用了 BizCharts 依赖冲突。


### 2、打包文件过大，如何按需加载

从 `@ant-design/charts` 按名称导入组件。生产构建时保留 ES Module 的 `import` / `export` 语法，让打包工具通过 tree shaking 去掉未使用的导出。

```tsx
import { Line } from '@ant-design/charts';
```

### 3、为什么图表一直重绘

由于 react 机制，默认情况下只要父组件有状态更新，子组件都会重新渲染，导致图表再次重绘。可参考[示例](https://codesandbox.io/s/pedantic-lucy-tylzl?file=/App.tsx)

### 4、IE 兼容

参考 [ChartsIE](https://github.com/lxfu1/charts-ie)

### 更多问题

请到 [GitHub issues](https://github.com/ant-design/ant-design-charts/issues) 进行反馈，搜索是否有类似问题。我们会尽快响应和相应改进这篇文档。
