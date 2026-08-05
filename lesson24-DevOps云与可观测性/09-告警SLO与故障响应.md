---
title: 告警、SLO 与故障响应
description: 将用户体验目标、错误预算、告警路由和复盘闭环连接为可靠性实践
---

# 告警、SLO 与故障响应

可靠性不是“服务从不报错”，而是在定义的时间窗口内满足用户可感知目标，并在偏离时以清晰流程减小影响。

## 核心知识

- SLI 是可测量的服务行为，例如成功率、可用性或延迟；SLO 是目标值，Error Budget 是允许偏离目标的预算。它们必须定义范围、时间窗和数据来源。
- Alert 应指向需要行动的用户影响或快速耗尽的 Error Budget；把所有 CPU、日志异常都 Pager 会造成 Alert Fatigue。
- Incident Response 需要 On-call、Severity、沟通频道、Runbook、时间线和决策记录。恢复优先于根因分析，不能在故障中边猜边改。
- Blameless Postmortem 记录触发条件、影响、检测、缓解、根因与后续 Action；Action 必须有负责人和截止验证，避免复盘只产出文档。

## Demo：以 Burn Rate 触发告警

```yaml
alert: FastErrorBudgetBurn
when: error_budget_burn_rate > 14.4 for 5m
labels:
  severity: page
```

阈值要由 SLO、窗口和风险承受度计算，不可直接照搬。用历史数据回放确认告警在真实用户受影响前触发且不会因短暂噪声频繁 Page。

## 参考资料

- [Google SRE：Service Level Objectives](https://sre.google/workbook/implementing-slos/)：学习 SLI、SLO 与 Error Budget 的制定方式。
- [Google SRE：Managing Incidents](https://sre.google/sre-book/managing-incidents/)：建立 Incident Command、沟通与恢复流程。
