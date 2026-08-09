---
title: PWA 与可安装 Web
description: 用 Web App Manifest、Service Worker 与渐进增强构建可安装、可离线的 Web 体验
---

# PWA 与可安装 Web

PWA 是一组增强 Web 能力的交付方式，不是独立运行时；页面在不支持安装或离线能力时也应保持可用。

## 核心知识

- Web App Manifest 提供名称、图标、启动路径和 Display Mode；安装资格与展示由浏览器和平台决定，不能把安装提示当成必然行为。
- Service Worker 只能在 Secure Context 中注册（`localhost` 是本地开发例外），它拦截请求并管理 Cache；其生命周期独立于页面，更新、激活和旧 Cache 清理必须显式设计。
- Offline First 只适合能定义离线语义的资源与操作。静态资源可 Cache，变更数据需要版本、同步、冲突和失败反馈策略。
- Push、Background Sync、File Handling 等能力都受 Secure Context、权限、浏览器和操作系统限制，应提供不依赖它们的主路径。

## Demo：注册 Service Worker

```js
if (!window.isSecureContext) {
  showOfflineUnavailable();
} else if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .catch(error => console.error('Service Worker 注册失败', error));
}
```

在 HTTPS 或 `localhost` 的 DevTools Application 面板确认 Scope 与状态；修改 `sw.js` 后测试新版本等待、激活与旧页面共存的情形，而不只刷新一次页面。

## 相关知识

- [Web 性能](../lesson15-Web性能/index.md)
- [Web 安全与身份](../lesson16-Web安全与身份/index.md)

## 参考资料

- [MDN：Progressive web apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)：了解 PWA 的基础能力与渐进增强原则。
- [MDN：Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)：查阅生命周期、Cache 与请求拦截模型。
