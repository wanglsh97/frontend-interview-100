---
domain: 工程化与质量
title: 模块与包管理
stage: foundation
status: outline
description: 理解 JavaScript 模块、依赖解析、版本和包发布生态
---

# Lesson 09 · 模块与包管理

本课连接代码模块化与 npm 生态，覆盖 package.json、依赖类型、锁文件、包管理器和库发布。

## 知识大纲

- ESM、CommonJS、模块解析和条件导出
- package.json、依赖类型、语义化版本和锁文件
- npm、Yarn、pnpm 的安装模型和 workspace
- 包发布、类型、入口、产物和兼容性
- 依赖升级、供应链风险和许可证

## 文档地图

1. [ESM 与 CommonJS](./01-ESM与CommonJS.md)：比较模块语义、加载和互操作。
2. [模块解析与 Package Exports](./02-模块解析与PackageExports.md)：理解包入口和条件导出。
3. [package.json 与依赖类型](./03-package-json与依赖类型.md)：梳理项目元数据和依赖边界。
4. [语义化版本与锁文件](./04-语义化版本与锁文件.md)：管理版本范围和可复现安装。
5. [npm、Yarn 与 pnpm](./05-包管理器.md)：比较依赖布局、缓存和 workspace。
6. [包发布与库设计](./06-包发布与库设计.md)：准备入口、类型、产物和发布流程。
7. [依赖安全与许可证](./07-依赖安全与许可证.md)：识别供应链、漏洞和合规风险。

## 适合层级

- 初级前端掌握 npm 和 package.json 即可；库作者与工程化方向需要深入模块解析、发布和依赖治理。

## 课程边界

- 打包优化和 Monorepo 任务编排分别放在构建与工程化课程。

