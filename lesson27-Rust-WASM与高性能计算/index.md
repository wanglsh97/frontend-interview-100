---
domain: 前沿与未来
title: Rust、WebAssembly 与高性能计算
stage: deep
status: outline
description: 用 Rust 和 WebAssembly 扩展 Web、工具链与计算密集场景
---

# Lesson 27 · Rust、WebAssembly 与高性能计算

本课覆盖 Rust 所有权与并发基础、WebAssembly 执行模型、JavaScript 互操作和高性能工具链，服务于前端基础设施和计算场景。

## 知识大纲

- Rust 类型、所有权、借用、生命周期和错误处理
- Trait、泛型、并发、异步和工程工具
- WebAssembly 模块、内存、导入导出和运行时
- JS/WASM 互操作、数据传输和组件模型
- 图像、音视频、解析、编译和端侧计算
- 性能分析、安全、发布和采用边界

## 文档地图

1. [Rust 语言基础](./01-Rust语言基础.md)：建立类型、所有权、借用和错误模型。
2. [Trait、泛型与并发](./02-Trait泛型与并发.md)：理解 Rust 的抽象和安全并发。
3. [WebAssembly 执行模型](./03-WebAssembly执行模型.md)：掌握模块、内存和宿主交互。
4. [JavaScript 与 WASM 互操作](./04-JavaScript与WASM互操作.md)：控制数据边界和调用成本。
5. [WASM 工具链与发布](./05-WASM工具链与发布.md)：使用 wasm-bindgen、WASI 和构建产物。
6. [高性能计算场景](./06-高性能计算场景.md)：覆盖解析、图像、媒体、压缩和科学计算。
7. [Rust 前端工具链](./07-Rust前端工具链.md)：理解高性能打包、转换和 Lint 工具。
8. [性能分析与采用边界](./08-性能分析与采用边界.md)：用测量判断是否值得跨语言实现。

## 适合层级

- 普通前端了解 WASM 定位即可；基础设施、图形、音视频和高性能方向需要进一步掌握 Rust 与互操作。

## 课程边界

- 不以完整 Rust 后端开发为目标，重点是 Web 和前端工程的结合点。

