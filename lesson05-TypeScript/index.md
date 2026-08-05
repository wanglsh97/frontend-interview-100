---
domain: JavaScript 与 TypeScript
title: TypeScript
stage: foundation
status: complete
description: 用渐进类型系统表达业务约束并改善大型 JavaScript 工程
---

# Lesson 05 · TypeScript

本课从类型推断和收窄出发，覆盖泛型、类型运算、声明文件与工程配置。重点是让类型表达真实约束，并明确它在 JavaScript 运行时之前停止。

## 知识大纲

- 类型系统基础
  - Inference、Annotation、Structural Typing、`unknown`、`any`、`never`、联合与交叉
  - Control-flow Narrowing、Type Guard、Discriminated Union 与穷尽性检查
- 可复用抽象
  - Interface、Type Alias、Generic、Constraint、Variance 与 API 边界
  - `keyof`、`typeof`、Indexed Access、Mapped Type、Conditional Type、Template Literal Type
- 工程与运行时边界
  - Module、`.d.ts`、第三方类型、Declaration Merging 与类型发布
  - `tsconfig`、Strict Mode、Project Reference、Incremental Build 与构建集成
  - 外部输入、Schema、Type Assertion 与静态类型失效的位置

## 文档地图

1. [类型模型与类型推断](./01-类型模型与类型推断.md)：理解 TypeScript 如何描述和推断值。
2. [联合类型与类型收窄](./02-联合类型与类型收窄.md)：用控制流表达互斥业务状态。
3. [接口、类型别名与泛型](./03-接口类型别名与泛型.md)：建立可复用类型抽象。
4. [类型运算与工具类型](./04-类型运算与工具类型.md)：掌握映射、条件和模板类型的实用范围。
5. [模块与声明文件](./05-模块与声明文件.md)：维护包、全局和第三方类型。
6. [工程配置与项目引用](./06-工程配置与项目引用.md)：理解 tsconfig、严格模式和大型项目编译。
7. [运行时校验与 Schema](./07-运行时校验与Schema.md)：连接静态类型、外部输入和数据契约。
8. [类型设计与维护边界](./08-类型设计与维护边界.md)：避免过度抽象、断言滥用和编译性能问题。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- JavaScript 运行行为和 API Schema 设计分别在语言与后端课程展开。

## 延伸方向

- [Lesson 04 · JavaScript](../lesson04-JavaScript/index.md)：静态类型不能替代 JavaScript 的运行时语义。
- [Lesson 09 · 模块与包管理](../lesson09-模块与包管理/index.md)：继续理解 Package、入口与依赖解析。
- [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)：在服务边界定义 Schema、错误模型和契约。
