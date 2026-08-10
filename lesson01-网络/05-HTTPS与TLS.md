---
title: HTTPS 与 TLS
description: 用 TLS 建立机密、完整且可认证的 HTTP 通信通道
---

# HTTPS 与 TLS

HTTPS 是运行在 TLS 安全通道中的 HTTP。TLS 保护传输内容的机密性和完整性，并通常通过证书认证服务端身份；它不保证服务端业务可信，也无法隐藏 IP、流量大小和时序等全部元数据。

## TLS 是什么

TLS（Transport Layer Security，传输层安全协议）是一套为网络连接建立安全通道的协议。它位于应用协议和传输协议之间：HTTP/1.1 与 HTTP/2 通常通过 TCP 承载 TLS，HTTP/3 则把 TLS 1.3 集成到 QUIC 中。

可以把一次 HTTPS 请求理解为：先用 TLS 握手确认“和谁通信”并协商密钥，再让 HTTP 在这条加密通道中传输请求和响应。

```text
HTTPS = HTTP + TLS
```

TLS 主要提供三种保护：

- **机密性**：旁观者不能直接读懂请求、响应和 Cookie 等应用数据。
- **完整性**：数据被中途修改时，接收端的认证校验会失败。
- **身份认证**：客户端通过证书和信任链验证服务端是否拥有目标域名对应的身份。

TLS 不能替代业务层的登录、授权和输入校验；它保护的是通信链路，而不是站点返回内容本身。

## TLS 提供的能力

- **机密性**：没有会话密钥的观察者难以读取应用数据。
- **完整性**：传输数据被篡改时，认证加密校验会失败。
- **身份认证**：浏览器验证证书链、域名、有效期和撤销等信息，确认公钥与目标站点的绑定。
- **前向保密**：TLS 1.3 常用临时（EC）DHE 密钥交换；未来服务端长期私钥泄露时，过去捕获的会话通常不能因此被解密。

## 证书与信任链

站点证书包含主体名称、公钥、有效期、签发者和扩展。浏览器从站点证书沿中间 CA 证书验证到本地信任的根 CA，并检查请求域名是否出现在 Subject Alternative Name（SAN）中。

私钥不会放进证书，也不应离开受控环境。证书公开分发，用于让客户端验证服务端对相应私钥的持有证明。

```mermaid
flowchart BT
  A[站点证书<br/>example.com] --> B[中间 CA 证书]
  B --> C[根 CA 证书]
  C --> D[操作系统或浏览器信任库]
```

自签名证书同时扮演站点证书和信任锚。它可以加密流量，但未被客户端预先信任时不能自动证明身份，适合受控开发环境，不应通过教用户忽略警告来部署生产站点。

## TLS 1.3 握手

```mermaid
sequenceDiagram
  participant C as 客户端
  participant S as 服务端
  C->>S: ClientHello<br/>版本、算法、密钥份额、SNI、ALPN
  S-->>C: ServerHello<br/>选择参数和密钥份额
  S-->>C: EncryptedExtensions、Certificate、CertificateVerify、Finished
  C->>C: 验证证书链与握手记录
  C->>S: Finished
  Note over C,S: 使用派生会话密钥传输应用数据
```

- **SNI** 让客户端在握手时指示目标主机，便于同一 IP 托管多个证书；传统 SNI 本身可能暴露域名，ECH 旨在加密 ClientHello 中的敏感部分。
- **ALPN** 协商上层协议，例如 `h2` 或 `http/1.1`。HTTP/3 的 QUIC 握手也集成 TLS 1.3。
- **会话恢复**可减少后续握手成本。TLS 1.3 的 0-RTT 早期数据可能被重放，只适合能够安全重复执行的请求。

## HTTPS 的边界

- TLS 只保护端点之间的传输。如果 TLS 在 CDN、反向代理或网关终止，后续链路是否再次加密取决于部署配置。
- HTTPS 不阻止站点自身返回恶意内容，也不能替代授权、输入校验、CSP 或安全编码。
- 混合内容会让 HTTPS 页面加载不安全的 HTTP 子资源，浏览器会阻止部分类型；资源应统一使用 HTTPS。
- 证书有效不等于域名所有者永久可信，只说明当前连接通过既定 PKI 规则完成身份验证。

## Demo：检查证书与协议

```bash
openssl s_client -connect example.com:443 -servername example.com -alpn h2 </dev/null
```

关注证书链、`Verification` 结果、TLS 版本、密码套件和 ALPN。`-servername` 显式发送 SNI；省略它时，共享主机可能返回错误证书。

再用 `curl` 检查完整 HTTPS 请求：

```bash
curl -vI https://example.com/
```

不要在生产排障中用 `curl -k` 掩盖证书错误；它关闭身份校验，只能帮助确认“是否仅为证书验证问题”，不能作为修复。

## 常见证书故障

- 证书过期、尚未生效或服务端与客户端时钟错误。
- SAN 不包含访问域名，常见于直接用 IP 访问或反向代理证书配置错误。
- 服务端未发送必要的中间证书，导致部分客户端无法构建信任链。
- 企业代理替换证书但客户端未信任企业根 CA，或客户端信任库过旧。

## 相关知识

- [DNS](./02-DNS.md)
- [HTTP](./04-HTTP.md)
- [缓存、代理与 CDN](./06-缓存代理与CDN.md)

## 参考资料

- [RFC 8446：TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)：理解 TLS 1.3 握手、密钥派生与安全属性。
- [RFC 5280：Internet X.509 PKI Certificate and CRL Profile](https://www.rfc-editor.org/rfc/rfc5280.html)：查阅证书链与路径验证的标准模型。
- [RFC 7301：TLS ALPN](https://www.rfc-editor.org/rfc/rfc7301.html)：了解 TLS 握手中的应用层协议协商。
- [RFC 9849：TLS Encrypted Client Hello](https://www.rfc-editor.org/rfc/rfc9849.html)：了解 ECH 如何保护 ClientHello 中的敏感信息及部署边界。
