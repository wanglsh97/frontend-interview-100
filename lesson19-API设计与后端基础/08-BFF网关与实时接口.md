---
title: BFF、网关与实时接口
description: 以客户端体验为界组织聚合层、流量策略与实时推送，并控制跨服务耦合
---

# BFF、网关与实时接口

BFF 为特定客户端整合体验所需数据，API Gateway 统一处理入口策略；两者都不应演化成无边界的业务中心。

## 核心知识

- BFF 可聚合多个领域服务、减少客户端往返并适配 Web/Mobile 差异，但业务规则的权威归属仍应留在领域服务，避免复制核心逻辑。
- Gateway 常承担 TLS、认证、路由、Rate Limit、观测和协议转换；它需要明确 Timeout、重试和故障隔离，避免故障被放大到所有服务。
- SSE 适合服务器单向事件流，WebSocket 适合双向持续会话；轮询仍适合低频、简单和可缓存状态。选择应基于方向、连接数量、重连和交付语义。
- 实时接口要定义事件 ID、顺序范围、重放、断线恢复、心跳、权限变更和 Backpressure；“已发送”不等于客户端已处理。

## Demo：可重连的 SSE 事件

```http
event: project.updated
id: 105
data: {"projectId":"p_123","version":8}

```

客户端重连时发送 `Last-Event-ID: 105`，服务端按保留窗口决定补发或要求全量同步。事件数据仍需按当前用户权限过滤，不能因连接已建立就跳过授权。

## 相关知识

- [实时通信](../lesson01-网络/07-实时通信.md)
- [状态分类与数据流](../lesson14-状态管理与数据流/01-状态分类与数据流.md)

## 参考资料

- [MDN：Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)：理解 SSE 的 EventSource、重连与事件格式。
- [RFC 6455：WebSocket Protocol](https://www.rfc-editor.org/rfc/rfc6455)：查阅 WebSocket 握手与帧协议基础。

