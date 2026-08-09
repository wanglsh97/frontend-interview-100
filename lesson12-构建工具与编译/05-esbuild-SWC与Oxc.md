---
title: esbuild、SWC 与 Oxc
description: 比较高性能 Parser、Transformer、Minifier 与 Bundler 能力的职责边界
---

# esbuild、SWC 与 Oxc

esbuild、SWC、Oxc 通过 Go/Rust 等实现加快 Parse、Transform 和 Minify；工具速度不能替代对语义、Plugin、Source Map 和目标产物的验证。

## 能力边界

- esbuild 同时提供 Transform、Bundle、Minify 和 Dev Server 相关能力，适合快速工具链与嵌入式构建，但不必覆盖所有成熟 Bundler Plugin 功能。
- SWC 专注高性能编译转换，在许多框架/工具中作为底层 Transformer；配置、Helper、Decorator 与 Source Map 需要与目标生态匹配。
- Oxc 提供 Parser、Linter、Formatter、Transformer 等构件，具体集成能力与稳定性依产品版本而变，应按官方 Compatibility 文档验证。
- 采用新底层工具前，比较真实项目的构建时间、HMR、Type/Decorator、CSS/Asset、Source Map、Plugin 与 CI 可复现性。

## Demo：最小语法转换

```sh
npx esbuild src/index.ts --bundle --format=esm --target=es2020 --outfile=dist/index.js
```

检查生成文件与 Source Map、运行时目标和第三方依赖是否符合预期。`target` 只转换已支持的语法，缺失的 Web API 仍需要 Polyfill 或 Fallback 策略。

## 相关知识

- [Babel 与兼容性](./06-Babel与兼容性.md)
- [Source Map 与构建诊断](./08-SourceMap与构建诊断.md)

## 参考资料

- [esbuild](https://esbuild.github.io/)：查询 Transform、Bundle、Target 与 API。
- [SWC](https://swc.rs/docs/getting-started)：了解 SWC 的编译转换能力。
- [Oxc](https://oxc.rs/docs/guide/usage)：了解 Oxc 工具链组成与使用范围。
