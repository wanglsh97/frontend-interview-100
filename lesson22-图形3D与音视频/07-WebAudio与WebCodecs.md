---
title: Web Audio 与 WebCodecs
description: 用 Audio Graph 和帧级编解码 API 构建交互媒体处理，并处理权限、时钟与资源边界
---

# Web Audio 与 WebCodecs

Web Audio 处理音频节点图，WebCodecs 暴露编码帧与解码帧；它们适合专业处理与低级管线，但需要自行处理同步、Backpressure 与兼容性。

## 核心知识

- AudioContext 由 Source、Gain、Filter、Analyser、Destination 等 Node 构成图；用户手势和浏览器策略可能要求在交互后 `resume()`。
- AudioWorklet 在音频渲染线程处理实时音频，Worklet 代码必须轻量、可预测，避免主线程消息阻塞音频。
- WebCodecs 的 VideoDecoder、VideoEncoder、AudioDecoder、AudioEncoder 操作 Encoded Chunk 与 Frame；开发者负责时间戳、队列、复用和容器封装。
- WebCodecs 不是 `<video>` 的完全替代品，适合编辑、处理、转码管线或自定义播放；普通播放优先使用媒体元素和成熟播放器。

## Demo：按用户操作启动 AudioContext

```js
const context = new AudioContext();
playButton.addEventListener('click', async () => {
  await context.resume();
  // 再开始连接和播放 AudioNode
});
```

首次点击后检查 Context 状态由 `suspended` 变为 `running`。不要在页面加载时假设音频可播放；应向用户提供明确播放控件与静音状态。

## 参考资料

- [MDN：Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)：查阅 Audio Graph、Worklet 与用户交互要求。
- [WebCodecs Specification](https://www.w3.org/TR/webcodecs/)：理解 Frame、Chunk、Decoder/Encoder 与队列语义。

