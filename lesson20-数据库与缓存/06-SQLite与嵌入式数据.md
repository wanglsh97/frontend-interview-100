---
title: SQLite 与嵌入式数据
description: 在本地、边缘、测试和单机工具场景中正确使用嵌入式事务数据库
---

# SQLite 与嵌入式数据

SQLite 是嵌入进进程的文件数据库，不是“简化版 PostgreSQL”；它在本地优先、CLI、测试和单机服务中可靠，在高并发多写者场景需审视边界。

## 核心知识

- SQLite 使用单一数据库文件与 ACID Transaction，零运维、可移植且适合设备本地和工具数据。
- 多 Reader 可并发，Writer 并发受限；WAL Mode 改善读写并发，但仍不等于多节点共享写入方案。
- 启用 Foreign Key、设置 Busy Timeout，并让 Transaction 短小；不要把网络文件系统、频繁长写入和多个独立服务进程当作默认场景。
- 数据库文件需要备份、权限和一致性处理，不能在写入时直接复制作为可靠备份。

## Demo：启用 Foreign Key

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE projects (id INTEGER PRIMARY KEY);
CREATE TABLE tasks (project_id INTEGER REFERENCES projects(id));
```

尝试插入不存在 `project_id` 的 task，确认连接上会失败。`foreign_keys` 是每个连接的设置，应用连接初始化必须统一执行。

## 相关知识

- [数据建模与关系](./01-数据建模与关系.md)
- [离线与本地优先](../lesson14-状态管理与数据流/07-离线与本地优先.md)

## 参考资料

- [SQLite：Appropriate Uses](https://www.sqlite.org/whentouse.html)：判断 SQLite 的适用与不适用场景。
- [SQLite：Foreign Key Support](https://www.sqlite.org/foreignkeys.html)：了解连接级 Foreign Key 和限制。

