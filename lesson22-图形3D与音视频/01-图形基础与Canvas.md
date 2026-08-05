---
title: 图形基础与 Canvas
description: 用像素、坐标、颜色与绘制状态理解二维图形和位图渲染
---

# 图形基础与 Canvas

Canvas 是即时模式位图 API：绘制操作改变像素而非保留图形对象，交互、缩放和无障碍需要由应用维护数据模型。

## 核心知识

- 屏幕坐标通常以左上为原点，Canvas 坐标与 CSS 像素、设备像素比和 Transform 共同决定实际清晰度。
- RGB 描述颜色通道，Alpha 描述透明度；预乘 Alpha、颜色空间和合成模式会影响边缘、渐变与混合效果。
- Canvas 的 Path、Fill、Stroke、Clip、Transform 和状态栈可组合二维绘制；频繁创建对象或全画布重绘会影响帧耗时。
- Canvas 没有内建语义。为可交互图形提供 DOM 控件、焦点、文字说明和数据表替代。

## Demo：适配 Device Pixel Ratio

```js
const dpr = devicePixelRatio || 1;
canvas.width = 320 * dpr; canvas.height = 180 * dpr;
canvas.style.width = '320px'; canvas.style.height = '180px';
const ctx = canvas.getContext('2d');
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
ctx.fillRect(20, 20, 100, 60);
```

在高 DPI 设备上比较位图是否清晰；Resize 后应重新设置 Buffer 与 Transform，不能不断累加 `scale()`。

## 参考资料

- [MDN：Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)：查阅 Canvas 绘制、状态和性能 API。

