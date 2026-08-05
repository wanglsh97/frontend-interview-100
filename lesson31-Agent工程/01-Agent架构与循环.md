---
title: Agent 架构与循环
description: 用 Observe、Decide、Act、Verify 和 Stop Condition 构建可控 Agent Loop
---

# Agent 架构与循环

Agent 将模型推理、状态和行动组合为循环；可靠系统需要显式目标、边界、终止条件和每步验证，而不是无限“思考—调用”。

## 核心知识

- 基本 Loop 包括读取任务/状态、选择下一步、请求 Tool、验证 Result、更新状态和决定继续/暂停/结束。
- Workflow 用确定性代码编排已知步骤，Agent 用模型处理不确定选择；高风险、强顺序和可预测流程优先 Workflow。
- 每次 Run 设定最大 Step、Wall-clock Timeout、Token/Cost Budget、Tool Allowlist 和 Output Contract，防止 Loop、超支和意外副作用。
- State 包含 Task、Plan、Observation、Tool Result、Approval、Error 与 Checkpoint；推理文本不应成为唯一的业务状态来源。

## Demo：带停止条件的 Loop

```ts
while (state.steps < limits.maxSteps && !state.done) {
  const next = await decide(state);
  state = await executeAndVerify(next, state);
}
```

测试成功、重复 Tool、无进展、超时和预算耗尽五种路径；退出时返回明确状态而非把未完成任务标记成功。

## 参考资料

- [Anthropic：Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)：比较 Workflow 与 Agent 的工程取舍。
- [Google SRE：Handling overload](https://sre.google/sre-book/handling-overload/)：用预算和限额防止资源耗尽。
