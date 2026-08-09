---
title: 模块解析与 Package Exports
description: 用 Specifier、exports、imports 和条件入口定义稳定、可预测的 Package API
---

# 模块解析与 Package Exports

Module Resolution 把 Import Specifier 映射到实际资源；它由 Runtime 和 Package 配置共同决定，不是 TypeScript 或 Bundler 单独定义的规则。

## Package API 边界

- Bare Specifier（如 `pkg`）由 Package Resolution 处理，Relative Specifier 由当前 Module URL 解析；浏览器还可用 Import Map 映射 Bare Specifier。
- `exports` 定义 Package 可公开的 Subpath 和条件入口，能阻止消费者依赖未承诺的内部文件。
- 条件（如 `import`、`require`、`node`、`browser`）应指向语义兼容的产物；条件顺序和消费者条件会影响实际入口。
- `types` 常作为 TypeScript 工具链的条件入口；Node.js 会忽略未知条件并继续选择可识别的运行时条件，因此 Type Declaration 与 JavaScript 入口都要独立验证。
- `imports` 仅供 Package 内部的 `#alias` 使用，不是对外公共 API；不要用它替代跨 Package 的清晰依赖。

## Demo：显式公开入口

```json
{
  "name": "@acme/math",
  "type": "module",
  "exports": {
    ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" },
    "./format": { "types": "./dist/format.d.ts", "import": "./dist/format.js" }
  }
}
```

消费者只能 Import `@acme/math` 或 `@acme/math/format`。发布前用实际 Node.js、Bundler 和 TypeScript 版本测试入口，而不是只验证本仓库路径。

## 相关知识

- [ESM 与 CommonJS](./01-ESM与CommonJS.md)
- [包发布与库设计](./06-包发布与库设计.md)

## 参考资料

- [Node.js · Packages](https://nodejs.org/api/packages.html)：查询 `exports`、`imports` 和 Conditional Exports。
- [Import Maps](https://wicg.github.io/import-maps/)：了解浏览器 Import Map 的解析模型。
