---
domain: JavaScript 与 TypeScript
title: JavaScript
stage: foundation
status: complete
description: 建立 JavaScript 语言、对象模型、异步和模块系统的系统认知
---

# Lesson 04 · JavaScript

本课覆盖前端与 Node.js 共同依赖的 JavaScript 语言模型：先理解值、作用域和对象，再进入异步、模块、调试与语言演进。浏览器 DOM、Web API 和 TypeScript 类型系统不在本课展开。

## 知识大纲

- 语言运行模型
  - Primitive、Reference、Equality、Coercion、Expression 与严格模式
  - Lexical Scope、Closure、Execution Context、`this`、Call Stack 与内存边界
- 数据与抽象
  - Object、Prototype、Class、Property Descriptor、`Map`、`Set` 与 Weak Collection
  - Function、Higher-order Function、Iterator、Generator、Iterable 与函数式组合
- 异步与模块
  - Promise、`async`/`await`、Error Propagation、Cancellation 边界与并发组合
  - Event Loop、Task、Microtask、Rendering 与长任务
  - ESM、Dynamic Import、Module Resolution、Circular Dependency 与代码分割
- 维护与演进
  - Error Boundary、Stack、Source Map、Breakpoint 与运行时诊断
  - `Symbol`、`Proxy`、`Reflect`、Iterator Protocol 与 TC39 Proposal 成熟度

## 文档地图

1. [类型、值与类型转换](./01-类型值与类型转换.md)：理解语言中的值模型和隐式行为。
2. [作用域、闭包与 this](./02-作用域闭包与this.md)：梳理名字解析、状态保留和调用上下文。
3. [对象、原型与类](./03-对象原型与类.md)：建立 JavaScript 对象系统的统一模型。
4. [函数与函数式能力](./04-函数与函数式能力.md)：覆盖高阶函数、组合、纯度和不可变思路。
5. [集合、迭代器与生成器](./05-集合迭代器与生成器.md)：掌握数据遍历和惰性序列。
6. [Promise 与异步编程](./06-Promise与异步编程.md)：整理异步组合、错误和取消。
7. [事件循环与并发](./07-事件循环与并发.md)：理解任务调度、渲染时机和长任务。
8. [模块与代码组织](./08-模块与代码组织.md)：覆盖 ESM、动态导入和循环依赖。
9. [错误处理与调试](./09-错误处理与调试.md)：建立异常边界、日志和调试方法。
10. [元编程与语言演进](./10-元编程与语言演进.md)：了解 Proxy、Reflect、Symbol 和 TC39 提案。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- TypeScript 类型系统、浏览器宿主环境、引擎优化和 Worker 分别在独立课程展开。

## 延伸方向

- [Lesson 05 · TypeScript](../lesson05-TypeScript/index.md)：在 JavaScript 运行时模型之上建立静态类型设计。
- [Lesson 06 · 浏览器与 Web API](../lesson06-浏览器与WebAPI/index.md)：学习 DOM、事件、Web API、渲染与页面生命周期。
- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)：继续理解包、构建、调试、测试与发布中的 JavaScript 工程实践。
