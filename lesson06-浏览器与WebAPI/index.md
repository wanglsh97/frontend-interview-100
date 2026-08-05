---
domain: 浏览器与网络
title: 浏览器与 Web API
stage: foundation
status: complete
description: 理解浏览器架构、渲染、页面生命周期和常用平台能力
---

# Lesson 06 · 浏览器与 Web API

本课把 JavaScript 放回浏览器宿主环境中，连接导航、渲染、事件、存储、Worker 和调试工具。网络协议、性能指标、应用安全与框架抽象只在此建立浏览器侧前置，不重复展开。

## 知识大纲

- 宿主与页面模型
  - Browser Process、Renderer、Site Isolation、Navigation、Document 与 Origin
  - HTML Parsing、DOM、CSSOM、Style、Layout、Paint、Compositing 与 Rendering
- 交互与生命周期
  - DOM Tree、Event Target、Capture、Bubble、Delegation、Default Action 与 Custom Event
  - Page Visibility、Page Lifecycle、BFCache、Observer 与资源清理
- 数据与后台能力
  - Cookie、Web Storage、IndexedDB、Cache API、Storage Quota 与 Permission
  - Dedicated Worker、Shared Worker、Service Worker、Worklet、Message 与生命周期
- 平台能力与诊断
  - Fetch、URL、File、Clipboard、Notification、Media、Geolocation、Permission 与 Feature Detection
  - Elements、Network、Sources、Performance、Memory、Application 与可复现排障

## 文档地图

1. [浏览器架构与导航](./01-浏览器架构与导航.md)：理解进程分工、站点隔离和导航生命周期。
2. [解析、渲染与合成](./02-解析渲染与合成.md)：连接 DOM、CSSOM、布局、绘制和合成。
3. [DOM 与事件系统](./03-DOM与事件系统.md)：覆盖节点操作、事件传播和事件委托。
4. [页面生命周期与观察器](./04-页面生命周期与观察器.md)：整理可见性、卸载和各类 Observer。
5. [浏览器存储与 Cookie](./05-浏览器存储与Cookie.md)：比较 Cookie、Web Storage、IndexedDB 和缓存。
6. [Worker 与后台能力](./06-Worker与后台能力.md)：区分 Web Worker、Service Worker 和 Worklet。
7. [常用 Web API](./07-常用WebAPI.md)：建立文件、剪贴板、通知、设备和权限能力地图。
8. [DevTools 与浏览器调试](./08-DevTools与浏览器调试.md)：系统使用元素、网络、性能和内存工具。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 网络协议、Web 性能和安全治理分别在独立课程深入。

## 延伸方向

- [Lesson 01 · 网络](../lesson01-网络/index.md)：理解浏览器请求背后的 DNS、HTTP、缓存与实时通信。
- [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)：继续测量 Core Web Vitals、长任务和资源加载。
- [Lesson 16 · Web 安全与身份](../lesson16-Web安全与身份/index.md)：深入 Origin、CSP、Cookie 与权限的安全模型。
