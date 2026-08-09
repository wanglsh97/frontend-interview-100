---
title: 分布式事务与 Saga
description: 用业务不变量、局部事务、补偿和幂等处理跨服务状态变化
---

# 分布式事务与 Saga

跨服务操作无法天然拥有单数据库 ACID 事务；应先定义业务不变量，再选择局部事务、异步协调与可观察补偿。

## 核心知识

- Two-phase Commit 需要协调者和参与者支持，可能降低可用性；多数业务系统更常采用 Local Transaction 加异步协调。
- Saga 将长事务拆为步骤与 Compensation；补偿不是普通回滚，必须处理已被用户或外部系统观察到的效果。
- Choreography 以事件触发下一步，Orchestration 由协调器推进状态；前者去中心化，后者流程可见，二者都需要版本和幂等。
- Outbox 在同一本地事务中写业务数据与待发布事件，再异步投递，减少“写库成功但消息丢失”的窗口；Consumer 仍需去重。

## Demo：幂等的补偿记录

```sql
INSERT INTO saga_steps (saga_id, step, status)
VALUES (:id, 'refund', 'pending')
ON CONFLICT (saga_id, step) DO NOTHING;
```

重试 Refund Worker 时验证同一步不会重复退款；同时记录外部 Payment Provider 的 Idempotency Key 与最终状态。

## 参考资料

- [Microservices.io：Saga Pattern](https://microservices.io/patterns/data/saga.html)：比较 Saga 的协调方式与补偿语义。
- [AWS Prescriptive Guidance：Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)：理解 Outbox 的故障窗口与实现边界。
