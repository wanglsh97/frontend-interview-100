---
domain: 框架与状态管理
title: 前端框架
stage: foundation
status: complete
description: 建立组件、响应式、渲染和元框架的统一选择框架
---

# Lesson 10 · 前端框架

本课不要求同时精通所有框架，而是先建立组件、状态、渲染和路由的共同模型，再选择一个主流生态深入。框架 API 会变化，课程优先保留稳定的设计约束和可迁移能力。

## 知识大纲

- 共同模型
  - Declarative UI、Component、Props、State、Derived State、Effect、Render、Commit 与 Identity
  - Composition、Lifecycle、Error Boundary、Accessibility、Testing 与性能边界
- 框架生态
  - React：Function Component、Hooks、Concurrent Rendering、Server Components 与生态约定
  - Vue：Reactivity、Composition API、Template、SFC、Transition 与生态约定
  - Angular/Svelte：编译、DI、Signals、Template、团队结构与适用边界
- 应用与元框架
  - Router、Form、Data Loading、Cache、Error、Code Splitting、SSR/CSR/SSG/Streaming
  - Next.js/Nuxt 的 Server/Client Boundary、Route Convention、部署和全栈风险
- 决策与演进
  - 选型指标、升级、渐进迁移、Design System、依赖治理和长期维护

## 文档地图

1. [框架共同模型](./01-框架共同模型.md)：理解组件、状态、渲染和副作用。
2. [React 生态](./02-React生态.md)：覆盖组件、Hooks、并发能力和常用生态。
3. [Vue 生态](./03-Vue生态.md)：覆盖响应式、组合式 API、模板和常用生态。
4. [Angular 与 Svelte](./04-Angular与Svelte.md)：了解不同框架的设计取向和适用团队。
5. [路由、表单与数据加载](./05-路由表单与数据加载.md)：整理框架应用的通用功能。
6. [Next.js 与 Nuxt](./06-Next与Nuxt.md)：理解元框架、服务端渲染和全栈边界。
7. [框架选型与迁移](./07-框架选型与迁移.md)：基于团队、产品和生态做长期决策。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 状态架构、构建原理和框架内部机制在后续课程展开。

## 延伸方向

- [Lesson 14 · 状态管理与数据流](../lesson14-状态管理与数据流/index.md)：继续处理客户端状态、服务端状态和复杂流程。
- [Lesson 12 · 构建工具与编译](../lesson12-构建工具与编译/index.md)：理解框架编译、Bundle 与代码分割。
- [Lesson 25 · 前端架构与大型应用](../lesson25-前端架构与大型应用/index.md)：将框架能力放进大型应用边界与演进策略。
