---
title: React Native 与 Flutter
description: 比较 JavaScript/TypeScript 与 Dart 跨端方案的渲染边界、原生集成和性能权衡
---

# React Native 与 Flutter

React Native 与 Flutter 都能共享部分业务和 UI，但它们的语言、渲染体系、包生态与原生集成方式不同，选择应以团队和产品边界为准。

## 核心知识

- React Native 使用 JavaScript/TypeScript 编写声明式 UI，并通过原生组件与 Native Module 接入平台能力；Bridge/JSI 边界上的数据频率和线程模型影响性能。
- Flutter 使用 Dart 与自有渲染框架绘制 UI，并通过 Plugin 或 Platform Channel 调用原生能力；它可获得一致视觉，也需处理平台风格与包体权衡。
- 两者都需要处理 iOS/Android 生命周期、通知、后台限制、权限、键盘、安全存储、无障碍和商店发布，不能只用 Web 心智模型验收。
- 高频动画、列表、媒体与 Native SDK 集成要在真实低端设备测量；避免把跨端框架问题归因于单个语言或 API。

## Demo：抽离共享业务逻辑

```ts
export function formatPrice(cents: number, currency = 'CNY') {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency', currency,
  }).format(cents / 100);
}
```

将这种纯函数放入共享 Package，并在每个平台分别实现导航、支付和设备 API。运行单元测试验证共享层不依赖 DOM 或某个 Runtime。

## 参考资料

- [React Native 文档](https://reactnative.dev/docs/getting-started)：了解 React Native 的架构、平台 API 与调试入口。
- [Flutter 文档](https://docs.flutter.dev/)：了解 Flutter 的渲染模型、Platform Integration 与发布流程。
