---
domain: 跨端与桌面
title: 跨端与桌面应用
stage: advanced
status: complete
description: 在 Web、移动、小程序和桌面之间复用能力并保留平台体验
---

# Lesson 23 · 跨端与桌面应用

本课比较 PWA、小程序、React Native、Flutter、Electron、Tauri 和 WebView 混合方案，重点是共享边界与平台差异。跨端不是“一次编写、处处相同”：设备权限、输入方式、生命周期、分发与安全策略仍需在目标平台验证。

## 知识大纲

- 响应式 Web、PWA、离线、安装和设备能力
- 小程序运行时、分包、平台 API 和审核
- React Native、Flutter 与原生渲染
- Electron、Tauri 与桌面安全
- WebView、JS Bridge、原生模块和多端架构
- 发布、更新、签名、权限和平台体验

## 文档地图

1. [PWA 与可安装 Web](./01-PWA与可安装Web.md)：覆盖 Manifest、Service Worker、离线和安装。
2. [小程序](./02-小程序.md)：理解宿主运行时、平台能力和发布限制。
3. [React Native 与 Flutter](./03-ReactNative与Flutter.md)：比较共享 UI 和原生渲染方案。
4. [Electron 与 Tauri](./04-Electron与Tauri.md)：构建桌面应用并控制进程和安全边界。
5. [WebView 与 JS Bridge](./05-WebView与JSBridge.md)：设计 Web 与原生通信协议。
6. [原生模块与平台能力](./06-原生模块与平台能力.md)：接入设备、系统和后台任务。
7. [多端架构与代码复用](./07-多端架构与代码复用.md)：决定共享业务、状态、UI 和平台实现边界。
8. [发布、更新与平台体验](./08-发布更新与平台体验.md)：管理商店、签名、自动更新和输入差异。

## 适合层级

- Web 前端：这是基础，必掌握。能够判断 PWA、WebView 与原生容器的边界，并处理离线、权限和发布差异。
- 跨端工程师：至少深入掌握一种移动或桌面方案，以及对应的调试、签名与安全模型。

## 课程边界

- 不教授完整原生平台开发，重点是前端技术向多端延伸的边界。
- 图形、媒体和设备性能详见 [Lesson 22](../lesson22-图形3D与音视频/index.md)，部署与运行观测详见 [Lesson 24](../lesson24-DevOps云与可观测性/index.md)，应用安全基线详见 [Lesson 16](../lesson16-Web安全与身份/index.md)。
