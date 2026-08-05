---
title: Node 安全与性能
description: 通过输入限制、超时、资源治理和运行时诊断保持 Node 服务在压力与异常输入下可靠运行
---

# Node 安全与性能

服务稳定性来自明确的资源预算与失败策略：请求、连接、文件、内存、CPU 和下游依赖都需要上限与观测。

## 核心知识

- 为 Body、Header、上传、并发连接、队列长度和响应时间设置限制；无上限的 JSON、正则、压缩解包或分页都可能成为拒绝服务入口。
- 对下游 HTTP、数据库和文件 I/O 设 Timeout 与 Abort Signal，结合重试、Circuit Breaker 和 Backpressure；重试必须受预算和 Idempotency 约束。
- 避免 Sync API、灾难性回溯正则和主线程 CPU 密集处理；使用 CPU Profile、Heap Snapshot、Event Loop Delay 与 Load Test 定位瓶颈。
- 使用当前 LTS、最小权限运行、及时更新依赖，并将 Secret 放在受控运行时配置。服务端安全也需要 HTTP Header、认证、审计和依赖治理。

## Demo：为下游请求设置超时

```js
const signal = AbortSignal.timeout(3_000);
const response = await fetch('https://api.example.com/data', { signal });
if (!response.ok) throw new Error(`upstream ${response.status}`);
```

将地址替换为一个慢响应测试服务，确认超时后请求被取消并映射为受控错误。生产代码还应记录依赖名称与耗时、区分取消与失败，并避免对非幂等请求盲目重试。

## 相关知识

- [中间件、错误与日志](./05-中间件错误与日志.md)
- [Web 安全与身份](../lesson16-Web安全与身份/index.md)

## 参考资料

- [Node.js：Security best practices](https://nodejs.org/en/learn/getting-started/security-best-practices)：查阅依赖、输入、权限和运行时安全建议。
- [Node.js：Diagnostics User Journey](https://nodejs.org/en/learn/diagnostics/user-journey)：选择 CPU、Heap、Event Loop 与性能诊断工具。
