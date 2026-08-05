---
title: Worker 与后台能力
description: 区分 Dedicated Worker、Shared Worker、Service Worker 与 Worklet 的线程和生命周期边界
---

# Worker 与后台能力

Worker 把特定工作移出页面主线程，但不是“永远后台运行”的通用方案；不同 Worker 的作用域、生命周期和能力差异很大。

## 能力模型

- Dedicated Worker 服务一个创建者，使用 `postMessage()` 交换可结构化克隆的数据；不能直接操作 DOM。
- Shared Worker 可被同 Origin 的多个页面连接，但浏览器支持和生命周期需单独评估。
- Service Worker 是事件驱动的代理层，可拦截受控范围内请求并支持离线；它可随时停止，不能保存仅存在内存中的关键状态。
- Worklet 用于受限的渲染或音频扩展场景；不同种类的执行时机和线程模型不同，不能与普通 Worker 混用或一概视为“高优先级”。

## Demo：把计算移到 Dedicated Worker

```js
// main.js
const worker = new Worker('./worker.js', { type: 'module' });
worker.postMessage({ values: [1, 2, 3] });
worker.onmessage = ({ data }) => console.log(data.total);

// worker.js
self.onmessage = ({ data }) => postMessage({ total: data.values.reduce((a, b) => a + b, 0) });
```

用本地 HTTP Server 打开页面（不要用 `file:`），在 Performance 面板确认主线程没有执行该计算；大对象传递还需评估 Clone 或 Transfer 成本。

## 相关知识

- [事件循环与并发](../lesson04-JavaScript/07-事件循环与并发.md)
- [浏览器存储与 Cookie](./05-浏览器存储与Cookie.md)

## 参考资料

- [MDN · Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)：比较 Worker 类型、Message 与限制。
- [Service Workers specification](https://w3c.github.io/ServiceWorker/)：查询 Service Worker 的事件驱动生命周期。
