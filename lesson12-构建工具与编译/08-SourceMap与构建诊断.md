---
title: Source Map 与构建诊断
description: 用 Source Map、Bundle Analyzer、构建 Trace 和可复现输入定位调试、体积与构建性能问题
---

# Source Map 与构建诊断

Source Map 将构建产物位置映射回源码，Bundle/Build Diagnosis 则解释“为什么输出变大或变慢”；二者都需要与发布 Artifact 版本对应。

## 诊断路径

- Production Source Map 让错误堆栈和 DevTools 回到源码，但可能暴露源码、路径或内部模块；按威胁模型选择公开、受控上传或禁用策略。
- Bundle Analyzer 显示 Module/Chunk 组成，先定位实际增加来源，再判断是重复 Dependency、错误 Entry、Side Effect、Asset 或 Source Map 体积。
- Build Trace/Profiling 用于识别慢 Resolve、Transform、Type Check、Plugin、I/O 和 Cache Miss；优化前后用相同输入和环境比较。
- Artifact 应记录 Commit、构建配置、工具版本和 Source Map 上传版本，避免错误报告映射到错误源码。

## Demo：检查 Source Map 产物

```sh
npm run build
find dist -name '*.map' -maxdepth 3
```

在 Staging 打开 DevTools 验证断点和错误位置是否回到正确源码，再检查部署策略是否意外公开 Map 文件。删除 Map 只能降低暴露面，不能替代 Secret 管理。

## 相关知识

- [构建流水线与模块图](./01-构建流水线与模块图.md)
- [DevTools 与浏览器调试](../lesson06-浏览器与WebAPI/08-DevTools与浏览器调试.md)

## 参考资料

- [Chrome DevTools · Source maps](https://developer.chrome.com/docs/devtools/javascript/source-maps)：了解浏览器如何加载和使用 Source Map。
- [Webpack · Build Performance](https://webpack.js.org/guides/build-performance/)：定位缓存、Loader/Plugin 与构建耗时。
