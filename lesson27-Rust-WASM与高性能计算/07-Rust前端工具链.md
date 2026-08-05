---
title: Rust 前端工具链
description: 认识 Rust 在 Bundler、Compiler、Linter 与开发工具中的定位和升级边界
---

# Rust 前端工具链

Rust 常被用于构建高性能前端工具，但工具本身的正确性、插件兼容、配置迁移和 Debuggability 比基准分数更直接影响团队效率。

## 核心知识

- Bundler、Transformer、Parser、Linter 与 Formatter 可从 Rust 获得并行和内存安全优势，但仍需遵守 JavaScript/TypeScript/CSS 的语言语义。
- 选择工具时比较 Ecosystem Plugin、Source Map、Watch Mode、Cache、Monorepo、CI、错误信息与迁移成本，不只比较 Cold Build。
- 编译器升级可能改变 Target、Tree Shaking、Polyfill 和 Module Resolution；建立代表性 Fixture、Snapshot 与生产 Smoke Test。
- 将工具封装在稳定 CLI/配置契约后再替换内部实现，避免业务仓库耦合具体编译器私有行为。

## Demo：基准对比记录

```text
fixture: 真实生产依赖图
metrics: cold build / incremental / memory / source map / test pass rate
```

在相同硬件和 Cache 条件运行多轮，并记录失败的 Plugin 或产物差异；禁止用单次空项目基准决定全仓迁移。

## 参考资料

- [SWC Documentation](https://swc.rs/docs)：了解 Rust 编写的 JavaScript/TypeScript Compiler。
- [oxc](https://oxc.rs/docs)：了解 Rust 前端工具链项目的范围与成熟度。
