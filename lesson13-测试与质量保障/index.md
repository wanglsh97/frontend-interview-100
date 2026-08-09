---
domain: 工程化与质量
title: 测试与质量保障
stage: advanced
status: complete
description: 用分层测试、自动检查和可诊断失败保护软件行为
---

# Lesson 13 · 测试与质量保障

本课从风险和用户行为出发组织测试，而不是追求覆盖率数字。测试提供行为证据，但不能替代生产监控、安全审查或人工产品判断。

## 知识大纲

- 风险与策略
  - Behavior、Risk、Cost、Feedback Loop、Test Pyramid/Testing Trophy、Boundary 与测试层级
  - Happy Path、Error Path、Regression、Contract、Mutation 与可观测失败
- 测试实现
  - Unit、Component、Integration、E2E、Browser/Device、Testability 与可访问查询
  - Mock、Spy、Stub、Fake、Fixture、Factory、Clock、Network、Database 与隔离策略
- 专项与治理
  - Visual Regression、Contract、Accessibility、Performance Smoke 与手工探索边界
  - Coverage、Flaky、Quarantine、Retry、Failure Artifact、CI Sharding、质量门禁与指标

## 文档地图

1. [测试策略与风险分层](./01-测试策略与风险分层.md)：选择合适层级覆盖关键行为。
2. [单元测试](./02-单元测试.md)：验证纯逻辑、边界和错误路径。
3. [组件与集成测试](./03-组件与集成测试.md)：围绕用户交互和模块协作建立测试。
4. [端到端测试](./04-端到端测试.md)：保护关键业务链路和真实浏览器行为。
5. [测试替身与数据管理](./05-测试替身与数据管理.md)：控制网络、时间、外部系统和测试数据。
6. [视觉、契约与可访问性测试](./06-专项测试.md)：覆盖 UI、接口契约和基础无障碍问题。
7. [覆盖率与不稳定测试治理](./07-覆盖率与不稳定测试治理.md)：提升测试信号质量和失败诊断能力。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 生产监控和故障响应放在可观测性与可靠性内容中。

## 延伸方向

- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)：将测试接入本地反馈、CI、缓存和研发效能。
- [Lesson 17 · 可访问性、国际化与设计系统](../lesson17-可访问性国际化与设计系统/index.md)：深入可访问性与设计契约。
- [Lesson 24 · DevOps 云与可观测性](../lesson24-DevOps云与可观测性/index.md)：将测试证据与发布、监控、告警和故障响应连接起来。
