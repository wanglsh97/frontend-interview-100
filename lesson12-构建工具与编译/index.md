---
domain: 工程化与质量
title: 构建工具与编译
stage: advanced
status: complete
description: 理解模块图、转换、打包、分包和现代前端工具链
---

# Lesson 12 · 构建工具与编译

本课从构建流水线和 Module Graph 出发，比较 Vite、Webpack、Rspack、Rollup、Rolldown、esbuild、SWC、Oxc 和 Babel 的职责。工具会演进，课程优先解释输入、输出、缓存、兼容性与诊断的稳定模型。

## 知识大纲

- 构建模型
  - Resolve、Parse、Transform、Module Graph、Bundle、Chunk Graph、Asset、Emit 与 Plugin Hook
  - Development/Production Mode、Cache、Incremental Build、Determinism 与 Build Artifact
- Dev 与生态工具
  - Dev Server、Native ESM、Dependency Pre-bundle、HMR、Proxy、SSR 与开发/生产差异
  - Vite、Webpack/Rspack、Rollup/Rolldown、esbuild/SWC/Oxc 的职责、插件协议和迁移边界
- 交付与优化
  - Target、Syntax Transform、Polyfill、Browserslist、JSX、CSS/Asset、Source Map 与可调试性
  - Side Effect、Tree Shaking、Dynamic Import、Chunk、Preload、Bundle Budget、分析与回归

## 文档地图

1. [构建流水线与模块图](./01-构建流水线与模块图.md)：建立解析、转换、打包和输出模型。
2. [Vite 与开发服务器](./02-Vite与开发服务器.md)：理解原生 ESM、预构建和 HMR。
3. [Webpack 与 Rspack](./03-Webpack与Rspack.md)：覆盖 Loader、Plugin、Chunk 和兼容迁移。
4. [Rollup 与 Rolldown](./04-Rollup与Rolldown.md)：理解库打包和现代高性能实现。
5. [esbuild、SWC 与 Oxc](./05-esbuild-SWC与Oxc.md)：比较高性能解析转换工具。
6. [Babel 与兼容性](./06-Babel与兼容性.md)：整理语法转换、polyfill 和目标环境。
7. [Tree Shaking 与代码分割](./07-TreeShaking与代码分割.md)：优化模块边界和加载策略。
8. [Source Map 与构建诊断](./08-SourceMap与构建诊断.md)：定位产物体积、映射和构建性能问题。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 包管理、工程规范和运行时性能分别在其他课程展开。

## 延伸方向

- [Lesson 09 · 模块与包管理](../lesson09-模块与包管理/index.md)：理解 Package Entry、Resolution 和依赖安装。
- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)：将构建放入项目边界、缓存和研发效能系统。
- [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)：把 Bundle、Resource Loading 与真实用户性能连接起来。
