---
title: 开放 Agent Web
description: 用最小权限、明确授权和可审计协作看待 Agent 间互操作
---

# 开放 Agent Web

跨服务 Agent 协作仍在快速演进，工程上应先解决身份、授权、边界和可观测性，再讨论自动发现与自治程度。

## 核心知识

- Agent 协议只定义部分互操作面；工具描述、传输、身份、支付和委托授权可能来自不同规范，不能假定它们天然可信或可组合。
- Tool invocation 要按 capability 授权，令牌必须有受众、范围、有效期和撤销方式；高风险动作保留人类确认。
- 外部提示、工具返回和检索内容都属于不可信输入。将数据与指令分离，验证参数，并对副作用操作设置审批与审计。
- 协议和生态尚未稳定时，优先做可关闭的 Adapter，避免把单一供应商格式扩散到业务核心。

## Demo

以下 capability manifest 只声明最低权限；服务端仍必须独立校验调用方身份和参数：

```json
{
  "tool": "orders.read",
  "audience": "support-agent",
  "scopes": ["orders:read"],
  "expiresAt": "2026-08-05T10:30:00Z",
  "requiresApproval": false
}
```

观察审计日志是否能回答“谁在何时以什么范围调用了什么工具、输入是否被脱敏、结果是否产生副作用”。无法回答时，不应扩大 Agent 权限。

## 相关知识

- [MCP 与开放工具协议](../lesson31-Agent工程/03-MCP与开放工具协议.md)
- [权限沙箱与人类确认](../lesson31-Agent工程/07-权限沙箱与人类确认.md)

## 参考资料

- [Model Context Protocol Specification](https://modelcontextprotocol.io/specification/)：查看协议边界与当前规范版本。
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)：用于识别 Prompt Injection 等输入边界风险。
