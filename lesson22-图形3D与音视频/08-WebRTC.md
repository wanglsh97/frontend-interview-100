---
title: WebRTC
description: 理解媒体采集、信令、ICE、STUN/TURN、连接状态和多人实时通信架构
---

# WebRTC

WebRTC 提供浏览器间实时媒体和数据通道，但信令、身份、房间、媒体服务与连接运维仍需应用和服务端提供。

## 核心知识

- `getUserMedia` 获取摄像头和麦克风，必须在 Secure Context、用户授权和设备策略允许下运行；权限可随时撤销或无设备可用。
- Signaling 交换 SDP Offer/Answer 和 ICE Candidate，传输方式由应用决定；WebRTC 不提供自己的信令协议。
- ICE 尝试直接路径，STUN 发现公网映射，TURN 中继无法直连的媒体。生产实时通话通常必须准备 TURN 并监控中继成本与失败率。
- P2P Mesh 适合小房间；多人会议常通过 SFU 转发媒体以避免每个客户端上传下载所有流。SFU 仍需处理 Simulcast、订阅、权限和录制。

## Demo：请求音视频流

```js
const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
const preview = document.querySelector('video');
preview.muted = true;
preview.autoplay = true;
preview.srcObject = stream;
```

在 HTTPS 页面中请求权限，测试允许、拒绝、无设备和权限撤销的状态。本地预览保持静音，避免触发 Autoplay 限制；离开页面或关闭通话时停止 Track：`stream.getTracks().forEach(track => track.stop())`。

## 参考资料

- [MDN：WebRTC API](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)：理解媒体、连接、信令和数据通道。
- [MDN：getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)：核对 Secure Context、权限和错误处理。
