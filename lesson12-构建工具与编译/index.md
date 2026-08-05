---
domain: 工程化与质量
title: 构建工具与编译
stage: advanced
status: outline
description: 理解模块图、转换、打包、分包和现代前端工具链
---

# Lesson 12 · 构建工具与编译

本课从构建流水线和模块图出发，比较 Vite、Webpack、Rspack、Rollup、Rolldown、esbuild 和 Babel 等工具的职责。

## 知识大纲

- 解析、转换、模块图、Chunk 图和产物生成
- 开发服务器、HMR、按需编译和增量缓存
- 打包、Tree Shaking、代码分割和资源处理
- 转译、兼容目标、polyfill 和 Source Map
- Rust/Go 工具链、插件生态和迁移策略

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

- 业务前端会配置 Vite 等主流工具即可；工程化和基础设施方向需要理解模块图、插件和性能诊断。

## 课程边界

- 包管理、工程规范和运行时性能分别在其他课程展开。

