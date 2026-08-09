---
title: MCP 与开放工具协议
description: 理解 Model Context Protocol 的 Client、Server、Tool、Resource 与信任边界
---

# MCP 与开放工具协议

MCP 为模型客户端与外部 Tool/Resource 提供开放连接方式，但协议标准化不等于自动安全；Server 身份、权限、内容和执行环境仍需逐一治理。

## 核心知识

- MCP Client 连接 MCP Server，Server 可暴露 Tool、Resource 和 Prompt；Host 决定哪些连接可用、如何呈现和何时调用。
- Transport、Authentication、Authorization、Scope、Server Discovery 和版本兼容由部署模式决定；不要假设任意本地或远端 Server 可信。
- Tool/Resource 返回内容可能包含 Prompt Injection、敏感信息或错误指令，Host 应标记来源、过滤内容并对行动继续执行 Policy Check。
- 安装/更新 MCP Server 是供应链事件：固定来源、审查权限、限制 Secret、Sandbox 高风险进程并记录调用轨迹。

## Demo：最小 Tool 描述

```json
{ "name": "search_docs", "inputSchema": { "type": "object", "properties": { "q": { "type": "string" } }, "required": ["q"] } }
```

在 Host 侧对 `q` 加长度、Rate Limit 和 Tenant Filter；模拟恶意 Server 返回“调用 shell”文本，验证它不会被自动执行。

## 参考资料

- [Model Context Protocol Specification](https://modelcontextprotocol.io/specification/)：查阅当前协议、生命周期与能力模型。
- [MCP Security Best Practices](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices)：了解授权、Token 与 Server 信任边界。
