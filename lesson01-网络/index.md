---
domain: 浏览器与网络
title: 网络
stage: foundation
status: complete
description: 从网络分层、寻址和传输协议建立 Web 通信的完整基础
---

# Lesson 01 · 网络

本课建立 Web 开发所需的网络坐标，覆盖从地址解析、连接传输到 HTTP、安全、实时通信和排障的完整链路。浏览器 API 和服务端实现分别留到后续课程。

## 知识大纲

- 建立网络坐标
  - 分层模型、数据封装与端到端通信
  - IP、端口、子网、路由与 NAT
- 从域名到安全连接
  - DNS 解析、记录、缓存与加密 DNS
  - TCP、UDP、QUIC 的可靠性、时延与连接迁移
  - TLS 握手、证书信任与 HTTPS
- 使用 Web 协议传递数据
  - HTTP 消息、方法、状态码、版本与内容协商
  - 浏览器缓存、代理、负载均衡与 CDN
  - 轮询、SSE、WebSocket、WebRTC 与 WebTransport
- 面向生产环境排查与优化
  - 网络阶段计时、弱网、超时、重试与幂等
  - `curl`、`dig`、浏览器 DevTools 与分层诊断

## 文档地图

1. [网络分层与寻址](./01-网络分层与寻址.md)：理解协议层次、IP、端口和数据封装。
2. [DNS](./02-DNS.md)：覆盖解析链路、记录类型、缓存和安全。
3. [TCP、UDP 与 QUIC](./03-TCP-UDP与QUIC.md)：比较可靠传输、数据报和现代传输协议。
4. [HTTP](./04-HTTP.md)：整理消息、方法、状态码、版本和连接管理。
5. [HTTPS 与 TLS](./05-HTTPS与TLS.md)：理解证书、握手、加密和信任边界。
6. [缓存、代理与 CDN](./06-缓存代理与CDN.md)：连接浏览器缓存、中间节点和内容分发。
7. [实时通信](./07-实时通信.md)：比较轮询、SSE、WebSocket、WebRTC 和 WebTransport。
8. [网络诊断与优化](./08-网络诊断与优化.md)：建立弱网优化和分层排障方法。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 本课讲通信协议和链路，不展开浏览器渲染、后端 API 设计或分布式系统实现。

## 延伸方向

- 浏览器如何调度请求和暴露网络能力，见 [Lesson 06 · 浏览器与 Web API](../lesson06-浏览器与WebAPI/index.md)。
- 接口契约、鉴权、限流与幂等设计，见 [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)。
- 网络性能指标与资源加载策略，见 [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)。
