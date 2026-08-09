---
title: CSP 与安全首部
description: 用浏览器响应策略限制脚本、嵌入、传输和权限，降低漏洞的可利用性
---

# CSP 与安全首部

安全首部是纵深防御：它们能缩小攻击面或减轻漏洞后果，却不能修复错误的授权逻辑和不安全的输入处理。

## 核心策略

- CSP 应从 `default-src 'self'` 等收紧策略逐步建立，使用 Nonce 或 Hash 允许可信脚本；避免为了兼容方便加入 `'unsafe-inline'` 或宽泛的 Host Allowlist。
- 先以 `Content-Security-Policy-Report-Only` 收集违规报告，再切换为强制策略；第三方脚本、内联样式和遗留页面常是迁移难点。
- `frame-ancestors` 防止不受信任站点嵌入页面；`X-Frame-Options` 是旧机制，可作为兼容补充但不替代 CSP。
- HTTPS、HSTS、`X-Content-Type-Options: nosniff`、Referrer-Policy 和 Permissions-Policy 分别处理传输、类型嗅探、来源泄露和敏感 API 暴露。

## Demo：Nonce 驱动的 CSP

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-r4nd0mPerResponse';
  object-src 'none';
  base-uri 'self';
  frame-ancestors 'none'
```

服务端为每个响应生成不可预测的 Nonce，并只给可信内联脚本添加相同 `nonce` 属性。打开 DevTools Console 后插入无 Nonce 的 `<script>`，应看到 CSP 拦截信息；不要复用或由客户端生成 Nonce。

## 相关知识

- [XSS、CSRF 与注入防御](./02-XSS-CSRF与注入防御.md)
- [供应链与依赖安全](./07-供应链与依赖安全.md)

## 参考资料

- [MDN：Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP)：理解 CSP 指令、Nonce、Hash 和部署方式。
- [OWASP：HTTP Headers Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)：选择 HSTS、CSP、Referrer-Policy 等响应首部。

