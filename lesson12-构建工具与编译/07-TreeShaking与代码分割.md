---
title: Tree Shaking 与代码分割
description: 用静态 ESM、Side Effect Contract、Dynamic Import 与 Chunk 策略优化真实加载路径
---

# Tree Shaking 与代码分割

Tree Shaking 删除可证明未使用且无副作用的代码，Code Splitting 延迟非关键 Chunk；二者都依赖模块语义、构建配置和实际网络路径。

## 优化边界

- 静态 ESM Export 更易分析；`eval`、动态 Property Access、CommonJS 和不透明 Side Effect 会限制消除能力。
- `package.json` 的 `sideEffects` 是对 Bundler 的正确性承诺，错误标注 `false` 可能删除 CSS Import、Polyfill 或注册逻辑，造成生产功能缺失。
- `import()` 形成延迟加载边界，适合 Route、重型编辑器、图表等非关键功能；每个小组件都拆 Chunk 会增加请求、调度和 Cache 复杂度。
- 优化应同时观察 Initial JS、Critical Path、Chunk Cache、Long Task 和真实用户指标，而不是只看单个 Bundle 总大小。

## Demo：按功能加载

```js
async function openChart() {
  const { renderChart } = await import('./chart.js');
  return renderChart(document.querySelector('#chart'));
}
```

在 Network 面板确认 `chart.js` 只在触发操作后请求，并为加载失败提供 Error UI。若 Chart 是首屏核心内容，延迟加载反而可能损害体验。

## 相关知识

- [构建流水线与模块图](./01-构建流水线与模块图.md)
- [Web 性能](../lesson15-Web性能/index.md)

## 参考资料

- [Webpack · Tree Shaking](https://webpack.js.org/guides/tree-shaking/)：理解 `sideEffects` 与静态分析。
- [web.dev · Code splitting](https://web.dev/articles/code-splitting-suspense)：评估动态加载的用户体验边界。
