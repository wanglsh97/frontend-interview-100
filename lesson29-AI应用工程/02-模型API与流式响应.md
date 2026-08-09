---
title: 模型 API 与流式响应
description: 以请求契约、事件协议、取消、重试和状态机交付可靠生成体验
---

# 模型 API 与流式响应

模型 API 调用是有延迟、限额和失败概率的远程操作；流式 UI 应展示增量状态，同时保留取消、重连和完整结果一致性。

## 核心知识

- Request 应包含 Model、Input、Instruction、Tool/Schema、Token Limit、用户/租户与 Trace Context；Secret 只在 Server 端保管。
- Streaming 通常使用 SSE 或 Chunked Response，事件需包含 Start、Delta、Tool Call、Error、Done 与可关联的 Request ID。
- 用户取消要 Abort 网络和下游工作；重试仅针对可安全重放的请求，并以 Idempotency Key、Deadline 和预算控制重复花费。
- 服务端保存最终状态和 Usage，客户端将 Partial Output 视为暂态；连接中断不能把半段文本当成完成答案。

## Demo：Abort 流式请求

```js
const controller = new AbortController();
const response = await fetch('/api/chat', { method: 'POST', body, signal: controller.signal });
cancelButton.onclick = () => controller.abort();
```

点击取消后确认 UI 停止追加、服务端记录 `cancelled` 且不继续调用 Tool。用断网、429 和 5xx 分别验证重试与提示。

## 参考资料

- [MDN：Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)：理解单向流式事件模型。
- [OpenAI API Documentation](https://platform.openai.com/docs)：查阅当前模型 API、Streaming 与错误处理。
