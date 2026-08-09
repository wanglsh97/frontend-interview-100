---
domain: Node.js 与后端
title: Node.js
stage: advanced
status: complete
description: 用服务端 JavaScript 构建 Web 服务、工具、任务和可观测的运行时能力
---

# Lesson 18 · Node.js

本课覆盖 Node.js 运行时、异步 I/O、流、模块、Web 服务和进程管理，为 BFF、CLI 和全栈开发建立基础。它强调单进程并发、取消与背压边界，不把异步 API 误解为无限并行。

## 知识大纲

- Node 运行时、事件循环、libuv 和线程池
- 模块、包、文件、Buffer、Stream 和背压
- HTTP 服务、框架、中间件和错误处理
- 进程、信号、Cluster、Worker Threads 和任务队列
- 日志、配置、安全、性能和 CLI 自动化

## 文档地图

1. [Node 运行时与事件循环](./01-Node运行时与事件循环.md)：理解异步 I/O、libuv 和任务调度。
2. [模块、文件与 Buffer](./02-模块文件与Buffer.md)：掌握服务端模块和二进制数据基础。
3. [Stream 与背压](./03-Stream与背压.md)：流式处理大数据并控制内存。
4. [HTTP 服务与框架](./04-HTTP服务与框架.md)：比较原生 HTTP、Express、Fastify 和 NestJS。
5. [中间件、错误与日志](./05-中间件错误与日志.md)：建立请求上下文和可诊断错误体系。
6. [进程、Worker 与任务队列](./06-进程Worker与任务队列.md)：利用多核并处理后台任务。
7. [CLI 与自动化](./07-CLI与自动化.md)：构建命令行、脚本和开发工具。
8. [Node 安全与性能](./08-Node安全与性能.md)：处理依赖、资源、阻塞和服务稳定性。

## 适合层级

- 前端开发者：这是基础，必掌握。能够编写文件脚本和有健康检查、错误处理的基础 HTTP 服务。
- 全栈与 Agent 工程师：需要掌握 Stream、并发、取消、日志和服务运行边界。

## 课程边界

- API 资源建模、数据库和分布式系统分别在后续课程展开；本课聚焦 Node.js 运行时与服务实现能力。
- 浏览器 JavaScript 的语言基础在 [Lesson 04](../lesson04-JavaScript/index.md) 展开，构建与包管理在 [Lesson 09](../lesson09-模块与包管理/index.md) 和 [Lesson 12](../lesson12-构建工具与编译/index.md) 展开。

## 延伸方向

- [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)：将 HTTP 服务延展为资源、权限和 BFF 设计。
- [Lesson 24 · DevOps 云与可观测性](../lesson24-DevOps云与可观测性/index.md)：将进程、日志和服务指标接入生产交付。
