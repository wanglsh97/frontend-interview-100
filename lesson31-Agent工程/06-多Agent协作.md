---
title: 多 Agent 协作
description: 通过角色、契约、共享状态、仲裁和终止条件处理多 Agent 系统复杂度
---

# 多 Agent 协作

多 Agent 不是单 Agent 的自动升级：每增加一个角色都会增加通信、状态一致性、权限、成本和调试难度，只有独立专长或并行收益明确时才采用。

## 核心知识

- 分工可按 Research、Plan、Execute、Review 或领域能力划分；每个 Agent 有明确输入、输出 Schema、Tool Scope 和 Owner。
- Shared State 使用版本化 Artifact、Event Log 或任务队列，避免多个 Agent 直接修改同一自然语言记忆导致冲突。
- Coordinator 负责分配、预算、仲裁、重试和终止；Peer-to-peer 适合少量明确协议，不能没有收敛机制。
- Agent 间消息是不可信输入，同样需要 Schema、权限与来源标记；禁止自动相信另一个 Agent 的工具结果或结论。

## Demo：版本化 Artifact

```json
{ "artifact_id": "plan-7", "version": 3, "producer": "planner", "status": "review_required" }
```

Reviewer 只接受预期版本并返回结构化意见；模拟重复消息、冲突修改和 Reviewer 超时，验证 Coordinator 能停止或回退。

## 参考资料

- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)：用治理视角评估多组件 AI 风险。
- [OpenTelemetry](https://opentelemetry.io/docs/)：关联多服务/多 Agent 的 Trace 与事件。
