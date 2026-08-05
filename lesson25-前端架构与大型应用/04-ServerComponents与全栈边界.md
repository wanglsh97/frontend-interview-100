---
title: Server Components 与全栈边界
description: 理解 React Server Components 的组件执行位置、数据访问与 Client Boundary
---

# Server Components 与全栈边界

React Server Components 是 React 生态中的服务端组件模型，不是通用 SSR 同义词；其价值在于让部分组件在服务器执行并避免进入 Client Bundle。

## 核心知识

- Server Component 可在服务器读取数据和使用 Server-only 依赖，输出序列化后的 UI 描述；它不能使用浏览器事件、State 或 Effect。
- 标注 `'use client'` 的文件及其依赖进入 Client Boundary；边界应尽量靠近交互叶子节点，避免把整个页面意外打入 Client Bundle。
- Server Action、Route Handler 与 API 的授权、校验、CSRF、缓存和错误模型仍需显式设计，不能因调用看似“本地函数”而绕过安全边界。
- RSC、SSR、Streaming 和框架 Cache 的行为由集成框架决定；升级前应核验其稳定性、部署 Runtime 与失效策略。

## Demo：缩小 Client Boundary

```tsx
// SearchBox.tsx
'use client';
export function SearchBox() { /* useState + event handler */ }

// ProductPage.tsx 默认 Server Component
export default async function ProductPage() { return <SearchBox />; }
```

使用框架的 Bundle Analyzer 检查交互组件之外的依赖没有进入 Client Bundle，并测试 Server 端授权失败和 Cache Invalidation。

## 参考资料

- [React：Server Components](https://react.dev/reference/rsc/server-components)：理解 Server Component 与 Client Component 的能力边界。
- [React：`use client`](https://react.dev/reference/rsc/use-client)：核对 Client Boundary 的依赖传播规则。
