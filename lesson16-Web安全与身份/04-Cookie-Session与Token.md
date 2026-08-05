---
title: Cookie、Session 与 Token
description: 根据会话生命周期、浏览器能力和撤销需求设计身份凭据，而不把 Token 格式当作方案本身
---

# Cookie、Session 与 Token

身份凭据的关键是安全传递、服务端验证、过期、撤销和绑定上下文；Cookie、Session ID 与 JWT 分别是不同层的工具。

## 核心策略

- Cookie 承载 Session ID 时应设置 `Secure`、`HttpOnly` 与合适的 `SameSite`；`HttpOnly` 能降低脚本读取风险，但不会阻止 XSS 代表用户发起请求。
- 服务端 Session 便于即时撤销与集中风险控制，代价是存储与跨节点共享；JWT 是签名的声明格式，不会天然解决注销、权限实时变更或泄露后的撤销。
- 浏览器客户端不应把长期高权限 Token 暴露给任意脚本。具体存放取舍取决于架构，但无论存在哪里，都需要 XSS 防护、短有效期、Scope 与服务端验证。
- Access Token、Refresh Token 与 Session 的用途不同；Refresh Token 通常比 Access Token 风险更高，应避免在不可信 JavaScript 环境中长期暴露。

## Demo：安全 Cookie 的最小配置

```http
Set-Cookie: __Host-session=opaque-session-id; Path=/; Secure; HttpOnly; SameSite=Lax
```

在 HTTPS 环境的 DevTools Application 面板检查该 Cookie 属性。`__Host-` 前缀要求没有 `Domain`、`Path=/` 且必须 `Secure`，可减少同站子域错误覆盖 Cookie 的风险。

## 相关知识

- [OAuth 2.0 与 OIDC](./05-OAuth与OIDC.md)
- [WebAuthn 与 Passkey](./06-WebAuthn与Passkey.md)

## 参考资料

- [MDN：Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)：查阅 Secure、HttpOnly、SameSite 与 Cookie Prefix 的精确定义。
- [OWASP：Session Management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)：设计 Session ID、过期、注销和服务端会话控制。

