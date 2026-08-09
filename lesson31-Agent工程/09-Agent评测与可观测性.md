---
title: Agent 评测与可观测性
description: 用任务成功、轨迹、安全、成本和人工复核评估 Agent 系统行为
---

# Agent 评测与可观测性

Agent 评测不能只看最终自然语言答案：错误 Tool、无效步骤、越权尝试、循环和成本失控都可能在“答案看似正确”时发生。

## 核心知识

- 任务评测定义初始状态、允许 Tool、成功条件、副作用断言、时间/Token Budget 和安全 Policy；结果可重放且与环境隔离。
- 记录 Run/Step、Model/Prompt、Context、Tool Call/Result、Approval、Retry、Error、Token、Latency 和 Cost，使用 Trace ID 串联。
- 轨迹评测检查计划合理性、Tool Sequence、参数、终止条件和 Policy Compliance；LLM Judge 用于辅助，不替代确定性安全 Check 和人工抽检。
- 线上指标包括成功率、人工接管率、取消率、循环率、Tool Error、Latency、Cost 和 Policy Deny；异常应能回放到具体版本。

## Demo：Run Trace

```json
{ "run_id": "r-9", "step": 3, "tool": "search_docs", "status": "success", "trace_id": "t-4" }
```

从 `trace_id` 回放每个步骤并检查是否有未审批写操作；对生产 Trace 脱敏并控制访问权限。

## 参考资料

- [OpenTelemetry Traces](https://opentelemetry.io/docs/concepts/signals/traces/)：建立跨步骤 Trace 语义。
- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)：设计 Agent 的任务级评测。
