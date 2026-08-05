---
title: Serverless 与边缘计算
description: 根据延迟、状态、运行时限制和运维模型选择 Function、Edge Runtime 或长驻服务
---

# Serverless 与边缘计算

Serverless 将 Server 管理责任交给平台，并不表示应用没有容量、延迟、可观测性或状态问题；Edge Runtime 也不等同于任意代码都更快。

## 核心知识

- Function 适合事件驱动、间歇请求和独立任务；Cold Start、并发、最大执行时间、连接复用和幂等决定实际体验。
- Edge Runtime 靠近用户执行，适合重定向、鉴权、轻量个性化和缓存决策；CPU 密集、长连接、区域状态和 Node API 兼容性常是限制。
- 共享状态、事务、队列和长任务应交给对应的 Database、Object Storage、Queue 或 Worker，不依赖单次 Invocation 内存。
- 成本要按 Invocations、执行时间、数据传输、日志和下游服务综合计算，高频小请求也可能昂贵。

## Demo：返回 Request ID

```ts
export default async function handler(request: Request) {
  const requestId = crypto.randomUUID();
  return Response.json({ requestId, ok: true }, { headers: { 'Cache-Control': 'no-store' } });
}
```

将 `requestId` 写入日志并传给下游，压测并观察并发、Tail Latency 与费用。真实业务还需设置平台超时、重试幂等键和错误响应。

## 参考资料

- [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)：了解 Function 的事件、并发和运行限制。
- [Cloudflare Workers Runtime APIs](https://developers.cloudflare.com/workers/runtime-apis/)：了解 Edge Runtime 能力与 Web API 边界。
