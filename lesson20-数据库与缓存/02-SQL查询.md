---
title: SQL 查询
description: 用集合、连接、聚合和窗口函数从关系数据中表达可验证的读取与计算
---

# SQL 查询

SQL 操作集合而非逐行循环；正确查询先明确结果粒度、Join 基数、排序和空值语义，再考虑性能优化。

## 核心知识

- `SELECT`、`WHERE`、`JOIN`、`GROUP BY`、`HAVING` 和 `ORDER BY` 构成常见查询；Join 条件错误会产生行倍增，聚合前必须确认粒度。
- `INNER JOIN` 只保留匹配行，`LEFT JOIN` 保留左侧行并填充 NULL；筛选右表字段的位置会改变 LEFT JOIN 的语义。
- Window Function 在不压缩结果行的前提下计算排名、累计值和分区指标，适合分页、报表和“每组最新记录”。
- Parameterized Query 防止 SQL Injection；不能用字符串拼接插入用户输入、排序字段或动态表名，应对结构性部分采用允许列表。

## Demo：获取每个项目的最新活动

```sql
SELECT project_id, created_at, message
FROM (
  SELECT project_id, created_at, message,
    row_number() OVER (PARTITION BY project_id ORDER BY created_at DESC) AS rn
  FROM activities
) ranked
WHERE rn = 1;
```

对同一项目插入多条活动并运行查询，每个项目只应有一行。若 `created_at` 可能相同，增加稳定的第二排序键，避免结果不确定。

## 相关知识

- [索引与查询优化](./03-索引与查询优化.md)
- [分页、过滤与批量](../lesson19-API设计与后端基础/05-分页过滤与批量.md)

## 参考资料

- [PostgreSQL：Queries](https://www.postgresql.org/docs/current/queries.html)：查阅 SELECT、JOIN、聚合和子查询。
- [PostgreSQL：Window Functions](https://www.postgresql.org/docs/current/tutorial-window.html)：理解分区、窗口与排名计算。

