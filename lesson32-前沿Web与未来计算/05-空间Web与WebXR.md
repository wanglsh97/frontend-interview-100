---
title: 空间 Web 与 WebXR
description: 用设备能力、沉浸模式、输入、舒适性和 Fallback 评估空间交互应用
---

# 空间 Web 与 WebXR

WebXR 连接浏览器与 VR/AR 设备，但设备支持、权限、输入、追踪质量和用户舒适性差异很大；2D Web Fallback 必须仍可完成核心任务。

## 核心知识

- WebXR Session 可为 `immersive-vr`、`immersive-ar` 或 Inline；Capability、Reference Space、Hit Test、Hand/Controller Input 均需运行时检测。
- 空间 UI 需要考虑 Motion Sickness、视觉焦点、可达范围、文字大小、帧率、遮挡、光照和安全边界，不能直接把桌面 UI 放到 3D 场景。
- Camera、Depth、Location 等环境数据具有隐私与物理安全风险；仅请求必要 Feature、说明用途并限制存储和上传。
- 资源、Shader、帧循环和设备发热影响移动/头显体验；未进入 XR 时回退到 Canvas/DOM 或普通任务流。

## Demo：检测沉浸式支持

```js
const supported = await navigator.xr?.isSessionSupported('immersive-vr');
if (supported) showEnterVr(); else show2dExperience();
```

在无头显、拒绝权限、追踪丢失和低帧率环境测试；进入/退出 Session 后释放资源、恢复焦点并保存用户进度。

## 参考资料

- [WebXR Device API](https://www.w3.org/TR/webxr/)：查阅 Session、Input、Reference Space 与权限模型。
- [Immersive Web](https://immersiveweb.dev/)：跟踪 WebXR 相关规范与实现状态。
