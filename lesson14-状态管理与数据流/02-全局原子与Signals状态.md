---
title: 全局、原子与 Signals 状态
description: 比较 Store、Atom、Signal、Context 和 Selector 的订阅模型与适用边界
---

# 全局、原子与 Signals 状态

客户端全局状态模型的主要差异在更新规则、依赖追踪和订阅粒度；选择前先确认状态是否真的跨组件、跨路由或跨会话共享。

## 模型比较

- Central Store 将 State 与 Action/Reducer/Selector 集中，适合需要审计、时间线和复杂共享更新的领域；过大的 Store 会成为隐式全局耦合。
- Atom 将状态拆成独立单元，组件订阅所需 Atom，适合局部共享与组合；Atom 之间的派生与写入关系仍需避免循环和隐式副作用。
- Signal 跟踪读取依赖并进行细粒度更新；它改善 Render Scope，但不自动解决 Ownership、异步竞态或 Server State 缓存。
- Context 适合稳定依赖注入（Theme、Locale、Service），频繁变化的大对象可能扩大渲染范围，应结合拆分或 Selector 设计。

## Demo：Selector 保持订阅最小

```js
const state = { cart: { items: [{ price: 10 }], open: false } };
const total = state.cart.items.reduce((sum, item) => sum + item.price, 0);
console.log(total);
```

购物车开关变化不应迫使只显示总价的组件处理无关数据。具体 Store API 不同，但 Selector 应只读取渲染所需 State，并保持结果可预测。

## 相关知识

- [状态分类与数据流](./01-状态分类与数据流.md)
- [状态机与复杂流程](./05-状态机与复杂流程.md)

## 参考资料

- [Redux · Style Guide](https://redux.js.org/style-guide/)：理解集中 Store、Selector 与规范化数据的实践边界。
- [Vue · Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)：理解 Signal/细粒度响应式的依赖追踪。
