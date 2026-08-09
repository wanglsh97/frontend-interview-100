---
title: TCP、UDP 与 QUIC
description: 比较可靠字节流、无连接数据报和基于 UDP 的现代安全传输
---

# TCP、UDP 与 QUIC

传输协议把主机间的 IP 数据包提升为进程间通信。选择协议时，应关注可靠性、顺序、时延、拥塞控制、消息边界和部署环境，而不是简单判断谁“更快”。

## 能力对比

| 特性 | TCP | UDP | QUIC v1 |
| --- | --- | --- | --- |
| 抽象 | 可靠、有序字节流 | 独立数据报 | 安全连接内的多路可靠流 |
| 连接建立 | 三次握手 | 无连接握手 | 与 TLS 1.3 集成握手 |
| 丢包处理 | 重传并保持字节顺序 | 应用自行决定 | 每条流独立可靠交付 |
| 拥塞控制 | 内置 | 应用或上层协议负责 | 内置 |
| 加密 | 需配合 TLS | 需上层提供 | 传输握手集成 TLS 1.3 |
| 消息边界 | 不保留 | 保留数据报边界 | 流不保留写入边界；另有数据报扩展 |
| 典型用途 | HTTP/1.1、HTTP/2、数据库 | DNS、媒体、实时游戏 | HTTP/3、WebTransport |

## TCP 的可靠字节流

TCP 通过序列号、确认、重传、校验、流量控制和拥塞控制提供可靠有序字节流。

```mermaid
sequenceDiagram
  participant C as 客户端
  participant S as 服务端
  C->>S: SYN, seq=x
  S-->>C: SYN + ACK, seq=y, ack=x+1
  C->>S: ACK, ack=y+1
  Note over C,S: 连接建立后传输字节流
```

三次握手同步双方初始序列号并确认双向通信能力。关闭通常使用 FIN/ACK 分别结束两个方向；RST 表示异常终止。`TIME_WAIT` 让主动关闭方等待旧报文消失并能重发最终 ACK，它不是可以随意关闭的“浪费”。

TCP 不保留应用写入边界。一次 `send` 可能被多次读取，多次写入也可能被一次读取；应用协议必须用长度字段、分隔符或固定格式完成消息分帧。

同一 TCP 连接中的某个丢包会阻塞它之后的字节交付。HTTP/2 虽能在应用层多路复用，底层 TCP 丢包仍可能让所有 HTTP/2 流等待，这就是连接级队头阻塞。

## UDP 的数据报

UDP 只提供端口、多路复用和校验等最小能力，不保证到达、顺序、唯一性或拥塞控制。它保留数据报边界，适合“过期数据不值得重传”或需要自定义传输策略的场景。

“UDP 更快”并非普遍结论：若应用需要可靠性，就必须自行处理重传、乱序、拥塞和安全；设计不当还可能造成网络拥塞或放大攻击。

## QUIC 的连接与多路流

QUIC v1 构建在 UDP 之上，在用户态提供安全握手、可靠流、多路复用、流量与拥塞控制。HTTP/3 是 HTTP 语义在 QUIC 上的映射。

- 不同 QUIC 流分别排序和重传，一个流丢包通常不会阻塞其他流的数据交付。
- 连接 ID 让连接可以在客户端 IP 或端口变化时继续迁移，例如手机从 Wi-Fi 切换到移动网络。
- 首次连接通常用 1-RTT 完成安全握手；会话恢复可使用 0-RTT，但早期数据存在重放风险，只应承载可安全重放的操作。
- QUIC 使用 UDP，某些网络会阻断或严重限制 UDP，因此客户端需要合理的 TCP/HTTP 回退策略。

## Demo：观察 TCP 与 HTTP/3

查看 TCP 连接过程和 TLS/HTTP 协商：

```bash
curl -v --http2 https://example.com/
```

如果本机 `curl` 编译时支持 HTTP/3，可再执行：

```bash
curl -v --http3 https://cloudflare-quic.com/
```

使用 `curl --version` 检查 `Features` 是否包含 HTTP3。输出中的 `Connected to`、TLS 协商和 HTTP 版本可以帮助区分 DNS、传输连接与应用协议阶段；服务端或本地工具不支持时，HTTP/3 命令失败不代表普通 HTTPS 不可用。

## 选择边界

- 普通 Web 请求优先交给浏览器和 HTTP 栈协商版本，不应由业务代码猜测 TCP 或 QUIC。
- 可靠、有序的双向业务消息通常使用 WebSocket 即可；只有确实需要多流或不可靠数据报时才评估 WebTransport。
- 实时音视频更关心时延、抖动和 NAT 穿透，通常使用 WebRTC，而不是直接从浏览器操作 UDP。
- 无论使用哪种协议，都要处理超时、取消、背压、连接中断和应用级幂等。

## 相关知识

- [HTTP](./04-HTTP.md)
- [HTTPS 与 TLS](./05-HTTPS与TLS.md)
- [实时通信](./07-实时通信.md)

## 参考资料

- [RFC 9293：Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293.html)：查阅当前 TCP 基础规范与状态机。
- [RFC 768：User Datagram Protocol](https://www.rfc-editor.org/rfc/rfc768.html)：了解 UDP 的最小数据报服务。
- [RFC 9000：QUIC](https://www.rfc-editor.org/rfc/rfc9000.html)：理解 QUIC 连接、流、可靠性和迁移机制。
- [RFC 9308：Applicability of QUIC](https://www.rfc-editor.org/rfc/rfc9308.html)：了解 QUIC 的适用场景、UDP 回退和部署边界。
