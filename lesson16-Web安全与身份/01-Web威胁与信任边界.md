---
title: Web 威胁与信任边界
description: 用资产、攻击者能力和不可信输入识别前端与服务端共同的攻击面
---

# Web 威胁与信任边界

安全设计从“什么必须被保护、谁不应拥有该能力、数据在哪里越过边界”开始，而不是从选一个安全库开始。

## 核心模型

- Asset 包括账号、会话、支付操作、私密数据、服务可用性和构建发布权限；不同 Asset 对保密性、完整性和可用性的要求不同。
- 浏览器中的 URL、表单、`postMessage`、Storage、第三方脚本和 API 响应都应视为不可信输入；客户端的角色、价格和权限标记不能作为最终授权依据。
- 同源策略默认隔离不同 Origin，但不能防止同源 XSS；CORS 是服务器声明的跨源读取规则，不是身份认证或访问控制。
- Threat Modeling 需同时列出攻击者入口、信任边界、滥用路径与可验证的防线，重点关注高价值操作而非只扫描页面。

## Demo：为跨窗口消息建立 Origin 边界

```js
window.addEventListener('message', (event) => {
  if (event.origin !== 'https://accounts.example.com') return;
  if (event.data?.type !== 'oauth-complete') return;

  finishLogin(event.data.code);
});
```

用两个不同 Origin 的测试页面分别发送消息，确认只有预期 Origin 和已知消息格式会被消费。发送敏感消息时也应把精确 `targetOrigin` 传给 `postMessage`，而非使用 `*`。

## 威胁建模流程

```mermaid
flowchart LR
  A[列出 Asset 与关键操作] --> B[画出数据流与信任边界]
  B --> C[枚举攻击者入口]
  C --> D[选择预防与检测控制]
  D --> E[测试与上线后监控]
  E --> A
```

## 相关知识

- [XSS、CSRF 与注入防御](./02-XSS-CSRF与注入防御.md)
- [Cookie、Session 与 Token](./04-Cookie-Session与Token.md)

## 参考资料

- [OWASP：Threat Modeling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)：建立以资产和数据流为中心的威胁建模方法。
- [MDN：Same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy)：理解 Origin 的隔离范围和例外。

