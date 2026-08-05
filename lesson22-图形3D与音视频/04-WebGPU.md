---
title: WebGPU
description: 了解现代浏览器 GPU 图形与计算 API 的资源模型、能力边界和渐进采用策略
---

# WebGPU

WebGPU 以 Adapter、Device、Buffer、Texture、Pipeline 和 Command Buffer 提供更显式的 GPU 控制；它适合高性能图形和计算，但兼容性与工程成本必须评估。

## 核心知识

- Adapter 描述可用 GPU，Device 创建资源与队列；Render Pipeline 和 Compute Pipeline 分别执行图形与并行计算工作。
- WGSL 描述 Shader，Bind Group 管理资源绑定；显式 Buffer Usage、Texture Format 和 Pipeline Layout 提高可预测性，也增加配置复杂度。
- WebGPU 并非所有浏览器、设备和企业环境均可用；使用 Feature Detection，提供 WebGL、Canvas 或静态内容 Fallback。
- Device Lost、资源销毁、Buffer 映射和错误 Scope 是生产代码的一部分，不能只验证开发机上一帧能画出来。

## Demo：检测并请求 Device

```js
if (!navigator.gpu) throw new Error('WebGPU unavailable');
const adapter = await navigator.gpu.requestAdapter();
if (!adapter) throw new Error('No compatible GPU adapter');
const device = await adapter.requestDevice();
```

在支持与不支持设备测试并走不同 Fallback；不要把异常信息直接暴露给用户，记录能力与错误用于诊断即可。

## 参考资料

- [WebGPU Specification](https://www.w3.org/TR/webgpu/)：查阅 Device、Pipeline、Resource 与错误模型。
- [MDN：WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)：了解浏览器支持与 API 导览。

