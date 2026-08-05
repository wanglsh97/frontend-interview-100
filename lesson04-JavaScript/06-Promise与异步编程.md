---
title: Promise 与异步编程
description: Promise State、Microtask、async/await、并发组合、错误传播与取消边界
---

# Promise 与异步编程

Promise 表示一个未来完成或失败的结果，不代表“已经完成的值”。它解决 Callback 组合与错误传播，但不会自动提供取消、超时、限流、重试或业务幂等。

## State 与链式组合

Promise State 只能从 Pending 变为 Fulfilled 或 Rejected 一次。`then()`、`catch()`、`finally()` 总会返回新的 Promise；Handler 的返回值、抛出的 Error 或返回的 Thenable 决定新 Promise 的状态。

```js
fetch('/api/profile')
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  })
  .then((profile) => profile.name)
  .catch((error) => console.error(error));
```

`fetch()` 只会在网络级失败时 Rejected，HTTP `404`、`500` 仍是 Fulfilled Response，因此需要检查 `response.ok`。这是 Host API Contract，不是 Promise 本身的规则。

## async/await 与错误边界

`async function` 总是返回 Promise；`await` 暂停当前 async Function 的后续执行，恢复逻辑以 Microtask 继续，不会阻塞整个线程。用 `try/catch` 在知道如何处理或转换 Error 的层级捕获，避免无意义地吞掉异常。

```js
async function loadProfile(signal) {
  const response = await fetch('/api/profile', { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
```

`await` 在循环中顺序执行；相互独立的操作可以先创建 Promise 再 `await Promise.all()`，但并发数需要服从资源、服务端限额和取消策略。

## 组合、失败与取消

| API | 何时完成 | 失败边界 |
| --- | --- | --- |
| `Promise.all()` | 全部 Fulfilled | 任一 Rejected 即 Rejected |
| `Promise.allSettled()` | 全部 Settled | 返回每项状态 |
| `Promise.race()` | 首个 Settled | 可能是 Fulfilled 或 Rejected |
| `Promise.any()` | 首个 Fulfilled | 全部 Rejected 时抛 `AggregateError` |

Promise 没有内建取消状态。Web API 常使用 `AbortSignal` 取消仍可取消的操作；取消请求不一定撤销 Server 已执行的副作用，因此写操作仍需 Idempotency Key 或业务状态机。

## Demo：并发与错误结果

保存为 `promise-demo.js` 后执行：

```js
const delay = (ms, value, fail = false) => new Promise((resolve, reject) => {
  setTimeout(() => fail ? reject(new Error(value)) : resolve(value), ms);
});

const results = await Promise.allSettled([
  delay(20, 'first'),
  delay(10, 'offline', true),
]);

console.log(results.map(({ status }) => status)); // ['fulfilled', 'rejected']
```

将 `allSettled` 改为 `all`，观察第一个 Rejection 如何改变整体结果；正在运行的其他任务不会因此自动停止。

## 相关知识

- [函数与函数式能力](./04-函数与函数式能力.md)
- [事件循环与并发](./07-事件循环与并发.md)
- [错误处理与调试](./09-错误处理与调试.md)

## 参考资料

- [ECMAScript Language Specification](https://tc39.es/ecma262/)：查阅 Promise、Job Queue、Async Function 与 Await 的语言模型。
- [MDN：Using promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)：理解链式组合、错误处理和并发方法。
- [MDN：AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)：了解 Web API 中的取消信号与适用范围。
