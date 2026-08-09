---
domain: 工程化与质量
title: 模块与包管理
stage: foundation
status: complete
description: 理解 JavaScript 模块、依赖解析、版本和包发布生态
---

# Lesson 09 · 模块与包管理

本课连接 JavaScript Module System 与 npm 生态，覆盖 Resolution、Package Contract、版本、安装、发布和供应链治理。

## 知识大纲

- Module 与 Resolution
  - ESM、CommonJS、Static/Dynamic Import、Interop、Module Cache 与 Runtime 边界
  - Specifier、Node Resolution、`exports`、`imports`、Conditional Export、Import Map 与 Deep Import
- Package 与安装
  - `package.json`、`type`、`main`、`module`、`types`、Dependency Type、Peer Dependency 与 Script
  - SemVer、Range、Lockfile、Integrity、Registry、npm/Yarn/pnpm、Cache 与 Workspace
- 发布与治理
  - Library Public API、Dual Package、Type Declaration、Build Artifact、Publish、Deprecation 与迁移
  - Upgrade、Audit、Provenance、License、SBOM、维护者与供应链风险

## 文档地图

1. [ESM 与 CommonJS](./01-ESM与CommonJS.md)：比较模块语义、加载和互操作。
2. [模块解析与 Package Exports](./02-模块解析与PackageExports.md)：理解包入口和条件导出。
3. [package.json 与依赖类型](./03-package-json与依赖类型.md)：梳理项目元数据和依赖边界。
4. [语义化版本与锁文件](./04-语义化版本与锁文件.md)：管理版本范围和可复现安装。
5. [npm、Yarn 与 pnpm](./05-包管理器.md)：比较依赖布局、缓存和 workspace。
6. [包发布与库设计](./06-包发布与库设计.md)：准备入口、类型、产物和发布流程。
7. [依赖安全与许可证](./07-依赖安全与许可证.md)：识别供应链、漏洞和合规风险。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 打包优化和 Monorepo 任务编排分别放在构建与工程化课程。

## 延伸方向

- [Lesson 04 · JavaScript](../lesson04-JavaScript/index.md)：理解 ESM 的语言层语义与 Module Graph。
- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)：继续处理项目结构、Workspace 和依赖治理。
- [Lesson 12 · 构建工具与编译](../lesson12-构建工具与编译/index.md)：将 Package Entry 与构建产物、代码分割连接起来。
