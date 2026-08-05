---
title: 作用域、闭包与 this
description: Lexical Scope、Execution Context、Closure、this 与调用方式之间的关系
---

# 作用域、闭包与 this

Scope 决定名字在源码哪个位置可见，Closure 让函数保留创建时的 Lexical Environment，`this` 则由函数的调用方式决定。三者常同时出现，但不是同一个机制。

## Lexical Scope 与绑定

JavaScript 使用 Lexical Scope：函数定义的位置决定它能访问哪些外层 Binding。`let`、`const`、`class` 具有 Block Scope，`var` 是 Function Scope；声明会在 Scope 建立阶段创建 Binding，但在初始化前访问 `let`、`const`、`class` 会触发 Temporal Dead Zone Error。

- `const` 约束的是变量绑定不能重新赋值，不会冻结 Object 内容。
- Function Declaration 会在其 Scope 初始化时可调用；Function Expression 的可用时机取决于变量声明形式。
- Module 有自己的 Scope，顶层声明不会自动成为 `globalThis` 的 Property。
- 不要依赖未声明赋值或隐式 Global；Strict Mode 与 ESM 会把这类错误显式化。

## Execution Context 与 Call Stack

每次进入 Script、Module、Function 或 Generator，运行时创建相应的 Execution Context，保存当前 Realm、Binding、`this` 和代码执行状态。同步 Call 会把 Context 压入 Call Stack，返回或抛出未处理异常时弹出。

```mermaid
sequenceDiagram
  participant S as Script Context
  participant A as outer()
  participant B as inner()
  S->>A: 调用 outer()
  A->>B: 调用 inner()
  B-->>A: return
  A-->>S: return
  Note over S,B: 每个同步 Call 在栈顶运行
```

递归、无限同步循环或过深嵌套会耗尽 Stack 或阻塞 Host；异步 Callback 不会“保持原 Call Stack”，而是在之后新的 Job 中执行。

## Closure

Function 创建时会关联其外层 Lexical Environment。即使外层 Function 已返回，只要内部 Function 仍可达，相关 Binding 仍可能存活。

```js
function createCounter() {
  let count = 0;
  return () => ++count;
}

const next = createCounter();
console.log(next(), next()); // 1 2
```

Closure 适合封装状态、Callback 和 Function Factory，但不是“自动私有化”或“必然内存泄漏”。泄漏发生在不再需要的 Closure 仍被长期引用，例如未移除 Listener、Timer 或 Cache Entry。

## `this` 与调用方式

普通 Function 的 `this` 在调用时确定：`obj.method()` 通常绑定为 `obj`，`fn()` 在 Strict Mode 中为 `undefined`，`call`/`apply`/`bind` 可显式指定。Arrow Function 没有自己的 `this`，会捕获创建位置外层的 `this`，且不能作为 Constructor。

```js
const user = {
  name: 'Ada',
  greet() { return this.name; },
  later() { return () => this.name; },
};

const greet = user.greet;
console.log(user.greet()); // Ada
console.log(greet.call({ name: 'Grace' })); // Grace
console.log(user.later()()); // Ada
```

Method 被提取、作为 Callback 传递或 Destructuring 后，Receiver 可能丢失；这不是 Closure 问题，应选择 Arrow Wrapper、`bind` 或明确参数传递。

## Demo：比较 Scope、Closure 与 this

保存为 `scope-demo.js` 后执行：

```js
'use strict';

function makeReader(prefix) {
  return function read(value) {
    return `${prefix}: ${value} / this=${this?.name ?? 'none'}`;
  };
}

const reader = makeReader('课程');
console.log(reader.call({ name: 'Ada' }, 'JavaScript'));
console.log(reader('JavaScript'));
```

两次输出的 `prefix` 都来自 Closure，但 `this` 只因 Call Expression 不同而变化。把内部 Function 改成 Arrow Function 后再比较 `call()` 的效果。

## 实践边界

- Event Listener 的普通 Function 中，`this` 是否为目标 Element 取决于具体 API；框架 Callback 可能有自己的约定，先查 API Contract。
- 循环中使用 `var` 创建异步 Callback 会共享同一个 Binding；通常使用 `let`、Function Parameter 或显式 Factory。
- 不要把所有 Callback 都改成 Arrow Function；需要动态 Receiver 的 Method、Prototype API 和部分 Host Callback 应保留普通 Function。

## 相关知识

- [类型、值与类型转换](./01-类型值与类型转换.md)
- [函数与函数式能力](./04-函数与函数式能力.md)
- [Promise 与异步编程](./06-Promise与异步编程.md)

## 参考资料

- [ECMAScript Language Specification](https://tc39.es/ecma262/)：查阅 Lexical Environment、Execution Context 与 `this` Binding 的规范模型。
- [MDN：Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)：理解 Closure 的创建、用途和常见误解。
- [MDN：this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)：按 Call Form 理解 `this` 的绑定规则。
