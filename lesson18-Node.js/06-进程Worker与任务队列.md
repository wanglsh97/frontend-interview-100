---
title: 进程、Worker 与任务队列
description: 根据 CPU、隔离、可靠性和延迟需求选择 Process、Worker Thread、Cluster 或外部任务队列
---

# 进程、Worker 与任务队列

并发模型的选择取决于工作性质和失败边界：增加进程不是解决阻塞、重试或可靠交付的通用答案。

## 核心知识

- 一个 Node Process 有独立 Heap 与 Event Loop。部署多个副本通常通过容器或进程管理器完成，Load Balancer 决定流量分配。
- Worker Thread 适合 CPU 密集任务，可用 MessagePort 或 SharedArrayBuffer 通信；它不适合直接处理所有 I/O 或替代服务隔离。
- Cluster 创建多个 Process 共享监听端口，增加了内存、Socket 状态和运维复杂度；现代部署中常优先由编排平台水平扩容。
- 外部任务队列适合可重试、耗时或需削峰的后台任务。任务必须有 Idempotency、超时、重试与死信处理，不能因为“异步”就认为一定可靠。

## Demo：把 CPU 任务放入 Worker Thread

```js
import { Worker } from 'node:worker_threads';

const worker = new Worker(new URL('./hash-worker.mjs', import.meta.url));
worker.postMessage({ payload });
worker.once('message', (result) => console.log(result));
worker.once('error', (error) => console.error(error));
```

在 `hash-worker.mjs` 中处理 CPU 密集工作，并分别观察主线程响应与 Worker 错误。生产服务还需要 Pool、任务取消、超时和队列长度限制，不能为每个小任务创建一个 Worker。

## 相关知识

- [Node 运行时与事件循环](./01-Node运行时与事件循环.md)
- [Agent 工程](../lesson31-Agent工程/index.md)

## 参考资料

- [Node.js：Worker threads](https://nodejs.org/api/worker_threads.html)：查阅 Worker、消息和共享内存边界。
- [Node.js：Cluster](https://nodejs.org/api/cluster.html)：理解 Cluster 的 Process 模型和适用范围。
