---
title: Babel 与兼容性
description: 用 Target、Syntax Transform、Polyfill、Browserslist 与测试建立真实的兼容策略
---

# Babel 与兼容性

Babel 主要转换 JavaScript Syntax；Syntax 能被降级不代表目标环境已经具备对应 Web API 或运行时语义。

## 兼容性模型

- `@babel/preset-env` 根据 Target 选择 Transform，Target 通常来自 Browserslist 或构建配置；目标应以真实用户环境和支持策略为准。
- Polyfill 为缺失 Built-in/API 提供实现，可能增加 Bundle、污染 Global 或与 Library 场景冲突；应用和 Library 的策略不同。
- JSX Transform、Decorator、Proposal Syntax 与 TypeScript Transform 都需要明确语义版本和 Runtime 支持，不能只因编译通过就认为可上线。
- Modern/legacy 差异构建、Feature Detection 和 Progressive Enhancement 可减少不必要的兼容成本，但需要测试两条交付路径。

## Demo：声明浏览器目标

```json
{
  "browserslist": ["> 0.5%", "last 2 versions", "not dead"]
}
```

运行构建后检查产物差异，并在目标浏览器或自动化矩阵验证。若代码依赖 `fetch`、`URL` 等 API，仍需单独确认其支持或提供 Polyfill/Fallback。

## 相关知识

- [esbuild、SWC 与 Oxc](./05-esbuild-SWC与Oxc.md)
- [Tree Shaking 与代码分割](./07-TreeShaking与代码分割.md)

## 参考资料

- [Babel · preset-env](https://babel.dev/docs/babel-preset-env)：理解 Target、Transform 和 Polyfill 选项。
- [Browserslist](https://browsersl.ist/)：检查查询对应的目标浏览器集合。
