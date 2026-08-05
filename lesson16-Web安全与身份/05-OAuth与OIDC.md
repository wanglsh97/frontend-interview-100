---
title: OAuth 2.0 与 OIDC
description: 区分授权与认证，安全地让公开客户端获取有限权限并建立登录会话
---

# OAuth 2.0 与 OIDC

OAuth 2.0 是授权框架，OIDC 在其之上提供身份层；“拿到 JWT 就等于完成登录”会混淆身份验证、授权和本地会话。

## 核心策略

- OAuth 中 Resource Owner、Client、Authorization Server 与 Resource Server 分工不同；Scope 必须对应明确资源能力，不能把 UI 菜单可见性当作授权。
- Browser-based App 属于 Public Client，不能安全保存 Client Secret。Authorization Code Flow 配合 PKCE 是现代浏览器应用常用的授权码保护方式。
- `state` 用于将授权响应与发起请求关联并抵御 CSRF；OIDC 的 `nonce` 用于关联 ID Token 并降低重放风险。两者不能互相替代。
- 回调 URI 必须精确注册和匹配，不能接受任意 Redirect URL；服务器应验证 Issuer、Audience、签名、过期时间和必要的 OIDC 声明后再建立本地 Session。

## Demo：生成 PKCE Challenge

```js
const verifier = crypto.getRandomValues(new Uint8Array(32));
const codeVerifier = btoa(String.fromCharCode(...verifier))
  .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');

const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
const codeChallenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
  .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
```

在授权请求中发送 `code_challenge` 与 `code_challenge_method=S256`，并仅在 Token 交换阶段提交原始 `code_verifier`。示例展示编码关系；生产实现需安全保存一次性状态并遵循身份提供方的 SDK 或 RFC 要求。

## 授权码流程

```mermaid
sequenceDiagram
  participant U as User Agent
  participant C as Client
  participant A as Authorization Server
  participant R as Resource Server
  C->>U: Redirect with state and code_challenge
  U->>A: Authenticate and consent
  A->>C: Redirect with code and state
  C->>A: Code + code_verifier
  A-->>C: Access Token / ID Token
  C->>R: Request with Access Token
```

## 相关知识

- [Cookie、Session 与 Token](./04-Cookie-Session与Token.md)
- [WebAuthn 与 Passkey](./06-WebAuthn与Passkey.md)

## 参考资料

- [RFC 9700：OAuth 2.0 Security Best Current Practice](https://www.rfc-editor.org/rfc/rfc9700)：核对现代 OAuth 安全建议、Redirect URI 与 PKCE 要求。
- [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)：理解 ID Token、nonce、Issuer 与认证流程。

