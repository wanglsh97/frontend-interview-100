---
title: 新 JavaScript、CSS 与 Web API
description: 跟踪语言、样式和平台能力时以渐进增强、兼容性与可维护性为基线
---

# 新 JavaScript、CSS 与 Web API

新语言和平台特性能减少样板或开放新交互，但每一项都需要确认 Syntax、Runtime、Polyfill、CSS Fallback 与 Accessibility 的实际边界。

## 核心知识

- JavaScript/TypeScript 新语法需区分 Parser、Transpiler、Runtime 和目标浏览器支持；Build 能编译不代表 Native API 可运行。
- 新 CSS 使用 `@supports`、Cascade Layer、Container Query 等能力渐进增强；Layout Fallback 仍需满足内容可读、键盘与缩放需求。
- 新 Web API 通常受 Secure Context、Permission、User Gesture、Feature Policy/Permissions Policy 和设备限制影响。
- Experimental Flag、Origin Trial、Polyfill 与第三方 Wrapper 只适合受控实验；将其抽象在 Adapter 后再向业务开放。

## Demo：CSS Fallback

```css
.card { width: 100%; }
@supports (container-type: inline-size) {
  .list { container-type: inline-size; }
}
```

关闭目标 Feature 或用不支持浏览器检查基础 Layout；新样式不应让信息、操作或无障碍语义消失。

## 参考资料

- [TC39 Proposals](https://github.com/tc39/proposals)：跟踪 ECMAScript 提案阶段与说明。
- [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)：查询 CSS Feature、`@supports` 与兼容性。
