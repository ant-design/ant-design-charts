# 代码贡献规范

有任何疑问，欢迎提交 [issue](https://github.com/ant-design/ant-design-charts/issues) 或 [PR](https://github.com/ant-design/ant-design-charts/pulls)!

## 开发

如果你有仓库的开发者权限，而且希望贡献代码，那么你可以创建分支修改代码提交 PR，AntV 开发团队会 review 代码合并到主干。

### 提交 Pull Request

请使用 Node.js 24 和 pnpm 11.1.3，与文档站部署环境保持一致。

```bash
git clone https://github.com/ant-design/ant-design-charts.git
cd ant-design-charts
git switch -c my-change
pnpm install
```

在仓库根目录运行 `pnpm start` 构建并预览文档站，无需先构建组件包。修改文档后重新运行 `pnpm build:site` 生成产物。调试统计图或关系图时，可分别运行 `pnpm dev:plots` 和 `pnpm dev:graphs`。

提交后就可以在 [Ant Design Charts](https://github.com/ant-design/ant-design-charts/pulls) 创建 Pull Request 了。

由于谁也无法保证过了多久之后还记得多少，为了后期回溯历史的方便，请在提交 MR 时确保提供了以下信息。

1. 需求点（一般关联 issue 或者注释都算）
2. 升级原因（不同于 issue，可以简要描述下为什么要处理）
3. 框架测试点（可以关联到测试文件，不用详细描述，关键点即可）
4. 关注点（针对用户而言，可以没有，一般是不兼容更新等，需要额外提示）

### 测试

从仓库根目录运行 `pnpm test`，通过 Vitest 执行各包 `tests/` 目录下的单测。也可用 `pnpm test packages/plots` 单独测试某个包。改动公共工具包时，请运行全部单测。

涉及关系图渲染或交互时，先用 `pnpm exec playwright install chromium` 安装浏览器，再运行 `pnpm test:e2e`。涉及文档站时，运行 `pnpm --filter @ant-design/charts-site check` 和 `pnpm build:site`。

### 代码风格

运行 `pnpm lint` 检查代码风格。部分包会自动修复或格式化文件，提交前请检查 `git diff`。

### Commit 提交规范

提交消息遵循以下格式，便于阅读提交历史。

```xml
<type>(<scope>): <subject>
<BLANK LINE>
<body>
<BLANK LINE>
<footer>
```

（1）type

提交 commit 的类型，包括以下几种

- feat: 新功能
- fix: 修复问题
- docs: 修改文档
- style: 修改代码格式，不影响代码逻辑
- refactor: 重构代码，理论上不影响现有功能
- perf: 提升性能
- test: 增加修改测试用例
- chore: 修改工具相关（包括但不限于文档、代码生成等）
- deps: 升级依赖

（2）scope

修改文件的范围

（3）subject

用一句话清楚的描述这次提交做了什么

（4）body

补充 subject，适当增加原因、目的等相关因素，也可不写。

（5）footer

- **当有非兼容修改(Breaking Change)时必须在这里描述清楚**
- 关联相关 issue，如 `Closes #1, Closes #2, #3`

示例

```
fix($compile): [BREAKING_CHANGE] couple of unit tests for IE9
Older IEs serialize html uppercased, but IE9 does not...
Would be better to expect case insensitive, unfortunately jasmine does
not allow to user regexps for throw expectations.
Document change on ant-design/ant-design-charts#12
Closes #392
BREAKING CHANGE:
  Breaks foo.bar api, foo.baz should be used instead
```

## 发布管理

维护者在发布前更新受影响包的版本和 `CHANGELOG.md`。废弃公开 API 时，请注明替代用法，并遵守语义化版本的兼容要求。

合并到 `master` 不会自动发布 npm 包。需要从主干发包时，维护者先运行 `pnpm build` 验证产物，再使用 `pnpm run publish`。普通贡献不需要发布到 npm。

## 提交 issue

- 确定 issue 的类型。
- 避免提交重复的 issue，在提交之前搜索现有的 issue。
- 在标签、标题或内容中体现明确的意图。

随后 AntV 负责人会确认 issue 意图，更新合适的标签，关联 milestone，指派开发者。
