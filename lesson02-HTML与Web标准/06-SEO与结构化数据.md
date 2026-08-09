---
title: SEO 与结构化数据
description: Search Engine Optimization、Metadata、Canonical URL、Crawler 与 Structured Data
---

# SEO 与结构化数据

Search Engine Optimization（SEO）让内容更容易被 Crawler 发现、理解和正确索引。HTML 提供强信号，但 Search Engine 会综合页面内容、Link、HTTP Status、站点质量和自身策略，任何单个 Tag 都不能保证排名或展示形式。

## 可发现、可抓取、可索引

```mermaid
flowchart LR
  A[通过 Link 或 Sitemap 发现 URL] --> B{Crawler 允许抓取吗}
  B -->|否| C[停止或推迟抓取]
  B -->|是| D[获取 HTTP Response]
  D --> E[解析 HTML 与可用资源]
  E --> F{允许 Index 吗}
  F -->|否| G[不加入 Index]
  F -->|是| H[理解 Content、Canonical 与 Structured Data]
  H --> I[形成 Search Result Candidate]
```

- 普通 `<a href>` 让 Crawler 和用户都能发现页面；只绑定 Click Handler 的元素不是等价 Link。
- `robots.txt` 控制 Crawler 是否允许抓取路径，不是可靠的保密或删除机制。
- `<meta name="robots" content="noindex">` 或相应 HTTP Header 告诉支持它的 Crawler 不索引页面，但 Crawler 必须先能抓取到该指令。
- 正确 HTTP Status 很重要：不存在页面应返回 `404` 或 `410`，临时故障使用合适的 `5xx`，不要让所有内容都成为 Soft 404。
- JavaScript Rendering 能被部分 Search Engine 处理，但 Server-rendered 或静态 HTML 通常更容易及时抓取、缓存和分享。

## Document Metadata

- `<title>` 提供页面级标题，应具体、唯一并与可见主 Heading 一致；Search Engine 仍可能生成不同 Title Link。
- `<meta name="description">` 提供摘要候选，不保证原样成为 Search Snippet。
- `<link rel="canonical">` 表示一组重复或近似页面中的首选 URL，是 Hint 而不是强制 Redirect。
- `lang`、可见 Heading、语义化 Section 和描述性 Link Text 帮助理解内容结构。
- `<meta name="keywords">` 不应作为现代 SEO 策略核心。
- `hreflang` 用于多语言或区域版本关系，必须使用可抓取 URL 并保持互相对应。

## Social Metadata

Open Graph、X Cards 等 Metadata 由具体平台定义，不属于 HTML Standard。它们影响分享预览，不等同于 Search Ranking Signal；应同时保留标准 `<title>`、Description 和可访问内容。

常见 Open Graph Property 包括 `og:title`、`og:description`、`og:image`、`og:url` 与 `og:type`。图片应使用绝对 HTTPS URL，并提供平台可抓取的稳定资源。

## Structured Data

Structured Data 用机器可读 Vocabulary 描述页面实体和关系。JSON-LD 是常见编码方式，Schema.org 提供共享 Vocabulary。

- 标记必须与页面可见内容一致，不能加入用户看不到的虚假评分、价格或作者信息。
- 使用最具体且被目标 Search Feature 支持的 Type 与 Property。
- 通过 Schema Validator 和目标 Search Engine Test 检查 Syntax 与 Eligibility。
- Structured Data 正确不保证出现 Rich Result，Search Engine 仍会判断质量、政策和查询场景。

## Demo：构建可验证的页面 Metadata

把示例中的域名和内容替换为真实页面，再保存为 HTML：

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>HTML 与 Web 标准课程｜前端全域知识集</title>
  <meta name="description" content="学习 HTML 文档、语义、表单、媒体和 Web Components。">
  <link rel="canonical" href="https://example.com/courses/html">
  <meta name="robots" content="index,follow">

  <meta property="og:type" content="article">
  <meta property="og:title" content="HTML 与 Web 标准课程">
  <meta property="og:description" content="用原生能力构建可靠 Web 文档。">
  <meta property="og:url" content="https://example.com/courses/html">
  <meta property="og:image" content="https://example.com/images/html-course.png">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "HTML 与 Web 标准",
    "description": "学习 HTML 文档、语义、表单、媒体和 Web Components。",
    "provider": {
      "@type": "Organization",
      "name": "前端全域知识集",
      "url": "https://example.com/"
    }
  }
  </script>
</head>
<body>
  <main><h1>HTML 与 Web 标准</h1></main>
</body>
</html>
```

使用 Nu Html Checker 检查 HTML，通过 [Schema Markup Validator](https://validator.schema.org/) 检查 JSON-LD，再用 [Rich Results Test](https://search.google.com/test/rich-results) 检查 Google 支持的 Search Feature。通过测试只说明结构可识别，不代表一定展示 Rich Result。

## 常见边界

- Canonical URL 与 Redirect、Internal Link、Sitemap 应尽量一致，互相冲突会削弱信号。
- 页面内容变化后需要重新 Crawl 和处理，搜索结果不会瞬时更新。
- SEO 不应牺牲真实用户的可读性、性能或 Accessibility。
- Structured Data、Open Graph 和可见 HTML 应来自同一数据源，避免发布后互相矛盾。

## 相关知识

- [文档结构与解析](./01-文档结构与解析.md)
- [语义化内容](./02-语义化内容.md)
- [图片与媒体](./04-图片与媒体.md)

## 参考资料

- [Google Search Central：SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)：建立 Crawling、Indexing、内容和 Link 的实践框架。
- [Google Search Central：Title links](https://developers.google.com/search/docs/appearance/title-link)：了解 Title Link 的生成信号和常见问题。
- [Google Search Central：Structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)：了解 Google 对 Structured Data 和 Rich Result 的使用边界。
- [Schema.org](https://schema.org/docs/documents.html)：查阅 Vocabulary、Type、Property 与数据模型。
- [RFC 9309：Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html)：理解 `robots.txt` 的标准语义和安全边界。
