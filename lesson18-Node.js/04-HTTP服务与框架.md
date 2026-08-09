---
title: HTTP 服务与框架
description: 从原生 HTTP 到框架路由建立可取消、可验证和可维护的服务入口
---

# HTTP 服务与框架

框架能组织路由、Schema 和中间件，却不能替代正确的 HTTP 状态码、输入校验、超时和授权设计。

## 核心知识

- Node 的 `http` 模块最接近请求、响应与 Socket；Express 强调中间件生态，Fastify 强调 Schema 与性能，NestJS 提供模块和依赖注入结构。选型应服务团队边界与维护成本。
- 每个请求必须设定 Body 限制、输入校验、超时与错误边界；不要把 JSON Parse、下游调用或大文件上传视为无成本操作。
- 客户端断开、服务关闭或上游超时应传播 Abort Signal，停止不再需要的 I/O，避免后台继续消耗资源。
- 健康检查应区分进程存活与能否接收流量；Readiness 不应在依赖尚未可用时返回成功。

## Demo：最小 JSON 服务与请求上限

```js
import http from 'node:http';

http.createServer({ maxHeaderSize: 8 * 1024 }, (req, res) => {
  if (req.method !== 'GET' || req.url !== '/health') { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true }));
}).listen(3000);
```

运行后访问 `/health` 与其他路径，分别应返回 `200` 和 `404`。真实 API 还需要路由、Body Size Limit、Schema、认证、超时、日志与错误响应的一致约定。

## 相关知识

- [中间件、错误与日志](./05-中间件错误与日志.md)
- [API 设计与后端基础](../lesson19-API设计与后端基础/index.md)

## 参考资料

- [Node.js：HTTP](https://nodejs.org/api/http.html)：查阅服务、请求、响应和连接行为。
- [Fastify Documentation](https://fastify.dev/docs/latest/)：了解 Schema 驱动路由与插件模型。

