---
title: WebGPU、WebNN 与端侧 AI
description: 按硬件、模型、隐私、包体、功耗和兼容性评估浏览器端计算与推理
---

# WebGPU、WebNN 与端侧 AI

WebGPU 提供图形与通用 GPU 计算能力，WebNN 面向神经网络加速抽象；两者的规范和设备实现成熟度不同，端侧 AI 需要严格的能力检测与 Fallback。

## 核心知识

- WebGPU 需处理 Adapter、Device、Feature、Limit、Device Lost 与 Shader 安全；GPU 可用不代表所有模型都适合本地执行。
- WebNN 依赖浏览器与底层后端支持，当前可用性与性能应按目标设备验证，不可作为通用生产基线。
- 端侧推理需权衡 Model Download、Cache、Memory、CPU/GPU、Battery、Thermal、隐私、更新和离线体验；小模型不必然低功耗。
- Model Input/Output、Weight、Cache 和 Telemetry 可能仍是敏感数据；本地执行减少传输但不消除设备共享、调试或恶意扩展风险。

## Demo：能力分级

```ts
const capability = navigator.gpu ? 'webgpu' : 'cpu-or-cloud';
logCapability(capability);
```

分别测量 WebGPU、CPU 与 Cloud Fallback 的质量、Latency、Memory、功耗和失败率；用户应能选择或理解数据处理位置。

## 参考资料

- [WebGPU Specification](https://www.w3.org/TR/webgpu/)：查阅 GPU API 的资源、能力与错误模型。
- [WebNN Specification](https://www.w3.org/TR/webnn/)：追踪 WebNN 的标准与接口范围。
