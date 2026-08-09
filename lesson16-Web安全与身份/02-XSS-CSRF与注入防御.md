---
title: XSS、CSRF 与注入防御
description: 区分脚本执行、跨站请求和服务端注入，并在正确层次部署防线
---

# XSS、CSRF 与注入防御

XSS、CSRF 和注入都从不可信输入出发，但攻击目标和防线不同：不能用一个 Token 或过滤器代替分层控制。

## 核心防线

- XSS 的首选防线是按上下文编码输出，并使用默认会转义的框架模板；只有确需渲染用户 HTML 时才采用维护良好的 Sanitizer 和严格 CSP。
- 不要把不可信字符串写入 `innerHTML`、事件属性或动态脚本 URL。`textContent` 仅适合纯文本，不能取代 URL、CSS、HTML 属性等各自的上下文处理。
- CSRF 利用浏览器自动附带的 Cookie 发起状态变更请求。`SameSite`、Origin/Referer 检查与 CSRF Token 可组合使用；Token 放在 `localStorage` 并不能防御 XSS。
- SQL、命令和模板注入应由服务端 Parameterized Query、允许列表和最小权限防御；客户端校验只改善体验，不能构成安全边界。

## Demo：以文本而非 HTML 插入用户输入

```js
const comment = new URLSearchParams(location.search).get('comment') ?? '';
document.querySelector('#preview').textContent = comment;
```

访问 `?comment=<img%20src=x%20onerror=alert(1)>`，页面应显示字面文本而不执行脚本。若业务确实允许富文本，使用经过审查的 Sanitizer，并为允许的标签、属性和 URL 协议建立明确策略。

## 相关知识

- [CSP 与安全首部](./03-CSP与安全首部.md)
- [Cookie、Session 与 Token](./04-Cookie-Session与Token.md)

## 参考资料

- [OWASP：Cross Site Scripting Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)：按输出上下文选择编码与 Sanitization。
- [OWASP：Cross-Site Request Forgery Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)：组合 SameSite、Token 与来源校验。

