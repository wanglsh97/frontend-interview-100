---
title: 现代 CSS 能力
description: Cascade Layer、Nesting、关系选择器、Typed Custom Property、Anchor Positioning 与采用策略
---

# 现代 CSS 能力

现代 CSS 在持续演进。采用新能力时，先判断它是否解决真实约束，再核对目标浏览器支持、Fallback、测试成本和渐进增强路径；“新”本身不是采用理由。

## 已广泛可用的表达改进

- `@layer` 显式管理第三方、Base、Component、Utility 的 Cascade 顺序。
- Native CSS Nesting 减少局部重复，但仍应限制嵌套深度，避免产生难覆盖的 Selector。
- `:is()`、`:where()`、`:has()` 让 Selector 更具表达力；尤其要理解它们的 Specificity 规则。
- `@property` 可为 Custom Property 声明 Syntax、Inheritance 和 Initial Value，从而支持类型化插值；未支持时应有可用的普通 Property Fallback。
- Logical Property、`aspect-ratio`、`min()`、`max()`、`clamp()`、`color-mix()` 等应按问题自然采用，而不是集中制造“现代化”样式层。

## Anchor Positioning

Anchor Positioning 让 Popover、Tooltip、Context Menu 等浮层相对 Anchor Element 定位，并能描述空间不足时的 Fallback。它能减少手写测量与滚动同步代码，但浏览器支持和复杂边界仍需按项目目标验证。

```css
.trigger { anchor-name: --menu-trigger; }
.menu {
  position: absolute;
  position-anchor: --menu-trigger;
  inset-block-start: anchor(bottom);
  inset-inline-start: anchor(start);
  position-try-fallbacks: flip-block;
}
```

如果目标环境不支持，应保留可以使用的 Popover/Static Layout，或由成熟 Positioning Library 提供 Fallback；不要因为 CSS Rule 存在就删除可访问的关闭、Focus 和边界处理。

## Feature Detection 与兼容策略

```css
.menu { position: static; }

@supports (position-anchor: --trigger) {
  .menu { position: absolute; position-anchor: --trigger; }
}
```

`@supports` 判断解析层面的 Feature，不等价于验证全部行为、性能或 Bug；仍需要在支持矩阵中的真实浏览器测试。对于纯视觉增强，Fallback 可以更简单；对于核心操作，基础路径必须完整。

## Demo：Layer 与关系选择器的渐进增强

保存为 `modern-css-demo.html`，切换 Checkbox 后查看父 Card 的状态：

```html
<!doctype html>
<meta charset="utf-8">
<title>Modern CSS Demo</title>
<style>
  @layer component, enhancement;
  @layer component { .task { padding: 1rem; border: 1px solid #94a3b8; } }
  @supports selector(.task:has(input:checked)) {
    @layer enhancement { .task:has(input:checked) { border-color: #16a34a; background: #f0fdf4; } }
  }
</style>
<label class="task"><input type="checkbox"> 已完成：验证浏览器支持与 Fallback</label>
```

不支持 `:has()` 时，Checkbox 仍可操作，只是没有父级高亮；这就是适合用渐进增强处理的视觉反馈。

## 成熟度与边界

- 规范处于 Working Draft 不等于不可用，也不等于已可作为所有生产项目的基础；看具体 Feature、浏览器与用户群。
- 实验性 Flag、Prefix 和仅单一浏览器实现的 API 不应成为关键交互的唯一实现。
- 兼容策略要写入项目约定：支持范围、Fallback、测试浏览器和移除旧方案的条件。
- 新语法应降低复杂度；若团队无法从 DevTools 解释最终 Rule，优先选择更朴素的实现。

## 相关知识

- [层叠与选择器](./01-层叠与选择器.md)
- [响应式与容器查询](./04-响应式与容器查询.md)
- [预处理器与样式架构](./07-预处理器与样式架构.md)

## 参考资料

- [CSS Snapshot 2025](https://www.w3.org/TR/css-2025/)：从模块视角了解已稳定与仍在演进的 CSS 规范。
- [CSS Cascading and Inheritance Level 5](https://www.w3.org/TR/css-cascade-5/)：查阅 Cascade Layer 与 `revert-layer`。
- [CSS Properties and Values API Level 1](https://www.w3.org/TR/css-properties-values-api-1/)：了解 `@property` 的类型与注册模型。
- [CSS Anchor Positioning Module Level 1](https://www.w3.org/TR/css-anchor-position-1/)：核对 Anchor Positioning 的定义、Fallback 与当前成熟度。

