---
title: WebView 与 JS Bridge
description: 以版本化协议、来源校验和最小权限设计 Web 与 Native 的通信边界
---

# WebView 与 JS Bridge

WebView 让 Native 容器加载 Web 内容，JS Bridge 连接两个 Runtime；它是跨信任边界的 API，不是把任意 Native 能力挂到 `window` 上。

## 核心知识

- 先划分页面来源：Bundled Local Content、受信任远端内容和第三方内容应有不同能力；远端页面被篡改时不应获得敏感 Native API。
- Bridge Message 使用显式 Schema、版本、Request ID、超时与可序列化结果；不能依赖任意字符串 `eval` 或隐式全局变量。
- Native 侧校验 Origin、页面状态、参数、权限和调用频率；Web 侧校验响应来源并处理容器版本不支持、取消和重试。
- 支付、认证、文件、剪贴板、相机等能力应有用户可见的授权路径与审计记录，避免 Web Content 静默提权。

## Demo：版本化 Message

```ts
type BridgeRequest = {
  version: 1;
  id: string;
  method: 'pickFile';
  params: Record<string, never>;
};
```

Native 仅接受白名单 `method`，并对 `version`、`id` 与参数 Schema 校验。模拟旧容器返回“不支持”结果，验证 Web 页面能降级而非崩溃。

## 参考资料

- [Android：WebView Security](https://developer.android.com/privacy-and-security/risks/insecure-webview-integration)：了解 Android WebView 与 JavaScript Interface 的风险。
- [Apple：WKWebView](https://developer.apple.com/documentation/webkit/wkwebview)：查阅 iOS WebView 的配置和消息通信 API。
