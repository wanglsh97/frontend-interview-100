---
title: 浏览器存储与 Cookie
description: 比较 Cookie、Web Storage、IndexedDB、Cache API 与 Storage Quota 的用途和边界
---

# 浏览器存储与 Cookie

浏览器存储按 Origin、生命周期、容量、同步性和是否随请求发送而不同；不要把所有客户端数据都放进同一种 Storage。

## 选择边界

- Cookie 会随匹配请求发送，适合受控的 Session 场景；`HttpOnly`、`Secure`、`SameSite` 是安全属性，JavaScript 不能读取 `HttpOnly` Cookie。
- `localStorage`/`sessionStorage` 是同步 String Key-Value，适合少量简单状态；大数据或热路径读写会阻塞主线程。
- IndexedDB 是异步事务式的结构化存储，适合离线数据和较大数据集；Cache API 管理 Request/Response，常由 Service Worker 使用。
- 容量、持久性与清理策略由浏览器和用户设置决定；本地数据不是可靠的永久数据库。

## Demo：区分 Session 与持久数据

```js
sessionStorage.setItem('draft', 'hello');
localStorage.setItem('theme', 'dark');
console.log(sessionStorage.getItem('draft'), localStorage.getItem('theme'));
```

在 DevTools Application 面板查看两项，关闭 tab 后重新打开比较结果。不要把 token 或敏感长期凭证仅因“方便”放进 Web Storage。

## 相关知识

- [Worker 与后台能力](./06-Worker与后台能力.md)
- [Lesson 16 · Web 安全与身份](../lesson16-Web安全与身份/index.md)

## 参考资料

- [MDN · Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)：查看同步 Storage 的生命周期与限制。
- [MDN · IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)：了解事务化浏览器数据库。
