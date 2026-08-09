---
title: Webpack 与 Rspack
description: 理解 Webpack/Rspack 的 Module Rule、Plugin、Chunk、缓存与兼容迁移边界
---

# Webpack 与 Rspack

Webpack 以配置化 Module Graph、Loader 与 Plugin 生态服务复杂应用；Rspack 追求兼容其常用配置与生态，同时以 Rust 实现改善构建性能。兼容并不等于零验证迁移。

## 配置模型

- Loader 将特定资源转换为 JavaScript Module 或可处理 Asset；顺序、匹配范围和缓存会改变输出。
- Plugin 介入 Compiler 生命周期，适合优化、资源生成和外部集成；Plugin 行为和 Hook 兼容性是升级/迁移高风险区。
- Entry、Output、SplitChunks、Runtime Chunk 与 `import()` 共同形成 Chunk Strategy；不要只以 Chunk 个数衡量加载性能。
- Filesystem/Remote Cache 能缩短重复构建，但配置、环境、Loader/Plugin 版本必须进入 Cache Key。

## Demo：最小资源 Rule

```js
export default {
  module: { rules: [{ test: /\.svg$/, type: 'asset/resource' }] },
  output: { clean: true },
};
```

构建后检查 SVG 是否按预期输出 URL 与文件，并在目标部署路径测试 Asset Base URL。迁移到 Rspack 前用代表性项目跑 Build、Dev、HMR、SSR 与分析工具。

## 相关知识

- [构建流水线与模块图](./01-构建流水线与模块图.md)
- [Source Map 与构建诊断](./08-SourceMap与构建诊断.md)

## 参考资料

- [Webpack · Concepts](https://webpack.js.org/concepts/)：查询 Loader、Plugin、Entry、Output 和 Code Splitting。
- [Rspack · Migration](https://rspack.dev/guide/migration/webpack)：评估 Webpack 配置和 Plugin 的兼容迁移。
