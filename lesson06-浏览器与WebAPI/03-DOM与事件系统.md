---
title: DOM 与事件系统
description: 使用 DOM Tree、Event Target、Capture、Bubble、Delegation 与 Default Action 构建可维护交互
---

# DOM 与事件系统

DOM 是页面结构的运行时 API，Event 通过目标与传播路径连接交互；理解传播比在每个节点堆 Listener 更重要。

## Event 的路径

- 事件经过 Capture、Target、Bubble 阶段；`event.target` 是实际来源，`event.currentTarget` 是当前执行 Listener 的节点。
- Event Delegation 把 Listener 放在稳定祖先节点，通过 `closest()` 识别子元素，适合动态列表；并非所有 Event 都 Bubble。
- `preventDefault()` 取消可取消的默认行为；`stopPropagation()` 阻止后续传播，应谨慎使用，避免破坏外层组件和分析脚本。
- Listener 的 `passive: true` 承诺不调用 `preventDefault()`，常用于滚动相关事件；`once` 和 `AbortSignal` 可管理 Listener 生命周期。

## Demo：委托与清理

```js
const list = document.querySelector('#list');
const controller = new AbortController();

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button || !list.contains(button)) return;
  console.log(button.dataset.id);
}, { signal: controller.signal });

// 组件卸载时：controller.abort();
```

给 `#list` 动态添加按钮再点击，仍会命中同一个 Listener；调用 `abort()` 后可验证不再触发。

## 相关知识

- [页面生命周期与观察器](./04-页面生命周期与观察器.md)
- [Lesson 02 · HTML 与 Web 标准](../lesson02-HTML与Web标准/index.md)

## 参考资料

- [DOM Standard · Events](https://dom.spec.whatwg.org/#events)：事件传播和 Listener 的规范定义。
- [MDN · Event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling)：理解 Capture、Bubble 和 Delegation。
