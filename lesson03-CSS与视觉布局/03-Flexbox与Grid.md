---
title: Flexbox 与 Grid
description: 用 Flexbox、Grid、Alignment、Track Sizing 与 Subgrid 组织一维和二维布局
---

# Flexbox 与 Grid

Flexbox 擅长沿一个 Main Axis 分配和对齐 Item，Grid 擅长同时定义行列轨道和二维区域；选择依据是内容关系和布局约束，而不是哪个语法更熟。

## Flexbox：一维分配

Flex Container 的 `flex-direction` 决定 Main Axis，`justify-content` 沿 Main Axis 对齐，`align-items` 沿 Cross Axis 对齐。Item 的实际尺寸由 `flex-grow`、`flex-shrink`、`flex-basis` 与最小尺寸共同决定。

- `flex: 1` 是 `1 1 0%` 的常用简写，适合平分可用空间，但不等于所有内容永远等宽。
- `gap` 是 Item 之间的稳定间距，通常比为每项添加 Margin 更容易处理首尾。
- 多行 Flex 使用 `flex-wrap`；`align-content` 只在有多条 Flex Line 且有剩余 Cross Space 时生效。
- 长内容溢出时检查 Item 的 Automatic Minimum Size，并按需要在 Item 上设置 `min-width: 0` 或 `min-inline-size: 0`。

## Grid：二维轨道

Grid Container 用 `grid-template-columns`、`grid-template-rows` 和 `gap` 定义 Track。`fr` 分配剩余空间，`minmax()` 描述范围，`repeat()` 避免重复；Item 可按 Line Number、Area 或 Auto Placement 放置。

- `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` 可创建随空间增减列数的 Card Grid。
- `auto-fit` 会折叠空轨道，`auto-fill` 保留可填充轨道；不要把两者当成纯视觉同义词。
- `grid-template-areas` 适合表达稳定的页面区域；大量动态位置逻辑会降低可读性。
- `subgrid` 让子 Grid 复用父 Grid 的 Track，适用于嵌套 Card 或表单对齐；采用前检查目标浏览器支持。

## Demo：同一组件的 Flex 与 Grid

保存为 `layout-demo.html`，分别注释两段 Container Style 比较行为：

```html
<!doctype html>
<meta charset="utf-8">
<title>Flex and Grid Demo</title>
<style>
  .toolbar { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }
  .toolbar input { flex: 1 1 16rem; min-inline-size: 0; }
  .gallery { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); }
  .card { min-block-size: 8rem; padding: 1rem; border: 1px solid #94a3b8; }
</style>

<div class="toolbar"><label>搜索 <input></label><button>筛选</button><button>新建</button></div>
<section class="gallery"><article class="card">A</article><article class="card">B</article><article class="card">C</article></section>
```

缩小 Viewport：Toolbar 中的 Control 应在空间不足时换行，Gallery 应改变列数而不是横向溢出。用 DevTools 的 Flex/Grid Overlay 检查 Axis、Gap 和 Track。

## 选择边界

- 一条导航、Button Group、媒体对象等主要沿单轴排布时选 Flexbox。
- 仪表盘、Card Matrix、整体页面区域等需要行列共同约束时选 Grid。
- Flex 与 Grid 可以嵌套：用 Grid 组织大区域，再用 Flex 对齐区域内部的内容是常见组合。
- 视觉顺序不应随意脱离 DOM Order；它会影响键盘 Focus、Screen Reader 阅读和复制顺序。

## 相关知识

- [盒模型与格式化上下文](./02-盒模型与格式化上下文.md)
- [响应式与容器查询](./04-响应式与容器查询.md)
- [现代 CSS 能力](./09-现代CSS能力.md)

## 参考资料

- [CSS Flexible Box Layout Module Level 1](https://www.w3.org/TR/css-flexbox-1/)：查阅 Flex Formatting Context、Sizing 和 Alignment。
- [CSS Grid Layout Module Level 2](https://www.w3.org/TR/css-grid-2/)：理解 Grid Track、Auto Placement 和 Subgrid。
- [CSS Box Alignment Module Level 3](https://www.w3.org/TR/css-align-3/)：统一理解各种 Layout 中的 Alignment 术语。

