---
title: JavaScript 与 WASM 互操作
description: 以 ABI、数据布局、批量传输和错误边界控制 JS/WASM 调用成本
---

# JavaScript 与 WASM 互操作

JS/WASM 边界是性能和维护性的核心：语言间调用、内存复制、对象转换和错误传播都有成本，计算核心越小越容易验证收益。

## 核心知识

- WASM Core Import/Export 主要传递数字类型，复杂数据通过 Linear Memory、Handle 或 Binding Tool 转换；ABI 由 Toolchain 定义，不能手工猜测布局。
- `Uint8Array`、`TypedArray` 与 Memory View 用于批量字节数据；Memory Grow 后重建 View，避免使用指向旧 Buffer 的引用。
- 减少细粒度跨边界调用，优先一次传入 Buffer、长度与配置；将 DOM、Network、State Management 保留在 JavaScript 层。
- Panic/Error、Ownership 与资源释放需要映射为可诊断的 JS Result；WASM 不应让未捕获错误破坏主应用体验。

## Demo：传递字节 Buffer

```js
const bytes = new Uint8Array(await file.arrayBuffer());
const result = wasm.decode(bytes);
```

对小文件和大文件分别测量 Copy、Decode 与 UI Blocking 时间；若 `decode` 同步耗时过长，移入 Worker 并设计 Transfer/取消协议。

## 参考资料

- [Rust and WebAssembly Book](https://rustwasm.github.io/docs/book/)：学习 wasm-bindgen、内存与 JavaScript 互操作。
- [MDN：TypedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray)：理解二进制数据 View 与 Buffer。
