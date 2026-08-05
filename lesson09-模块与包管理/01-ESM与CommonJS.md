---
title: ESM 与 CommonJS
description: 比较 ESM 与 CommonJS 的加载、绑定、缓存和互操作边界
---

# ESM 与 CommonJS

ESM 是 JavaScript 标准的静态 Module System；CommonJS 是 Node.js 生态的同步加载模型。两者能共存，但不能假定互操作完全对称。

## 模块语义

- ESM 的 `import`/`export` 在链接阶段建立 Live Binding，支持静态分析和 Dynamic Import；ESM 默认 Strict Mode，顶层 `this` 为 `undefined`。
- CommonJS 在执行时通过 `require()` 加载并导出 `module.exports` Object，循环依赖可能暴露部分初始化结果。
- 两者都会缓存同一 Module，但 Cache Key、Resolution 与 Interop 行为由 Runtime 决定；浏览器、Node.js 和 Bundler 不完全相同。
- 新 Package 应根据消费者和 Runtime 明确 ESM、CJS 或兼容策略，而不是同时输出两种文件却没有清晰入口。

## Demo：ESM Live Binding

```js
// counter.mjs
export let count = 0;
export const increment = () => ++count;
// app.mjs
import { count, increment } from './counter.mjs';
increment(); console.log(count); // 1
```

执行 `node app.mjs`。把它改成 CommonJS 时，需使用正确的 `require`/`module.exports` 语义；不要把 ESM 的解构导入误当作可重新赋值变量。

## 相关知识

- [模块与代码组织](../lesson04-JavaScript/08-模块与代码组织.md)
- [模块解析与 Package Exports](./02-模块解析与PackageExports.md)

## 参考资料

- [Node.js · ECMAScript modules](https://nodejs.org/api/esm.html)：核对 Node.js ESM 行为与 Interop。
- [Node.js · Modules: CommonJS](https://nodejs.org/api/modules.html)：理解 CommonJS Resolution 与缓存。
