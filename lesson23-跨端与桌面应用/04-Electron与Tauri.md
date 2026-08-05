---
title: Electron 与 Tauri
description: 用进程边界、最小权限和更新链路理解桌面 Web 容器的架构与安全
---

# Electron 与 Tauri

Electron 与 Tauri 都能以 Web UI 构建桌面应用，但运行时、原生后端、打包方式和安全模型不同；Renderer 不应天然拥有文件或系统权限。

## 核心知识

- Electron 以 Main Process 管理窗口、生命周期和系统能力，Renderer 承载页面；通过 Preload 与受控 IPC 暴露最小 API。
- Tauri 由 WebView 与 Rust Core 组成，前端通过 Command/Event 与原生能力通信；Command 参数与返回值同样是安全边界。
- Desktop App 需要处理 Content Security Policy、外部链接、深链接、文件路径、自动更新签名和供应链，不可因“本地应用”降低安全要求。
- 选择时比较目标 OS、已有 Web 资产、Native Extension、内存/包体、团队能力和长期维护，不能只比较启动包大小。

## Demo：Electron 的受控 Preload API

```js
// preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('app', {
  openDocument: () => ipcRenderer.invoke('document:open'),
});
```

启用 `contextIsolation`，不要向 Renderer 暴露通用 `ipcRenderer`、Node API 或任意 Channel。为每个 IPC Channel 校验来源、参数和返回类型。

## 参考资料

- [Electron Security](https://www.electronjs.org/docs/latest/tutorial/security)：核对 Renderer、Preload、IPC 与导航安全要求。
- [Tauri Architecture](https://v2.tauri.app/concept/architecture/)：理解 WebView、Rust Core、Command 与权限边界。
