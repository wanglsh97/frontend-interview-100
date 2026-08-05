---
title: NoSQL 与数据选型
description: 按数据关系、查询模式、一致性和运维成本选择文档、键值、图或时序数据模型
---

# NoSQL 与数据选型

NoSQL 不是“没有 Schema”，而是为不同访问模式采用不同的数据、索引和一致性模型；选型应从必须回答的查询和正确性约束开始。

## 核心知识

- Document Database 适合聚合边界内结构变化快的文档，仍需 Schema Validation、索引、更新冲突与跨文档一致性设计。
- Key-value Store 适合按 Key 的低延迟读取、Session 和缓存；任意条件查询、关联和复杂事务通常不是它的优势。
- Graph Database 适合多跳关系遍历，Time-series Database 适合按时间写入、保留与聚合；先验证实际 Query，不按数据“看起来像图”选型。
- Polyglot Persistence 增加同步、备份、监控与人才成本。一个关系数据库加合适 Index 往往比早期拆多个存储更可维护。

## Demo：以 Query 驱动选型

```text
问题：给定 userId，按时间返回最近 50 条活动。
候选：关系表 + (user_id, created_at) Index；或按 userId 的 Key-value 时间序列。
约束：需要跨用户分析、事务写入、审计时优先关系模型。
```

为每个候选记录读写量、延迟、关联、Transaction、保留和恢复需求，再进行压测。不要仅因 JSON 格式或热门框架就把关系数据迁到 Document Database。

## 相关知识

- [PostgreSQL](./05-PostgreSQL.md)
- [Redis 与缓存](./08-Redis与缓存.md)

## 参考资料

- [MongoDB：Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/)：理解 Document Modeling、Embedding 与 Referencing 取舍。
- [Apache Cassandra：Data Modeling](https://cassandra.apache.org/doc/stable/cassandra/developing/data-modeling/)：学习按 Query 建模的宽列存储思路。
