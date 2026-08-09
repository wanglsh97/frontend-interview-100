---
title: WebAuthn 与 Passkey
description: 使用绑定 Origin 的公钥凭据实现抗钓鱼认证，并设计可恢复的账号体验
---

# WebAuthn 与 Passkey

WebAuthn 让认证器为特定 Relying Party 创建公私钥凭据；Passkey 是面向用户的凭据体验，可在设备或受信任生态间同步。

## 核心策略

- 私钥留在认证器内，服务端保存 Public Key 与 Credential ID 并验证签名；页面和服务端都应使用稳定、正确的 RP ID 与 Challenge。
- WebAuthn 依赖 Secure Context，且用户验证与用户在场要求由服务端在创建和断言选项中声明，再由认证器执行。
- Passkey 显著降低凭据钓鱼风险，因为 Origin/RP ID 绑定进入签名验证；它不能替代账户风控、授权、设备丢失处置和安全恢复。
- 账号恢复是设计的一部分：准备多个 Passkey、受限恢复流程、通知与延迟机制，避免一个低保障恢复通道绕过强认证。

## Demo：发起凭据创建

```js
const credential = await navigator.credentials.create({
  publicKey: {
    challenge: Uint8Array.from('server-challenge', (c) => c.charCodeAt(0)),
    rp: { name: 'Example' },
    user: { id: Uint8Array.of(1), name: 'user@example.com', displayName: 'User' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }]
  }
});
```

此代码必须使用服务端生成的一次性随机 `challenge` 和稳定的用户 ID；浏览器返回的 Attestation/Client Data 需发送给服务端按 WebAuthn 规范验证，不能只根据客户端 Promise 成功就视为注册完成。

## 相关知识

- [OAuth 2.0 与 OIDC](./05-OAuth与OIDC.md)
- [隐私与安全运营](./08-隐私与安全运营.md)

## 参考资料

- [W3C：Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/)：查阅创建、断言、RP ID 和验证数据格式。
- [MDN：Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)：了解浏览器 API、Secure Context 与部署注意点。

