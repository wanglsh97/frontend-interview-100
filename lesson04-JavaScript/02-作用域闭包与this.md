---
title: 作用域、闭包与 this
description: 词法作用域、执行上下文、闭包、this 与调用方式之间的关系
---

# 作用域、闭包与 this

作用域决定名字在源码哪个位置可见，闭包让函数保留创建时可访问的词法环境，`this` 则由函数的调用方式决定。三者常同时出现，但不是同一个机制。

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

## 闭包

闭包不是一种特殊的函数写法，而是“函数 + 它创建时能够访问的外层词法环境”形成的组合。函数定义在某个作用域中时，会记住这条外层作用域链；即使外层函数已经返回，只要内部函数仍然可达，它需要访问的变量就可能继续存活。

因此，下面的 `next` 虽然在 `createCounter` 返回之后才被调用，但仍然可以读写 `count`。`count` 不能从外部直接访问，这也是闭包常被用来封装状态的原因。

```js
function createCounter() {
  let count = 0;
  return () => ++count;
}

const next = createCounter();
console.log(next(), next()); // 1 2
```

闭包适合封装状态、回调函数和函数工厂，但不是“自动私有化”或“必然内存泄漏”。只有当不再需要的闭包仍被长期引用，例如未移除的事件监听器、定时器或缓存条目，才可能造成内存长期占用。

闭包的关键不在于外层函数是否返回，而在于外层变量是否仍被内部函数使用，以及这个内部函数是否仍然可达。如果没有任何可达对象需要这些变量，JavaScript 引擎仍可以回收它们。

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

Method 被提取、作为 Callback 传递或 Destructuring 后，Receiver 可能丢失；这不是闭包问题，应选择 Arrow Wrapper、`bind` 或明确参数传递。

## Demo：比较作用域、闭包与 this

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

两次输出的 `prefix` 都来自闭包，但 `this` 只因调用形式不同而变化。把内部 Function 改成 Arrow Function 后再比较 `call()` 的效果。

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
- [MDN：闭包](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)：理解闭包的创建、用途和常见误解。
- [MDN：this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)：按 Call Form 理解 `this` 的绑定规则。
