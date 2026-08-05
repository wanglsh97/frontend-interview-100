---
title: Redis 与缓存
description: 用缓存模式、过期、失效与观测降低读取压力，同时明确数据正确性的权威来源
---

# Redis 与缓存

缓存是副本而不是事实来源；它能减少延迟和负载，也会引入陈旧、失效竞争、内存淘汰与故障恢复问题。

## 核心知识

- Cache-aside 由应用在 Miss 时读取数据库并回填，写入时更新权威存储后失效或更新缓存；失效顺序和失败恢复必须按业务容忍的陈旧程度设计。
- TTL 解决“最终会过期”，不保证立即一致；Random Jitter、Request Coalescing、Negative Cache、限流和预热可应对击穿、穿透与雪崩。
- Redis 可用于 Cache、Session、Rate Limit、Queue 和 Pub/Sub，但每种用途需要独立的持久化、淘汰、隔离与可用性决策。
- Cache Key 包含版本、租户、Locale、权限与查询维度；遗漏权限或用户范围会造成跨用户数据泄露。

## Demo：带 Jitter 的 Cache-aside TTL

```js
const ttlSeconds = 300 + Math.floor(Math.random() * 30);
await redis.set(`project:v1:${projectId}`, JSON.stringify(project), { EX: ttlSeconds });
```

在多 Key 过期时观察过期时间分散，减少同时回源概率。仍要设置单请求合并和数据库保护；Jitter 单独不能防止热点 Key 失效。

## 相关知识

- [网络与资源加载](../lesson15-Web性能/02-网络与资源加载.md)
- [幂等、并发与版本](../lesson19-API设计与后端基础/06-幂等并发与版本.md)

## 参考资料

- [Redis：Key Expiration](https://redis.io/docs/latest/commands/expire/)：查阅 TTL、过期与删除语义。
- [Redis：Eviction](https://redis.io/docs/latest/develop/reference/eviction/)：理解内存上限和淘汰策略。

