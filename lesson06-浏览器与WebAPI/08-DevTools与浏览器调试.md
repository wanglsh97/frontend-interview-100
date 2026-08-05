---
title: DevTools 与浏览器调试
description: 用 Elements、Network、Sources、Performance、Memory 和 Application 建立可复现的浏览器排障路径
---

# DevTools 与浏览器调试

DevTools 的价值是用页面真实状态验证假设；先复现并缩小问题，再选择对应面板，而不是用大量日志猜测。

## 排障路径

- Elements/Computed 检查 DOM、Cascade、Layout 与可访问性信息；Sources 断点、Call Stack 和 Source Map 用于控制流问题。
- Network 检查 Request、Response、Timing、Cache、CORS 和重试；不要只看 HTTP Status 而忽略浏览器拦截原因。
- Performance 录制主线程、Rendering 与 Long Task；Memory 用 Heap Snapshot 和 Allocation 分析可达对象，不能只依据“内存数字上涨”断言泄漏。
- Application 查看 Storage、Cookie、Cache、Service Worker 与 Permission；先记录复现步骤、版本和环境，才能让问题被他人验证。

## Demo：用 Performance 标记定位操作

```js
performance.mark('search-start');
await runSearch();
performance.mark('search-end');
performance.measure('search', 'search-start', 'search-end');
console.table(performance.getEntriesByName('search'));
```

在 Performance 面板录制用户操作并与 `measure` 对齐。测量结果包含异步等待时应区分网络时间与主线程 CPU 时间。

## 相关知识

- [解析、渲染与合成](./02-解析渲染与合成.md)
- [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)

## 参考资料

- [Chrome DevTools documentation](https://developer.chrome.com/docs/devtools)：按面板查询当前调试能力。
- [MDN · Performance API](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API)：理解 User Timing 与性能条目。
