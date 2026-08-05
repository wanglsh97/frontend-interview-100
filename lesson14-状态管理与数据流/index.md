---
domain: 框架与状态管理
title: 状态管理与数据流
stage: advanced
status: complete
description: 区分本地、全局、服务端和持久状态并设计可预测数据流
---

# Lesson 14 · 状态管理与数据流

本课不绑定单一状态库，而是根据状态来源、生命周期、一致性和可分享性选择组件状态、全局状态、查询缓存和状态机。优先减少状态，再选择存放状态的工具。

## 知识大纲

- 状态模型
  - UI/Local、Shared Client、Server、URL、Form、Persistent、Derived State、Single Source of Truth 与 Ownership
  - Mutation、Immutable Update、Selector、Subscription、Render Scope、Serialization 与 Debugging
- 客户端与服务端状态
  - Global Store、Atom、Signal、Context、Event Store、State Library 与框架集成边界
  - Query Key、Cache、Stale/Fresh、Invalidation、Prefetch、Pagination、Optimistic Update、Rollback 与 Error
- 流程与同步
  - URL、Form、Storage、Broadcast、State Machine、Event、Guard、Effect、Cancellation、Race 与 Idempotency
  - Offline、Local-first、Sync、Outbox、Conflict、CRDT、Merge、Retry 与用户可见一致性

## 文档地图

1. [状态分类与数据流](./01-状态分类与数据流.md)：区分展示、业务、服务端和持久状态。
2. [全局、原子与 Signals 状态](./02-全局原子与Signals状态.md)：比较主流客户端状态模型。
3. [服务端状态与查询缓存](./03-服务端状态与查询缓存.md)：管理请求、失效、预取和乐观更新。
4. [表单、URL 与持久状态](./04-表单URL与持久状态.md)：把状态放入正确载体。
5. [状态机与复杂流程](./05-状态机与复杂流程.md)：显式表达互斥状态和事件转移。
6. [异步并发与竞态](./06-异步并发与竞态.md)：处理取消、乱序、去重和一致性。
7. [离线与本地优先](./07-离线与本地优先.md)：覆盖乐观写入、同步和冲突解决。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 框架基础、数据库事务和分布式一致性分别在其他课程展开。

## 延伸方向

- [Lesson 10 · 前端框架](../lesson10-前端框架/index.md)：在 Component Tree、Router 和 Effect 中放置状态。
- [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)：连接服务端数据、错误模型和 Mutation Contract。
- [Lesson 26 · 系统设计与分布式系统](../lesson26-系统设计与分布式系统/index.md)：继续理解一致性、冲突与分布式同步。
