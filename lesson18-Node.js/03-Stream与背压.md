---
title: Stream 与背压
description: 用流式读写和背压控制处理大数据、慢客户端和内存边界
---

# Stream 与背压

Stream 将数据拆成连续 Chunk 处理；背压保证 Producer 在 Consumer 跟不上时减速，避免把整个文件或响应堆进内存。

## 核心知识

- Readable、Writable、Duplex 和 Transform 分别描述读取、写入、双向与转换边界；Chunk 不等于一条完整业务消息。
- `writable.write()` 返回 `false` 表示内部缓冲达到 High Water Mark，应等待 `drain`；直接忽略会增加内存与延迟。
- 使用 `pipeline()` 连接 Stream，统一处理错误、关闭和资源释放；手写 `.pipe()` 容易遗漏错误传播与取消。
- Stream 对 HTTP 下载、日志、压缩、文件上传和大数据导出有效，但错误的 Buffer 聚合会抵消流式收益。

## Demo：流式响应文件

```js
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

await pipeline(createReadStream('report.csv'), response);
```

用大文件请求该接口并观察进程 Heap，内存不应随文件大小线性增长。请求取消或客户端断开时，应将其转换为 Abort Signal 并停止不再需要的上游读取。

## 相关知识

- [HTTP 服务与框架](./04-HTTP服务与框架.md)
- [进程、Worker 与任务队列](./06-进程Worker与任务队列.md)

## 参考资料

- [Node.js：Stream](https://nodejs.org/api/stream.html)：查阅 Stream 类型、背压和 `pipeline()`。
- [Node.js：Backpressuring in Streams](https://nodejs.org/en/learn/modules/backpressuring-in-streams)：理解背压的运行时效果与常见错误。

