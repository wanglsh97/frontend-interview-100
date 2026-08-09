---
title: Angular 与 Svelte
description: 从 DI、Template、编译、Signals 和团队约束理解 Angular 与 Svelte 的设计取向
---

# Angular 与 Svelte

Angular 与 Svelte 都提供完整组件开发体验，但一个强调具名结构、DI 与平台约定，另一个强调编译期转换与更少运行时抽象；选型应看团队与交付约束。

## 设计取向

- Angular 的 Standalone Component、Template、Dependency Injection、Router、Forms 和 Signals 支持大型团队一致的组织方式；RxJS、Zone/Change Detection 等能力要按当前项目架构理解。
- Svelte 在编译时把组件状态更新转换为直接 DOM 操作；Runes/组件语法的具体形式会演进，但 State、Effect、生命周期和可访问性问题仍然存在。
- 两者都需要定义 State Ownership、错误处理、测试和数据访问边界；“编译器更快”或“全家桶更完整”不是脱离场景的选型结论。
- 迁移成本取决于设计系统、路由、数据层、测试、构建和团队经验，远大于改写单个 Component。

## Demo：明确 Angular 输入边界

```ts
import { Component, input } from '@angular/core';

@Component({ selector: 'app-user', template: `{{ user().name }}` })
export class UserComponent {
  user = input.required<{ id: string; name: string }>();
}
```

父组件必须提供符合 Contract 的输入。实际项目还需处理加载、错误和空状态，不能依赖非空断言掩盖数据边界。

## 相关知识

- [框架共同模型](./01-框架共同模型.md)
- [框架选型与迁移](./07-框架选型与迁移.md)

## 参考资料

- [Angular · Components](https://angular.dev/guide/components)：查阅现代 Angular Component 与 Input 模型。
- [Svelte · Docs](https://svelte.dev/docs)：了解编译式组件、State 与生态能力。
