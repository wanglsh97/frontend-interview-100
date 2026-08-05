---
title: 常用 Web API
description: 以 Permission、Feature Detection 与用户触发为边界使用浏览器平台能力
---

# 常用 Web API

File、Clipboard、Notification、Geolocation、Media 等 Web API 都受安全上下文、Permission、用户手势和浏览器支持情况约束。

## 使用原则

- 先做 Feature Detection，再在用户意图明确时请求 Permission；不要在页面加载时批量弹出授权提示。
- `navigator.permissions` 只能查询部分 Permission 的状态，不能代替实际调用时的失败处理。
- Clipboard 等能力常要求 Secure Context，Clipboard、Fullscreen 等调用还常要求 transient user activation；Autoplay 受浏览器媒体策略影响。失败是正常控制流的一部分。
- API 可用不代表产品该使用：采集位置、设备、媒体前应说明目的、最小化数据并提供降级路径。

## Demo：受用户触发的 Clipboard 写入

```js
document.querySelector('#copy').addEventListener('click', async () => {
  if (!navigator.clipboard?.writeText) return console.warn('Clipboard unavailable');
  try { await navigator.clipboard.writeText('copied'); }
  catch (error) { console.warn('copy failed', error.name); }
});
```

在 HTTPS 或 localhost 页面点击按钮验证；若 Permission、浏览器策略或用户手势不满足，显示替代操作而不是假设必然成功。

## 相关知识

- [浏览器架构与导航](./01-浏览器架构与导航.md)
- [DevTools 与浏览器调试](./08-DevTools与浏览器调试.md)

## 参考资料

- [MDN · Permissions API](https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API)：理解 Permission 查询范围。
- [MDN · Secure contexts](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)：检查平台能力的安全上下文要求。
