---
domain: DevOps 与云
title: DevOps、云与可观测性
stage: advanced
status: complete
description: 从命令行、容器和流水线走向云部署、观测和可靠性交付
---

# Lesson 24 · DevOps、云与可观测性

本课覆盖 Shell、Nginx、Docker、GitHub Actions、云服务、Kubernetes、发布策略和可观测性，让全栈应用能够稳定交付和运行。工具与云厂商会演进，但最小权限、可回滚发布、可观测信号和基于用户影响的可靠性目标是长期能力。

## 知识大纲

- Linux、Shell、进程、文件、网络和 Nginx
- Docker、Compose、镜像、容器、卷和网络
- CI/CD、GitHub Actions、制品、环境和秘密
- AWS/云服务、Serverless、Kubernetes 和云原生
- 灰度、蓝绿、金丝雀、回滚和数据库变更
- 日志、指标、追踪、告警、SLO、安全和成本

## 文档地图

1. [Linux、Shell 与 Nginx](./01-Linux-Shell与Nginx.md)：掌握服务运行所需的系统和反向代理基础。
2. [Docker 与 Docker Compose](./02-Docker与Compose.md)：构建、运行和编排本地容器环境。
3. [CI、CD 与 GitHub Actions](./03-CI-CD与GitHubActions.md)：自动检查、构建、发布和部署。
4. [云服务与 AWS 基础](./04-云服务与AWS基础.md)：理解计算、存储、网络、数据库和权限服务。
5. [Serverless 与边缘计算](./05-Serverless与边缘计算.md)：选择函数、边缘和长驻服务。
6. [Kubernetes 与云原生](./06-Kubernetes与云原生.md)：建立声明式部署、服务和弹性基础。
7. [发布策略与回滚](./07-发布策略与回滚.md)：管理灰度、蓝绿、金丝雀和数据兼容。
8. [日志、指标与追踪](./08-日志指标与追踪.md)：连接三大信号和请求链路。
9. [告警、SLO 与故障响应](./09-告警SLO与故障响应.md)：用用户影响和错误预算治理可靠性。
10. [云安全与成本](./10-云安全与成本.md)：控制身份、网络、秘密、供应链和资源成本。

## 适合层级

- 前端开发者：这是基础，必掌握。能够读懂 CI、部署环境、日志与回滚信息，并安全交付静态或 SSR 应用。
- 全栈、Agent 与技术负责人：需要掌握容器、云、观测、发布风险和故障处理。

## 课程边界

- 深层分布式系统原理和数据一致性在 [Lesson 26](../lesson26-系统设计与分布式系统/index.md) 展开；应用接口、身份与数据建模分别连接 [Lesson 19](../lesson19-API设计与后端基础/index.md)、[Lesson 16](../lesson16-Web安全与身份/index.md) 和 [Lesson 20](../lesson20-数据库与缓存/index.md)。
