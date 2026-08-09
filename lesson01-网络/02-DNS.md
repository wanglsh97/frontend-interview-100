---
title: DNS
description: 域名解析的分层命名、查询链路、记录类型、缓存与安全边界
---

# DNS

域名系统（Domain Name System，DNS）把分层名称映射为 IP 地址等资源记录。它是分布式数据库，不只是一个“域名转 IP”的单一服务器。

## 命名与角色

`www.example.com.` 从右向左形成根、顶级域 `com`、权威域 `example.com` 和主机名 `www`。末尾的点表示完全限定域名，日常使用时通常省略。

- **存根解析器**：操作系统或应用中的客户端，把请求交给递归解析器。
- **递归解析器**：代表客户端查询并缓存结果，可能由网络运营商、企业或公共服务提供。
- **根与顶级域名服务器**：提供下一层权威服务器的委派信息。
- **权威服务器**：保存某个 DNS 区域的最终记录，不负责替客户端遍历整个命名树。

```mermaid
sequenceDiagram
  participant A as 应用/存根解析器
  participant R as 递归解析器
  participant Root as 根服务器
  participant TLD as 顶级域服务器
  participant Auth as 权威服务器
  A->>R: 查询 www.example.com A/AAAA
  alt 缓存命中
    R-->>A: 缓存记录
  else 缓存未命中
    R->>Root: 查询
    Root-->>R: .com 委派
    R->>TLD: 查询
    TLD-->>R: example.com 委派
    R->>Auth: 查询
    Auth-->>R: A/AAAA 与 TTL
    R-->>A: 返回并缓存
  end
```

## 常见资源记录

| 记录 | 用途 | 关键边界 |
| --- | --- | --- |
| `A` / `AAAA` | 名称映射到 IPv4 / IPv6 | 同一名称可返回多个地址 |
| `CNAME` | 为名称设置规范名称别名 | 通常不能与同名其他数据并存，区域根使用受限 |
| `NS` | 声明区域的权威服务器 | 委派时可能需要胶水记录 |
| `MX` | 指定邮件接收服务器 | 值是主机名，不应直接写 IP |
| `TXT` | 携带文本策略或验证信息 | 常用于 SPF、域名所有权验证等 |
| `CAA` | 限制可为域名签发证书的 CA | 是证书签发策略，不替代证书校验 |
| `HTTPS` / `SVCB` | 描述服务端点和连接参数 | 可发布替代端点、ALPN 等现代服务信息 |

## 缓存与变化传播

记录的 TTL 表示缓存可以复用结果的时间。降低 TTL 只能影响之后取得新记录的缓存；已经缓存的旧 TTL 不会被远程强制清除。不存在的名称或记录也可能被负缓存，因此刚修复配置时仍可能短暂失败。

DNS 轮询可以返回多个地址，但它不感知单次请求是否成功，也不能单独承担健康检查、会话保持或精确负载均衡。

## 安全与隐私

- 传统 DNS 查询通常不加密，链路观察者可能看到查询名称。DNS over HTTPS（DoH）、DNS over TLS（DoT）和 DNS over QUIC（DoQ）保护客户端到递归解析器这一段。
- 加密 DNS 不保证递归解析器可信，也不隐藏后续连接的所有元数据。
- DNSSEC 为 DNS 数据提供来源认证和完整性校验，不负责加密查询内容，也不等同于 HTTPS。
- 浏览器、操作系统、运行时和递归解析器可能各自缓存，排查时应先确认到底是哪一层返回旧结果。

## Demo：查询记录与解析链路

```bash
dig example.com A
dig example.com AAAA
dig example.com NS
dig +trace example.com
```

关注输出中的 `ANSWER SECTION`、`AUTHORITY SECTION`、`status`、TTL 和实际响应服务器。`+trace` 让 `dig` 从根开始迭代查询，适合观察委派链路，但结果可能与本地递归解析器缓存或策略不同。

也可以只查看精简答案：

```bash
dig +short example.com A
```

## 常见故障

- `NXDOMAIN` 表示名称不存在；`NOERROR` 且答案为空可能只是该名称没有所查询的记录类型。
- 修改记录后部分用户仍访问旧地址，常见原因是多层缓存、负缓存或权威服务器配置不一致。
- 只有 IPv4 或 IPv6 路径异常时，双栈客户端的表现可能不同；应分别查询和测试 `A`、`AAAA`。
- CNAME 链过长会增加查询成本并扩大故障面；业务域名也不应把关键控制权委托给不可靠的外部域。

## 相关知识

- [网络分层与寻址](./01-网络分层与寻址.md)
- [HTTPS 与 TLS](./05-HTTPS与TLS.md)
- [缓存、代理与 CDN](./06-缓存代理与CDN.md)

## 参考资料

- [RFC 1034：Domain Names - Concepts and Facilities](https://www.rfc-editor.org/rfc/rfc1034.html)：理解 DNS 命名空间、区域、服务器与解析器模型。
- [RFC 1035：Domain Names - Implementation and Specification](https://www.rfc-editor.org/rfc/rfc1035.html)：查阅 DNS 消息与经典资源记录格式。
- [RFC 8484：DNS Queries over HTTPS](https://www.rfc-editor.org/rfc/rfc8484.html)：了解 DoH 如何通过 HTTPS 承载 DNS 查询。
- [RFC 4033：DNS Security Introduction and Requirements](https://www.rfc-editor.org/rfc/rfc4033.html)：建立 DNSSEC 能力与边界的整体认识。
