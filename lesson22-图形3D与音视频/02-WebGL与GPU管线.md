---
title: WebGL 与 GPU 管线
description: 用 Buffer、Shader、纹理和渲染状态理解浏览器 GPU 图形管线
---

# WebGL 与 GPU 管线

WebGL 将顶点数据交给 GPU 的 Vertex Shader 和 Fragment Shader 处理；它提供高吞吐绘制，也带来状态、显存和调试复杂度。

## 核心知识

- Vertex Shader 处理顶点位置和属性，Rasterization 生成 Fragment，Fragment Shader 计算像素颜色；Buffer、Attribute、Uniform 和 Texture 在不同阶段提供数据。
- Matrix 处理 Model、View、Projection 变换；深度测试、混合、剔除和绘制顺序决定遮挡与透明物体结果。
- WebGL Context 可丢失，资源需能恢复；GPU 与浏览器设备能力差异大，必须处理 Feature Detection 和降级路径。
- 大量 Draw Call、状态切换、纹理上传和过度 Fragment 计算会成为瓶颈；用批处理、实例化和分析工具定位，而不是只减少 JavaScript。

## Demo：检测 WebGL 可用性

```js
const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
if (!gl) showFallback('当前设备不支持 WebGL，已切换到静态图。');
```

在不支持或禁用 WebGL 的环境中验证 Fallback，不能把 Context 获取成功等同于目标功能在所有设备上高性能可用。

## 参考资料

- [MDN：WebGL API](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)：理解 Context、Shader、Buffer 与兼容性。
- [WebGL Fundamentals](https://webglfundamentals.org/)：建立 GPU 管线和矩阵的实用心智模型。

