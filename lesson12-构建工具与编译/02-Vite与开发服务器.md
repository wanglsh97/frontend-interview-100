---
title: Vite 与开发服务器
description: 理解 Native ESM 开发、Dependency Pre-bundle、HMR 与生产构建之间的差异
---

# Vite 与开发服务器

Vite 开发服务器利用浏览器 Native ESM 按需提供源模块，并为依赖预构建和 HMR 提供优化；生产环境仍需要以目标平台验证构建产物。

## 开发与生产差异

- 开发时浏览器按 Import 请求模块，Server 按需 Transform；首次加载与模块数量、网络、Cache 和预构建状态有关。
- Dependency Pre-bundle 处理 CommonJS/UMD 依赖和大量小 Module，减少开发期请求与兼容问题；变更依赖或配置时可能需要重建 Cache。
- HMR 尝试局部替换 Module，能否保留 State 由框架和模块边界决定；Side Effect、全局单例和错误清理会使热更新与冷启动不同。
- `vite build` 默认使用生产 Rollup Pipeline；Dev Server 正常不代表 Production Chunk、Asset URL、SSR 或目标浏览器一定正确。

## Demo：观察 HMR 边界

```js
if (import.meta.hot) {
  import.meta.hot.accept((module) => {
    console.log('updated', module);
  });
  import.meta.hot.dispose(() => console.log('cleanup before replace'));
}
```

在 Vite Dev Server 修改当前 Module，观察 accept/dispose。生产代码不能依赖 `import.meta.hot`；全局资源仍需在真正卸载路径释放。

## 相关知识

- [构建流水线与模块图](./01-构建流水线与模块图.md)
- [Tree Shaking 与代码分割](./07-TreeShaking与代码分割.md)

## 参考资料

- [Vite · Why Vite](https://vite.dev/guide/why)：理解开发 Native ESM 与依赖预构建动机。
- [Vite · HMR API](https://vite.dev/guide/api-hmr)：查询 `import.meta.hot` 的接受和清理语义。
