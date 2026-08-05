---
domain: HTML 与 CSS
title: CSS 与视觉布局
stage: foundation
status: complete
description: 从层叠、盒模型和布局走向响应式、动效与样式工程
---

# Lesson 03 · CSS 与视觉布局

本课从 Cascade、尺寸和布局建立 CSS 的心智模型，再连接响应式、视觉效果、动效与样式工程。前置是 HTML 文档和语义，不把 CSS 当成只靠试错堆出的属性列表。

## 知识大纲

- CSS 语言模型
  - Cascade、Specificity、Inheritance、Custom Property 与 Selector
  - Box Model、Normal Flow、Formatting Context、Position、Overflow 与 Multicol
- 页面与组件布局
  - Flexbox、Grid、Subgrid、Alignment 与可伸缩尺寸
  - Media Query、Container Query、Intrinsic Sizing 与 Logical Property
- 视觉与交互体验
  - Typography、Color、Background、Shadow、Filter 与 Image
  - Transition、Animation、Reduced Motion、Scroll-driven Animation 与 View Transition
- 样式工程与演进
  - Sass、Less、CSS Modules、BEM、Tailwind 与 CSS-in-JS
  - Cascade Layer、Nesting、`:is()`、`:where()`、`:has()`、`@property` 与 Anchor Positioning

## 文档地图

1. [层叠与选择器](./01-层叠与选择器.md)：理解样式如何匹配、继承和覆盖。
2. [盒模型与格式化上下文](./02-盒模型与格式化上下文.md)：建立尺寸、流与包含关系。
3. [Flexbox 与 Grid](./03-Flexbox与Grid.md)：掌握一维和二维布局系统。
4. [响应式与容器查询](./04-响应式与容器查询.md)：让页面和组件适应不同空间。
5. [字体、颜色与视觉样式](./05-字体颜色与视觉样式.md)：覆盖排版、色彩、媒体和视觉效果。
6. [过渡与动画](./06-过渡与动画.md)：组织状态变化、关键帧和性能友好动效。
7. [预处理器与样式架构](./07-预处理器与样式架构.md)：比较 Sass、Less、命名和作用域方案。
8. [Tailwind 与 CSS-in-JS](./08-Tailwind与CSS-in-JS.md)：理解工具类和运行时样式的取舍。
9. [现代 CSS 能力](./09-现代CSS能力.md)：跟进级联层、`:has()`、锚点和新布局能力。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- HTML 语义与原生交互见 Lesson 02；浏览器渲染与性能见 Lesson 06、15；设计系统和系统化 Accessibility 见 Lesson 17。

## 延伸方向

- [Lesson 06 · 浏览器与 Web API](../lesson06-浏览器与WebAPI/index.md)：理解 Style、Layout、Paint 与 Composite 的浏览器执行过程。
- [Lesson 15 · Web 性能](../lesson15-Web性能/index.md)：继续学习 Layout Shift、渲染性能和性能诊断。
- [Lesson 17 · 可访问性、国际化与设计系统](../lesson17-可访问性国际化与设计系统/index.md)：建立可访问视觉、国际化排版和 Design Token 的系统方法。
