---
domain: 图形、音视频与可视化
title: 图形、3D 与音视频
stage: advanced
status: outline
description: 理解浏览器图形管线、3D 渲染、媒体处理、性能和实时通信
---

# Lesson 22 · 图形、3D 与音视频

本课覆盖 Canvas、WebGL、WebGPU、Three.js、图片、音频、视频、WebCodecs 和 WebRTC，为互动内容和高性能媒体应用建立地图。能力可用性因浏览器、设备、编解码器和权限而异，必须以降级路径和真实设备验证为前提。

## 知识大纲

- 像素、颜色、坐标、Canvas、SVG 和图像格式
- GPU 渲染管线、着色器、纹理、几何和矩阵
- Three.js、场景、材质、光照、动画和资源
- 音频、视频、容器、编解码、码率和流媒体
- Web Audio、WebCodecs、WebRTC 和媒体性能

## 文档地图

1. [图形基础与 Canvas](./01-图形基础与Canvas.md)：建立像素、坐标、颜色和二维绘制基础。
2. [WebGL 与 GPU 管线](./02-WebGL与GPU管线.md)：理解顶点、片元、纹理和渲染状态。
3. [Three.js 与 3D 场景](./03-Three与3D场景.md)：组织相机、几何、材质、光照和动画。
4. [WebGPU](./04-WebGPU.md)：了解现代 GPU 图形与计算能力。
5. [图片格式与图像处理](./05-图片格式与图像处理.md)：选择格式并处理压缩、解码和变换。
6. [音视频基础与流媒体](./06-音视频基础与流媒体.md)：理解容器、编解码、码率和自适应播放。
7. [Web Audio 与 WebCodecs](./07-WebAudio与WebCodecs.md)：构建帧级媒体处理和音频图。
8. [WebRTC](./08-WebRTC.md)：覆盖媒体采集、协商、连接和多人架构。
9. [图形与媒体性能](./09-图形与媒体性能.md)：诊断 CPU、GPU、带宽和内存瓶颈。

## 适合层级

- 前端开发者：这是基础，必掌握。能够正确使用 Canvas、图片和媒体元素，并理解格式、性能和用户权限边界。
- 图形、互动与音视频工程师：需要深入 GPU、编解码、WebRTC、设备兼容与媒体性能。

## 课程边界

- 数据表达放在 [Lesson 21](../lesson21-数据可视化/index.md)，Rust/WASM 加速放在 [Lesson 27](../lesson27-Rust-WASM与高性能计算/index.md)。
- 本课不替代数字信号处理、3D 美术资产制作或媒体服务端转码运维。

## 延伸方向

- [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)：优化图片、解码、主线程与交付路径。
- [Lesson 23 · 跨端与桌面应用](../lesson23-跨端与桌面应用/index.md)：在移动端和桌面容器中处理硬件、权限与媒体差异。
