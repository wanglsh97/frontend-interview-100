---
title: Web Components 与渐进增强
description: Custom Elements、Shadow DOM、Template、Slot 与 Progressive Enhancement
---

# Web Components 与渐进增强

Web Components 是一组浏览器平台能力，用于定义可复用的 Custom Element、封装内部 DOM，并组合外部内容；Progressive Enhancement 则保证基础内容和关键操作不依赖增强脚本才能使用。

## Web Components 的组成

- **Custom Elements**：通过 `customElements.define()` 注册带连字符的自定义标签，例如 `<user-card>`。
- **Shadow DOM**：建立独立的 DOM Tree 和 Style Scoping，降低组件内部结构与页面样式的相互影响。
- **`<template>`**：保存默认不渲染、不执行的 Inert DOM，使用时克隆其 `content`。
- **`<slot>`**：把组件外部的 Light DOM 投影到 Shadow Tree 的指定位置。
- **ES Module**：通常负责加载组件定义和依赖，但不是 Web Components 本身的一部分。

这些能力可以单独使用，也可以与 React、Vue 等框架协作；它们解决的是浏览器组件模型，不等同于完整应用框架。

## Custom Element 生命周期

Autonomous Custom Element 的名称必须包含连字符，以避免与未来原生 Element 冲突。常见 Lifecycle Callback 包括：

- `constructor()`：初始化自身状态、创建 Shadow Root；此时不要依赖尚未连接完成的子节点。
- `connectedCallback()`：Element 进入 Document 时执行，适合启动与页面连接有关的工作；它可能执行多次。
- `disconnectedCallback()`：Element 离开 Document 时执行，适合清理 Listener、Observer 和 Timer。
- `attributeChangedCallback()`：监听 `observedAttributes` 声明的 Attribute 变化。

注册同名 Element 会抛出异常。多个模块可能重复加载时，可以先用 `customElements.get()` 检查；需要等待定义完成时使用 `customElements.whenDefined()`。

## Shadow DOM 的边界

Shadow DOM 提供 Tree Encapsulation、Style Scoping 和 Event Retargeting，但它不是安全边界：

- `mode: "open"` 允许通过 `element.shadowRoot` 访问 Shadow Root；`closed` 只是隐藏常规入口，不能保护 Secret。
- 页面仍能通过外部状态、事件和浏览器调试工具观察组件；不要把 Token 或敏感数据放入其中。
- 外部 CSS 通常不能直接选择内部节点，但 CSS Custom Property、`::part()` 和 `:host` 可建立明确的样式接口。
- 跨越边界的 Event 可能把 `event.target` Retarget 到 Host；需要真实传播路径时查看 `event.composedPath()`。

Declarative Shadow DOM 使用 `<template shadowrootmode="open">` 把 Shadow Tree 写入 HTML，适合 Server Rendering 和脚本执行前的初始渲染；仍应根据目标浏览器和渲染链路验证支持情况。

## 原生语义与可访问性

Custom Element 名称本身没有 Button、Link 或 Form Control 的原生语义。组件优先在内部组合原生 Element，而不是用 `div` 重做键盘、Focus、表单和 Accessibility 行为。

需要成为 Form-associated Custom Element 时，可使用 `static formAssociated = true` 与 `ElementInternals` 接入 Form，但实现 Validation、Label 和状态恢复的成本更高。简单需求继续使用原生 `<input>`、`<button>` 和 `<select>`。

## Progressive Enhancement

渐进增强从可工作的 HTML 基线开始，再根据平台能力添加交互和视觉体验：

1. 无 JavaScript 时，内容可读、Link 可访问、Form 可提交。
2. JavaScript 加载后注册 Custom Element，浏览器将已有实例 Upgrade。
3. 使用 Feature Detection 判断能力，不仅依赖 User-Agent String。
4. 增强失败时保留基础路径，并给网络失败、权限拒绝等状态提供反馈。

```mermaid
flowchart LR
  A[可工作的语义化 HTML] --> B{JavaScript 和所需 API 可用吗}
  B -->|否| C[保留基础内容与操作]
  B -->|是| D[注册 Custom Element]
  D --> E[已有 Element Upgrade]
  E --> F[增加封装交互与样式]
  F --> G{增强运行成功吗}
  G -->|否| C
  G -->|是| H[提供完整体验]
```

## Demo：可降级的 User Card

将下面内容保存为 `user-card.html`。启用 JavaScript 时，Link 会被增强为带 Shadow DOM 的 Card；禁用 JavaScript 时，用户仍能看到并访问 Link。

```html
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<title>User Card</title>

<user-card>
  <a href="#ada">Ada Lovelace</a>
</user-card>

<template id="user-card-template">
  <style>
    :host { display: block; max-width: 18rem; }
    article { padding: 1rem; border: 1px solid; border-radius: .5rem; }
    button { margin-inline-start: .75rem; }
  </style>
  <article>
    <strong><slot></slot></strong>
    <button type="button">关注</button>
  </article>
</template>

<script type="module">
  const template = document.querySelector('#user-card-template');

  class UserCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.append(template.content.cloneNode(true));
      root.querySelector('button').addEventListener('click', (event) => {
        event.currentTarget.textContent = '已关注';
      });
    }
  }

  if (!customElements.get('user-card')) {
    customElements.define('user-card', UserCard);
  }
</script>
</html>
```

在 DevTools 中观察 `<user-card>` 的 `#shadow-root`、`<slot>` 与外部 Link。暂时禁用 JavaScript 并重新加载，确认核心内容没有消失。

## 设计边界

- 适合跨页面、跨框架复用且 API 稳定的平台组件；一次性页面结构不必全部组件化。
- Attribute 只能表达字符串状态，复杂数据通常通过 Property 传入，结果与交互通过标准 Event 向外通知。
- 对外 API 应保持小而稳定，包括 Attribute、Property、Method、Event、Slot 和 CSS Part。
- Shadow DOM 会改变 CSS、Event、Focus、测试和 Server Rendering 的处理方式，采用前先评估这些集成成本。

## 相关知识

- [语义化内容](./02-语义化内容.md)
- [表单与用户输入](./03-表单与用户输入.md)
- [文档结构与解析](./01-文档结构与解析.md)
- [Lesson 06 · 浏览器与 Web API](../lesson06-浏览器与WebAPI/index.md)

## 参考资料

- [HTML Living Standard：Custom Elements](https://html.spec.whatwg.org/multipage/custom-elements.html)：查看注册规则、Upgrade 与 Lifecycle 的规范定义。
- [HTML Living Standard：The template element](https://html.spec.whatwg.org/multipage/scripting.html#the-template-element)：理解 Template、Declarative Shadow DOM 和 Inert Content。
- [DOM Standard：Shadow Trees](https://dom.spec.whatwg.org/#shadow-trees)：查看 Shadow Tree、Slot 和 Event Path 的底层模型。

