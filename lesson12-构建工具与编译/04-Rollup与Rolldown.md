---
title: Rollup 与 Rolldown
description: 用 Rollup/Rolldown 的 ESM Graph、External、Output Format 与 Plugin 模型构建 Library
---

# Rollup 与 Rolldown

Rollup 以 ESM Graph 和静态优化擅长 Library 打包；Rolldown 面向兼容 Rollup/Vite 生态的高性能实现。两者都要求先定义消费者需要的入口与运行时格式。

## Library 构建边界

- `external` 将 Dependency 留给消费者解析，适合 React 等 Peer Dependency；误把运行时依赖 External 会造成消费者找不到 Module。
- `output.format`（如 `es`、`cjs`）决定产物加载方式；Type Declaration、`exports` 和目标 Runtime 要与产物格式匹配。
- Tree Shaking 依赖静态 ESM、可分析 Side Effect 和正确 Package Metadata；Bundler 无法安全删除未知全局副作用。
- Plugin 应聚焦 Resolve/Transform/Emit 某一职责；迁移到新实现前验证 Plugin Hook、Asset、Source Map 和 Output 语义。

## Demo：Library External

```js
export default {
  input: 'src/index.ts',
  external: ['react'],
  output: [{ file: 'dist/index.js', format: 'es' }],
};
```

检查输出中没有打包 React，并在干净消费者中安装 Peer Dependency 后运行。若 Library 需要私有运行时依赖，则应放入 `dependencies` 而非一律 External。

## 相关知识

- [包发布与库设计](../lesson09-模块与包管理/06-包发布与库设计.md)
- [Tree Shaking 与代码分割](./07-TreeShaking与代码分割.md)

## 参考资料

- [Rollup · Configuration Options](https://rollupjs.org/configuration-options/)：查询 `external`、`output` 与 Plugin 配置。
- [Rolldown](https://rolldown.rs/)：了解 Rolldown 的定位和生态兼容方向。
