---
title: HTTP
description: HTTP 的资源语义、消息结构、方法、状态码、版本与连接管理
---

# HTTP

超文本传输协议（HTTP）是无状态的应用层协议：客户端针对资源发送请求，服务端返回响应。HTTP 语义与具体传输版本分离，同一种方法和状态码可以映射到 HTTP/1.1、HTTP/2 或 HTTP/3。

## 消息与资源

HTTP 请求包含方法、目标和字段，响应包含状态码、字段和可选内容。HTTP/1.1 使用文本起始行；HTTP/2 和 HTTP/3 使用二进制帧，但开发者在浏览器中看到的语义基本相同。

```http
GET /articles/42?lang=zh-CN HTTP/1.1
Host: example.com
Accept: application/json
Accept-Encoding: gzip, br

```

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 26

{"id":42,"title":"网络"}
```

资源不等于服务器文件。URI 标识资源，方法表达对资源的操作意图，表示（representation）则是资源在某个时刻以 JSON、HTML 或图片等形式传输的内容。

## 方法语义

| 方法 | 常见用途 | 安全 | 幂等 |
| --- | --- | --- | --- |
| `GET` | 获取资源表示 | 是 | 是 |
| `HEAD` | 只获取与 GET 对应的响应字段 | 是 | 是 |
| `POST` | 提交数据或触发处理 | 否 | 不保证 |
| `PUT` | 用给定表示创建或整体替换目标资源 | 否 | 是 |
| `PATCH` | 对资源应用部分修改 | 否 | 不保证 |
| `DELETE` | 删除目标资源 | 否 | 是 |
| `OPTIONS` | 查询通信选项 | 是 | 是 |

“安全”表示客户端没有请求改变服务端状态，不代表没有日志或计费等附带影响。“幂等”表示相同请求执行一次与多次的预期效果相同，不表示响应内容或状态码必须相同。

GET 请求内容在协议上并非绝对禁止，但没有通用语义，客户端和中间件支持也不一致；传递查询条件通常使用 URL 查询参数。

## 状态码

- `1xx`：临时信息，例如 `101 Switching Protocols`。
- `2xx`：请求已成功处理，例如 `200 OK`、`201 Created`、`204 No Content`。
- `3xx`：重定向或缓存复用，例如 `301`、`302`、`304`、`307`、`308`。`307/308` 明确保留原方法和请求内容。
- `4xx`：请求侧问题，例如 `400`、`401`、`403`、`404`、`409`、`429`。
- `5xx`：服务端或网关未能完成请求，例如 `500`、`502`、`503`、`504`。

状态码描述 HTTP 处理结果，不一定等于业务结果。把所有响应都返回 `200` 会削弱缓存、监控、代理和客户端的通用处理能力。

## 字段与内容协商

- `Content-Type` 描述当前内容的媒体类型；请求上传 JSON 时也应明确设置它。
- `Accept` 表示客户端愿意接收的媒体类型；`Accept-Encoding` 用于协商压缩编码。
- `Authorization` 携带认证凭据；敏感凭据不应放入可能被日志、历史记录或 Referer 暴露的 URL。
- `Origin`、CORS 响应字段和预检属于浏览器跨源访问控制，不是服务端身份认证机制。
- `Set-Cookie` 与 `Cookie` 让无状态 HTTP 之上可以维持会话；Cookie 的安全属性在安全课程展开。

## HTTP 版本与连接

| 版本 | 主要传输 | 关键变化 |
| --- | --- | --- |
| HTTP/1.1 | TCP | 持久连接；同一连接上的响应顺序限制并发效率 |
| HTTP/2 | 通常为 TLS + TCP | 二进制帧、多路复用、头部压缩 |
| HTTP/3 | QUIC + TLS 1.3 | 多路流，减少传输层队头阻塞，支持连接迁移 |

HTTP/2 或 HTTP/3 不保证业务一定更快。连接复用、服务器配置、丢包、资源优先级、客户端与网络支持都会影响结果。协议版本通常由客户端和服务器协商，不应通过 URL 后缀区分。

## 一次 HTTPS 请求的链路

```mermaid
flowchart LR
  A[解析 URL] --> B[DNS 查询]
  B --> C{HTTP 映射}
  C -->|HTTP/1.1 或 HTTP/2| D[建立 TCP 连接]
  D --> E[TLS 握手与 ALPN]
  C -->|HTTP/3| F[QUIC 与 TLS 1.3 集成握手]
  E --> G[发送 HTTP 请求]
  F --> G
  G --> H[服务端处理]
  H --> I[接收响应首字节]
  I --> J[下载响应内容]
```

HTTP URL 可以使用明文传输，是否存在 TLS 取决于 URL Scheme 和部署；上图描述的是典型 HTTPS 请求。连接复用、DNS 缓存和 TLS/QUIC 会话恢复会让部分阶段在后续请求中消失或缩短。

## Demo：检查消息与协商版本

```bash
curl -i https://example.com/
curl -v -o /dev/null https://example.com/
```

第一条命令显示响应字段和内容；第二条把内容丢弃，重点观察 DNS 地址、连接、TLS、协商协议和请求/响应字段。`curl` 输出中的 `>` 表示发送，`<` 表示接收；不同构建支持的 HTTP 版本可能不同。

## 相关知识

- [TCP、UDP 与 QUIC](./03-TCP-UDP与QUIC.md)
- [HTTPS 与 TLS](./05-HTTPS与TLS.md)
- [缓存、代理与 CDN](./06-缓存代理与CDN.md)

## 参考资料

- [RFC 9110：HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)：查阅资源、方法、字段和状态码的当前统一语义。
- [RFC 9112：HTTP/1.1](https://www.rfc-editor.org/rfc/rfc9112.html)：理解 HTTP/1.1 消息格式与连接管理。
- [RFC 9113：HTTP/2](https://www.rfc-editor.org/rfc/rfc9113.html)：了解 HTTP/2 的帧、流和多路复用。
- [RFC 9114：HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)：了解 HTTP 语义如何映射到 QUIC。
