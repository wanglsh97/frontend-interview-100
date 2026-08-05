---
title: 时区、RTL 与多语言布局
description: 区分瞬时与本地时间，并让布局和交互在从右到左语言中保持正确方向
---

# 时区、RTL 与多语言布局

多语言产品常见故障来自把“用户选择的本地日期”当成 UTC 瞬时，或把从左到右的视觉假设写死进 CSS 与图标。

## 核心知识

- Instant 表示时间线上的确定时刻，Local Date/Time 表示地区日历中的时间。预约、生日、账期等业务必须先确定语义，再决定存储字段和时区转换。
- 显示时使用用户 Locale 和所需的 `timeZone`；不能用浏览器当前时区猜测业务时区，更不能用固定毫秒偏移处理 DST。
- 在根元素声明 `lang` 与正确的 `dir`。CSS 优先使用 Logical Properties，如 `margin-inline-start`、`padding-block`、`inset-inline-end`。
- 方向性的箭头、排序、手势和进度含义需要单独审查；品牌图形、代码、数字或时间线不一定应随 `dir` 翻转。

## Demo：用逻辑属性支持 RTL

```css
.card {
  border-inline-start: 4px solid var(--accent);
  padding-inline: 1rem;
  margin-block: 0.75rem;
}
```

将 `<html dir="rtl" lang="ar">` 与 `<html dir="ltr" lang="en">` 交替测试，确认强调边框与间距会随阅读方向变化。不要只用截图判断，还应检查焦点与内容顺序。

## 相关知识

- [国际化与本地化](./05-国际化与本地化.md)
- [设计令牌与组件系统](./07-设计令牌与组件系统.md)

## 参考资料

- [MDN：DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)：按 Locale 与 Time Zone 格式化时间。
- [W3C：Authoring HTML—Handling Right-to-left Text](https://www.w3.org/International/questions/qa-html-dir)：正确设置 `dir`、语言与双向文本。

