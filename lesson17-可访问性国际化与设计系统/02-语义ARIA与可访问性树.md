---
title: 语义、ARIA 与可访问性树
description: 优先使用原生元素，再用 ARIA 补充自定义界面的角色、名称和状态
---

# 语义、ARIA 与可访问性树

原生 HTML 同时带来语义、键盘行为与辅助技术支持；ARIA 只能补充语义，不能自动补齐交互行为。

## 核心知识

- 选择 `button`、`a`、`input`、`label`、`nav`、`main` 和正确层级的 heading，避免用 `div` 加点击事件重新实现浏览器已有能力。
- Accessible Name 通常来自可见文本、`label`、`aria-label` 或 `aria-labelledby`；图标按钮必须有能说明动作的名称。
- `role`、`aria-expanded`、`aria-selected`、`aria-describedby` 等属性必须反映真实状态。错误的 ARIA 比缺失 ARIA 更可能误导辅助技术。
- 自定义 Widget 需要完整处理 Keyboard、Focus、状态同步和禁用行为；若原生组件能满足需求，不应改造成复杂 ARIA 模式。

## Demo：有名称的图标按钮

```html
<button type="button" aria-label="关闭预览">
  <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" /></svg>
</button>
```

用 Accessibility Tree 或 Screen Reader 检查按钮名称为“关闭预览”，而不是无名称或 SVG 的路径内容。若按钮旁已有可见文字，优先用文字或 `aria-labelledby`，不要重复播报。

## 相关知识

- [键盘、焦点与复杂组件](./03-键盘焦点与复杂组件.md)
- [表单、颜色与动态效果](./04-表单颜色与动态效果.md)

## 参考资料

- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)：查阅常见 Widget 的语义与键盘交互模式。
- [MDN：ARIA](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)：理解 ARIA 的角色、状态、属性和使用边界。

