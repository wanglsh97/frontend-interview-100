---
title: WebAssembly 执行模型
description: 理解 Module、Instance、Linear Memory、Import/Export 与宿主 Runtime 的边界
---

# WebAssembly 执行模型

WebAssembly 是可移植的二进制指令格式与执行模型，Module 必须由宿主提供 I/O、DOM、网络和资源访问；它不是直接替代浏览器 API 的语言。

## 核心知识

- Module 是可验证的代码与声明，Instance 将其与 Import、Memory、Table 和 Global 绑定；同一 Module 可多次实例化。
- Linear Memory 是可增长的连续字节区，WASM 与 JavaScript 共享数据时要处理 Buffer View、Pointer、长度与 Memory Growth 导致的 View 失效。
- Import/Export 定义宿主边界；频繁跨边界调用和对象序列化可能抵消计算收益，应批量传输或减少往返。
- Browser、Node、WASI 等宿主提供的能力不同；加载、线程、SIMD、GC 与 Component Model 需按目标 Runtime 检测与降级。

## Demo：实例化 Module

```js
const response = await fetch('/math.wasm');
const { instance } = await WebAssembly.instantiateStreaming(response, {});
console.log(instance.exports.add(2, 3));
```

服务器必须发送 `application/wasm`；若 MIME 不正确可改用 `WebAssembly.instantiate` 的 ArrayBuffer Fallback，并记录加载与初始化耗时。

## 参考资料

- [MDN：WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly)：理解浏览器中的 Module、Memory 与 JavaScript API。
- [WebAssembly Specification](https://webassembly.github.io/spec/core/)：查阅 Core Execution Model 与 Binary Format。
