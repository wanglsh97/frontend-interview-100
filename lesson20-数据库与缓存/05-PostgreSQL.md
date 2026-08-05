---
title: PostgreSQL
description: 了解生产关系数据库的类型、事务、索引、扩展和运维边界
---

# PostgreSQL

PostgreSQL 是功能完整的关系数据库；它的强大类型、索引和扩展需要与连接管理、备份恢复和运行负载一起设计。

## 核心知识

- PostgreSQL 提供事务、MVCC、JSONB、Array、Range、全文检索、丰富 Index 类型和扩展生态；选择能力应基于 Query Pattern，而非把所有数据塞进 JSONB。
- 连接是有限资源。应用使用连接池，设置连接、语句和事务超时；不要为每个 HTTP 请求无限创建新连接。
- Autovacuum 回收死元组并更新统计，长 Transaction 会阻碍它；监控长事务、锁、连接、慢查询和表膨胀。
- 生产可靠性依赖逻辑/物理备份、WAL、恢复演练、权限与版本升级策略。备份存在不代表恢复可用。

## Demo：设置会话超时边界

```sql
SET statement_timeout = '3s';
SET lock_timeout = '500ms';
SET idle_in_transaction_session_timeout = '30s';
```

在测试会话中运行超时查询或持锁操作，确认应用能区分 Timeout、Lock Conflict 与业务错误。实际阈值应按路由、事务和数据库容量配置。

## 相关知识

- [索引与查询优化](./03-索引与查询优化.md)
- [迁移、备份与数据生命周期](./09-迁移备份与数据生命周期.md)

## 参考资料

- [PostgreSQL Documentation](https://www.postgresql.org/docs/current/)：查阅当前 SQL、运维、备份和管理文档。
- [PostgreSQL：Routine Vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)：理解 MVCC 下的 Vacuum 与 Autovacuum。

