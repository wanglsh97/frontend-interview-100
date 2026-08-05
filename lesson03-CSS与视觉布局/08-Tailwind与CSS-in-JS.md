---
title: Tailwind 与 CSS-in-JS
description: Utility-first CSS、Tailwind、CSS-in-JS、Runtime Cost 与框架集成边界
---

# Tailwind 与 CSS-in-JS

Tailwind 和 CSS-in-JS 都是组织样式的方案，不是 CSS 的替代语言。选型首先看 Team 如何表达组件 API、Theme、动态状态和构建边界，再比较开发体验与 Runtime 成本。

## Utility-first 与 Tailwind

Utility-first 通过小粒度 Class 在 Markup 中组合样式，优势是局部性强、命名负担小、设计约束容易统一；代价是 Class String 变长，复杂组件需要抽取结构或组件 API。

Tailwind 会扫描源文件中的 Class Token 并生成所需 CSS。动态拼接未知 Class Name 可能不会被扫描到，应把候选完整写入可扫描的映射，或使用官方配置的 Safelist，而不是把用户输入直接拼进 Class。

```tsx
const toneClass = {
  primary: 'bg-blue-600 text-white',
  neutral: 'bg-slate-200 text-slate-900',
}[tone];

return <button className={`rounded px-3 py-2 ${toneClass}`}>保存</button>;
```

Tailwind v4 面向现代浏览器；使用较新的 Utility、Variant 或 CSS Feature 前，要以项目 Browser Support Policy 为准。它与 Sass、CSS Modules 可以共存，但叠加多个样式范式通常会增加心智负担。

## CSS-in-JS

CSS-in-JS 把 Style 与 JavaScript/Component 组合，可基于 Property 生成 Class、Theme 或 Variant。它适合需要紧密组件 API、Runtime Theme 或已有生态约束的场景，但要区分 Build-time Extraction 与 Runtime Injection：后者可能影响 Client JavaScript、首屏样式、Hydration 和 Debugging。

- 不要把高频、逐帧变化的 Style 都交给 Runtime Rule Generation；连续值可用 CSS Custom Property 或直接 Style Property。
- Server Rendering 需要确保关键 CSS 的采集、注入顺序与 Hydration 一致，避免 FOUC 和 Class Mismatch。
- 组件 Property 应映射到有限 Variant，而不是把任意 CSS 字符串直接暴露给业务调用方。
- 无论使用何种库，最终仍要理解生成的 CSS、Cascade 和浏览器 DevTools。

## Demo：稳定 Variant，而不是动态 Class 拼接

下面示例可放在 React Component 中；切换 `tone` 时只选择预先可扫描的完整 Token：

```tsx
type Tone = 'primary' | 'neutral';

const buttonClass: Record<Tone, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700',
  neutral: 'bg-slate-200 text-slate-900 hover:bg-slate-300',
};

export function Button({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return <button className={`rounded-md px-3 py-2 ${buttonClass[tone]}`}>{children}</button>;
}
```

构建后检查生成 CSS 是否包含两组完整 Class。反例是 ``bg-${tone}-600``：Source Scanner 通常不能从运行时变量推导出所有候选 Class。

## 选型边界

| 需求 | 倾向方案 | 注意点 |
| --- | --- | --- |
| 稳定组件样式、少量全局 Theme | 原生 CSS / CSS Modules | 建立 Token 与 Layer 约定 |
| 快速组合视觉约束、统一 Spacing | Tailwind | 管理复杂 Variant 与可扫描 Class |
| 强组件 API、动态 Theme、既有生态 | CSS-in-JS | 评估 SSR 与 Runtime Cost |
| 大量连续动态值 | CSS Custom Property / Inline Style | 不要生成无限 Rule |

## 相关知识

- [预处理器与样式架构](./07-预处理器与样式架构.md)
- [层叠与选择器](./01-层叠与选择器.md)
- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)

## 参考资料

- [Tailwind CSS：Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files)：理解 Scanner、完整 Token 与动态 Class 的限制。
- [Tailwind CSS：Compatibility](https://tailwindcss.com/docs/compatibility)：核对 Tailwind v4 的浏览器与工具链边界。
- [styled-components Documentation](https://styled-components.com/docs)：了解一种 Runtime CSS-in-JS 的 Component 与 SSR 模式。

