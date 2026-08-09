---
title: JavaScript 与主线程
description: 用任务拆分、调度和执行诊断减少交互等待与长任务
---

# JavaScript 与主线程

页面主线程同时处理 JavaScript、Style、Layout、Paint 与输入响应；一次持续很久的同步工作会直接延迟交互反馈。

## 关键策略

- Long Task 是持续超过 50 ms 的主线程任务，是定位 INP 风险的信号；一次交互变慢还可能由多个较短任务、渲染或网络等待共同造成。
- 将可中断的批量计算分片，在帧之间让出主线程；`scheduler.postTask`、`requestIdleCallback` 和 `setTimeout` 的调度语义、兼容性与优先级不同。
- Worker 适合 CPU 密集且不直接操作 DOM 的工作。消息传递、序列化和数据复制也有成本，不适合所有轻量任务。
- 先在 Performance Panel 将用户操作关联到 Call Stack、Task 和渲染事件，再决定是删除工作、延后工作还是转移工作。

## Demo：分片处理并保持响应

```js
async function processInChunks(items, handle) {
  for (let start = 0; start < items.length; start += 100) {
    items.slice(start, start + 100).forEach(handle);
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}
```

用大量数据调用该函数，同时拖动页面或点击按钮。每批处理后会给事件循环一次处理其他任务的机会；批大小应根据真实设备上的帧耗时调整，而不是固定为 100。

## 流程图

```mermaid
flowchart LR
  A[输入事件] --> B[Event Handler]
  B --> C{主线程是否被阻塞?}
  C -->|是| D[排队等待]
  C -->|否| E[运行 JS 与渲染]
  D --> E
  E --> F[下一帧可见反馈]
```

## 相关知识

- [事件循环与并发](../lesson04-JavaScript/07-事件循环与并发.md)
- [Worker 与后台能力](../lesson06-浏览器与WebAPI/06-Worker与后台能力.md)

## 参考资料

- [web.dev：Optimize long tasks](https://web.dev/articles/optimize-long-tasks)：学习识别、拆分和调度长任务。
- [MDN：Prioritized Task Scheduling API](https://developer.mozilla.org/en-US/docs/Web/API/Prioritized_Task_Scheduling_API)：查阅 `scheduler.postTask()` 的优先级模型与兼容性。

