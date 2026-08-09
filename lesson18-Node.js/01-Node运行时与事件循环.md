---
title: Node 运行时与事件循环
description: 理解 V8、libuv、事件循环与线程池如何协作处理 JavaScript 和异步 I/O
---

# Node 运行时与事件循环

Node.js 用一个 JavaScript 主线程协调大量非阻塞 I/O；它并不意味着 CPU 计算、同步文件操作或所有原生任务都不会阻塞服务。

## 核心知识

- V8 执行 JavaScript；libuv 提供事件循环、跨平台异步 I/O 和部分操作的线程池。网络 I/O 与线程池任务的调度路径并不相同。
- Event Loop 在不同阶段处理 Timer、I/O、`setImmediate` 等回调；`process.nextTick()` 与 Promise Microtask 会在阶段间清空，过度递归会饿死 I/O。
- `fs`、`crypto`、`zlib`、DNS 的部分 API 会使用默认线程池；长 CPU 计算仍应拆分、转移给 Worker Thread 或外部任务系统。
- 诊断先看 Event Loop Delay、CPU、Heap 和请求延迟，再判断是阻塞 JavaScript、线程池耗尽、慢 I/O 还是下游依赖。

## Demo：观察 Event Loop Delay

```js
import { monitorEventLoopDelay } from 'node:perf_hooks';

const histogram = monitorEventLoopDelay({ resolution: 20 });
histogram.enable();
setInterval(() => console.log({ p99Ms: histogram.percentile(99) / 1e6 }), 5000);
```

运行后故意加入一次长同步循环，观察 `p99Ms` 上升。此指标反映本进程事件循环延迟，应结合请求延迟和 CPU 使用判断，而不是单独设置固定阈值。

## 相关知识

- [事件循环与并发](../lesson04-JavaScript/07-事件循环与并发.md)
- [进程、Worker 与任务队列](./06-进程Worker与任务队列.md)

## 参考资料

- [Node.js：Event loop, timers, and nextTick](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)：理解阶段、Timer 和 `nextTick` 的运行模型。
- [Node.js：perf_hooks](https://nodejs.org/api/perf_hooks.html)：查阅 Event Loop Delay 监测 API。

