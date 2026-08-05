---
title: Web 标准与成熟度判断
description: 用提案阶段、规范、实现、互操作与退出成本判断 Web 能力是否可采用
---

# Web 标准与成熟度判断

“有规范”或“某浏览器支持”都不等于可作为生产基线；采用新 Web 能力需要同时验证标准、实现、互操作、风险和 Fallback。

## 核心知识

- TC39、WHATWG、W3C、IETF 与浏览器厂商有不同流程；提案阶段、编辑草案、Recommendation 和实现状态不能相互替代。
- 关注规范行为、Web Platform Tests、Baseline/Compatibility Data、至少两个独立实现、已知 Bug 和真实目标设备。
- 新 API 先使用 Feature Detection 与 Progressive Enhancement，不以 User Agent Sniffing 或单一版本表作为能力判断。
- 评估业务价值、性能、安全、隐私、无障碍、监控、Vendor Lock-in 与撤回成本；实验应可关闭且不破坏主路径。

## Demo：Feature Detection

```js
if ('gpu' in navigator) {
  enableWebGpuExperiment();
} else {
  enableWebGlFallback();
}
```

在目标浏览器、企业受管环境和低端设备测试两条路径；记录使用率、错误率和体验差异后再扩大范围。

## 参考资料

- [W3C Process](https://www.w3.org/policies/process/)：理解 W3C 标准化过程。
- [MDN Browser compatibility data](https://github.com/mdn/browser-compat-data)：核对 Web API 的实现兼容数据。
