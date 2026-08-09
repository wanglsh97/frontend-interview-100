---
title: WASM 工具链与发布
description: 使用 wasm-bindgen、WASI、产物优化与渐进加载交付可维护的 WASM 模块
---

# WASM 工具链与发布

WASM 工具链决定 ABI、绑定代码、产物大小和运行时兼容；选择工具时应先确定 Browser、Node、WASI 或嵌入式 Runtime 目标。

## 核心知识

- `wasm-pack`/`wasm-bindgen` 面向 Rust 与 JavaScript Binding，生成 `.wasm` 和 Glue Code；生成物应由构建流程管理而非手工编辑。
- WASI 提供标准化的系统接口方向，但浏览器不是完整 WASI Host；权限、文件、网络和 Component Model 支持取决于具体 Runtime。
- 使用 `wasm-opt`、Tree Shaking、Compression 和 Lazy Loading 控制下载与编译成本；优化前保留 Source Map、符号和可复现构建证据。
- 发布需设置正确 MIME、Cache Strategy、Integrity/供应链校验和 Browser Fallback；WASM 加载失败不能使核心 UI 白屏。

## Demo：构建并检查产物

```bash
wasm-pack build --target web
ls -lh pkg/*.wasm pkg/*.js
```

记录优化前后包体与启动时间，并在部署服务器验证 `.wasm` 的 `Content-Type: application/wasm`。不同 Target 的 Glue Code 不应混用。

## 参考资料

- [wasm-bindgen Guide](https://rustwasm.github.io/docs/wasm-bindgen/)：查阅 Rust/JS Binding 与生成物。
- [WASI](https://wasi.dev/)：了解 WASI 的目标、标准和生态状态。
