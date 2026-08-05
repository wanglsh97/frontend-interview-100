---
title: Three.js 与 3D 场景
description: 用 Scene、Camera、Geometry、Material、Light 和资源生命周期组织可维护的 3D 内容
---

# Three.js 与 3D 场景

Three.js 封装 WebGL 常见工作流，但 Scene 中的对象、Texture 和 Geometry 仍占用 CPU/GPU 资源，需要显式生命周期管理。

## 核心知识

- Scene 管理对象层级，Camera 决定视图，Geometry 提供网格，Material 定义表面，Light 与 Environment 影响照明。
- glTF 是 Web 3D 常用传输格式；模型、纹理、动画与 Draco/KTX2 压缩需在加载时间、显存和视觉质量间权衡。
- Render Loop 用 `requestAnimationFrame` 驱动，暂停不可见场景；Resize 时更新 Renderer Size、DPR 和 Camera Aspect。
- 移除对象后调用 `geometry.dispose()`、`material.dispose()`、`texture.dispose()`，并清理事件与 Loader，避免 GPU Memory 泄漏。

## Demo：释放 Mesh 资源

```js
scene.remove(mesh);
mesh.geometry.dispose();
mesh.material.dispose();
renderer.renderLists.dispose();
```

切换模型多次后观察浏览器 GPU Memory 或 Three.js Renderer Info，资源计数不应持续增长。共享 Geometry/Material 不能在仍被其他 Mesh 使用时提前释放。

## 参考资料

- [Three.js Manual](https://threejs.org/manual/)：学习场景、相机、材质、加载和资源管理。
- [Khronos glTF](https://www.khronos.org/gltf/)：了解 glTF 资产格式与生态。

