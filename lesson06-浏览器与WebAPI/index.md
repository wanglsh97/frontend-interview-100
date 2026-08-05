---
domain: 浏览器与网络
title: 浏览器与 Web API
stage: foundation
status: outline
description: 理解浏览器架构、渲染、页面生命周期和常用平台能力
---

# Lesson 06 · 浏览器与 Web API

本课把 JavaScript 放回浏览器宿主环境中，连接导航、渲染、事件、存储、Worker 和调试工具。

## 知识大纲

- 浏览器多进程架构、导航和安全隔离
- HTML/CSS 解析、渲染流水线和合成
- DOM、事件传播、观察器和页面生命周期
- 存储、Cookie、缓存和权限
- Service Worker、Web Worker、Web Components 与常用 Web API
- DevTools、性能面板、内存和网络诊断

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

- 初级前端掌握 DOM、事件、存储和基础渲染即可；中高级前端需要能用浏览器机制定位性能与兼容问题。

## 课程边界

- 网络协议、Web 性能和安全治理分别在独立课程深入。

