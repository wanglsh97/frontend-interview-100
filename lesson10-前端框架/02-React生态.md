---
title: React 生态
description: 用 Function Component、Hooks、状态身份、Concurrent Rendering 与 Server/Client Boundary 组织 React 应用
---

# React 生态

React 的核心是以 Component Tree 声明 UI；Hook 让 Function Component 使用 State、Context 和 Effect，但依赖数组不是“性能开关”。

## 核心边界

- Hook 必须在 Component 或 Custom Hook 顶层按稳定顺序调用；State 与 Component 在 Tree 中的位置和 Key 共同决定身份。
- `useEffect` 用于同步外部系统（订阅、网络、DOM API），不是根据 Props 计算 UI 的默认位置；Effect 应处理 Cleanup 与竞态。
- React 的 Concurrent Rendering 允许可中断和优先级调度，Render 可能重复执行，因此 Render 必须 Pure。
- Server Components、Server Rendering 与 Client Component 有不同执行位置和可用 API；不要把 Secret 或 Node-only Module 导入 Client Boundary。

## Demo：Effect Cleanup 与请求竞态

```jsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/search?q=${query}`, { signal: controller.signal })
    .then((response) => { if (!response.ok) throw new Error(`HTTP ${response.status}`); return response.json(); })
    .then(setResults)
    .catch((error) => { if (error.name !== 'AbortError') setError(error); });
  return () => controller.abort();
}, [query]);
```

快速改变 `query`，旧请求会被取消；仍需由 Server 验证输入与权限。不要仅靠客户端取消保证结果顺序。

## 相关知识

- [框架共同模型](./01-框架共同模型.md)
- [Next.js 与 Nuxt](./06-Next与Nuxt.md)

## 参考资料

- [React · Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks)：理解 Hook 调用顺序约束。
- [React · Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects)：判断何时需要 Effect 与 Cleanup。
