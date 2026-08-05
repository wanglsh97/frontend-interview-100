---
title: SVG、Canvas 与渲染选型
description: 按元素数量、语义、交互、导出和性能选择保留模式或即时模式渲染
---

# SVG、Canvas 与渲染选型

SVG、Canvas 和 WebGL 都能画图，但它们的 DOM 语义、内存、交互与绘制模型不同；不要只按“数据点数量”机械决定。

## 核心知识

- SVG 是保留模式 DOM，元素可直接获取语义、CSS、事件与无障碍支持，适合中小规模、可检查和可导出的图形。
- Canvas 是即时模式位图，单次绘制成本低，适合大量点或频繁重绘；Hit Test、Tooltip、Accessibility 与响应式需自行建立数据层。
- WebGL 适合更大规模并行图形计算，但 GPU Buffer、Shader、Picking 与设备兼容性增加工程复杂度。
- 选择还取决于动画、打印/导出、SSR、测试、团队熟悉度和用户设备。Hybrid 方案可用 SVG 承担标签与交互，Canvas 绘制密集数据。

## Demo：Canvas 使用 DPR 保持清晰

```js
const dpr = window.devicePixelRatio || 1;
canvas.width = width * dpr;
canvas.height = height * dpr;
canvas.style.width = `${width}px`;
canvas.style.height = `${height}px`;
context.scale(dpr, dpr);
```

在高 DPI 屏幕上比较未处理与处理后的线条清晰度。尺寸变化时要重设 Transform 或使用 `setTransform`，避免重复 `scale` 造成坐标累积。

## 相关知识

- [大规模与实时数据](./06-大规模与实时数据.md)
- [可视化可访问性与可信表达](./08-可视化可访问性与可信表达.md)

## 参考资料

- [MDN：SVG](https://developer.mozilla.org/en-US/docs/Web/SVG)：理解 SVG 元素、可扩展与可访问的图形基础。
- [MDN：Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)：查阅 Canvas 绘制与位图模型。

