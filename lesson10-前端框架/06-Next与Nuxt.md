---
title: Next.js 与 Nuxt
description: 理解元框架的 Route Convention、Rendering Mode、Server/Client Boundary 与部署约束
---

# Next.js 与 Nuxt

Next.js 和 Nuxt 将路由、构建、渲染、数据加载和部署约定整合为元框架；采用它们意味着接受一套 Server/Client 边界和运行时约束。

## 渲染与边界

- CSR、SSR、SSG、ISR/增量再生成和 Streaming 是不同的生成、缓存和请求时机，不是可以随意叠加的性能标签。
- Server 侧能访问 Secret、Database 或文件系统，Client 侧能访问 DOM 和交互 API；跨边界传递的数据需可序列化且最小化。
- Route Convention、Nested Layout、Loader/Handler、Error/Loading UI 让页面结构可预测，但业务权限和数据校验仍必须在服务端执行。
- Cache、Revalidation、Dynamic Rendering 与 CDN 行为依赖框架版本、部署 Adapter 和请求特征；上线前以目标平台实测。

## Demo：将 Secret 保持在 Server 边界

```ts
// server-only.ts
export async function getUser(id: string) {
  const response = await fetch(`${process.env.API_URL}/users/${id}`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });
  return response.json();
}
```

只从 Server Route/Component 调用它；不要把含 `API_TOKEN` 的 Module Import 到 Client Bundle，也不要仅依赖环境变量前缀判断安全。

## 相关知识

- [React 生态](./02-React生态.md)
- [路由、表单与数据加载](./05-路由表单与数据加载.md)

## 参考资料

- [Next.js · Rendering](https://nextjs.org/docs/app/getting-started/fetching-data)：了解 App Router 的数据获取和渲染边界。
- [Nuxt · Rendering Modes](https://nuxt.com/docs/guide/concepts/rendering)：理解 Nuxt 的 Universal、Client 与 Hybrid Rendering。
