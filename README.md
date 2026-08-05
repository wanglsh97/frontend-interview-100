# 前端全域知识集

一套以前端为起点，逐步延伸到全栈、工程、架构、跨端、云与 AI 的开放知识课程。

项目保留“前端面试 100 问”的起点，但仓库本质是**知识地图与课程大纲**，不是题库。当前已完成 32 节课程、261 个规划知识文档的大纲，并已完成 Lesson 01～21 的 164 篇知识文档，遵循“先大纲、后细节”和“广度优先”的原则持续完善。

## 总体学习路径

基础、进阶、深入只是大致导航，不是岗位等级或硬性边界。实际顺序以知识依赖为准。

```mermaid
flowchart LR
  A[基础 · 建立共同语言] --> B[进阶 · 完整工程能力]
  B --> C[深入 · 架构与全栈]
  C --> D[AI 与未来计算]

  A --> A1[网络 / HTML / CSS]
  A --> A2[JavaScript / TypeScript / 浏览器]
  A --> A3[算法 / Git / 模块 / 框架]

  B --> B1[工程化 / 构建 / 测试 / 状态]
  B --> B2[性能 / 安全 / 可访问性]
  B --> B3[Node / API / 数据库 / DevOps]
  B --> B4[可视化 / 图形媒体 / 跨端]

  C --> C1[前端架构 / 分布式系统]
  C --> C2[Rust / WASM / Python]

  D --> D1[AI 应用 / RAG / Agent]
  D --> D2[前沿 Web 与未来计算]
```

## 课程目录

### 基础 · 建立共同语言

| 课程 | 主题与范围 |
| --- | --- |
| [Lesson 01 · 网络](lesson01-网络/index.md) | 网络分层、DNS、传输协议、HTTP、TLS、实时通信与排障 |
| [Lesson 02 · HTML 与 Web 标准](lesson02-HTML与Web标准/index.md) | 文档语义、表单、媒体、SEO、嵌入内容与 Web Components |
| [Lesson 03 · CSS 与视觉布局](lesson03-CSS与视觉布局/index.md) | 层叠、布局、响应式、动效、预处理器和样式架构 |
| [Lesson 04 · JavaScript](lesson04-JavaScript/index.md) | 语言类型、作用域、对象、异步、模块和语言演进 |
| [Lesson 05 · TypeScript](lesson05-TypeScript/index.md) | 类型建模、收窄、泛型、类型运算、声明和运行时校验 |
| [Lesson 06 · 浏览器与 Web API](lesson06-浏览器与WebAPI/index.md) | 浏览器架构、渲染、DOM、存储、Worker 和 DevTools |
| [Lesson 07 · 算法与计算机基础](lesson07-算法与计算机基础/index.md) | 复杂度、数据结构、算法模式、内存和操作系统基础 |
| [Lesson 08 · Git 与工程协作](lesson08-Git与工程协作/index.md) | 版本控制、分支、评审、发布和技术决策 |
| [Lesson 09 · 模块与包管理](lesson09-模块与包管理/index.md) | ESM、CommonJS、package.json、包管理器和依赖治理 |
| [Lesson 10 · 前端框架](lesson10-前端框架/index.md) | React、Vue、Angular、Svelte、Next.js、Nuxt 和框架选型 |

### 进阶 · 完整工程能力

| 课程 | 主题与范围 |
| --- | --- |
| [Lesson 11 · 前端工程化](lesson11-前端工程化/index.md) | 项目结构、配置、Lint、Monorepo、迁移和研发效能 |
| [Lesson 12 · 构建工具与编译](lesson12-构建工具与编译/index.md) | Vite、Webpack、Rspack、Rollup、Babel、esbuild 和构建原理 |
| [Lesson 13 · 测试与质量保障](lesson13-测试与质量保障/index.md) | 单元、组件、集成、E2E、视觉、契约和测试治理 |
| [Lesson 14 · 状态管理与数据流](lesson14-状态管理与数据流/index.md) | 客户端状态、服务端状态、状态机、并发和本地优先 |
| [Lesson 15 · Web 性能](lesson15-Web性能/index.md) | 指标、网络、渲染、主线程、内存、交付和持续监控 |
| [Lesson 16 · Web 安全与身份](lesson16-Web安全与身份/index.md) | Web 攻击、CSP、会话、OAuth、Passkey、供应链和隐私 |
| [Lesson 17 · 可访问性、国际化与设计系统](lesson17-可访问性国际化与设计系统/index.md) | WCAG、ARIA、键盘、国际化、设计令牌和系统治理 |
| [Lesson 18 · Node.js](lesson18-Node.js/index.md) | 运行时、流、HTTP 服务、进程、任务、CLI 和服务质量 |
| [Lesson 19 · API 设计与后端基础](lesson19-API设计与后端基础/index.md) | REST、GraphQL、Schema、幂等、权限、BFF 和实时接口 |
| [Lesson 20 · 数据库与缓存](lesson20-数据库与缓存/index.md) | SQL、索引、事务、PostgreSQL、SQLite、NoSQL 和 Redis |
| [Lesson 21 · 数据可视化](lesson21-数据可视化/index.md) | 视觉编码、SVG、Canvas、图表、大数据、地图和可信表达 |
| [Lesson 22 · 图形、3D 与音视频](lesson22-图形3D与音视频/index.md) | WebGL、WebGPU、Three.js、媒体、WebCodecs 和 WebRTC |
| [Lesson 23 · 跨端与桌面应用](lesson23-跨端与桌面应用/index.md) | PWA、小程序、React Native、Flutter、Electron 和 Tauri |
| [Lesson 24 · DevOps、云与可观测性](lesson24-DevOps云与可观测性/index.md) | Shell、Nginx、Docker、CI/CD、AWS、Kubernetes 和 SRE |

### 深入 · 架构、全栈与未来

| 课程 | 主题与范围 |
| --- | --- |
| [Lesson 25 · 前端架构与大型应用](lesson25-前端架构与大型应用/index.md) | 领域边界、渲染架构、微前端、平台和渐进迁移 |
| [Lesson 26 · 系统设计与分布式系统](lesson26-系统设计与分布式系统/index.md) | 一致性、消息、缓存、弹性、容灾和容量设计 |
| [Lesson 27 · Rust、WASM 与高性能计算](lesson27-Rust-WASM与高性能计算/index.md) | Rust、WebAssembly、互操作、高性能工具和计算场景 |
| [Lesson 28 · Python 与自动化](lesson28-Python与自动化/index.md) | Python、脚本、数据处理、Web API 和 AI 生态协作 |
| [Lesson 29 · AI 应用工程](lesson29-AI应用工程/index.md) | LLM、流式 UI、结构化输出、多模态、评测和安全 |
| [Lesson 30 · RAG](lesson30-RAG/index.md) | 数据摄取、切分、向量检索、重排、引用和评测 |
| [Lesson 31 · Agent 工程](lesson31-Agent工程/index.md) | 工具、MCP、上下文、记忆、工作流、权限和可靠执行 |
| [Lesson 32 · 前沿 Web 与未来计算](lesson32-前沿Web与未来计算/index.md) | 新 Web API、端侧 AI、Local-first、WebXR、身份和 Agent Web |

每节课的 `index.md` 只负责课程范围、知识大纲、文档地图和适合层级。具体知识拆为独立 Markdown，采用“简明文本 + Demo”，复杂场景补充 Mermaid 流程图和高质量参考资料；Lesson 01～21 已按此结构完成，其余课程将依次补充。

## 网站能力

- 全文搜索知识主题、说明和领域
- 按学习阶段和知识领域浏览
- 知识大纲图与课程文档地图
- 学习进度本地保存
- 深色模式和移动端适配
- 纯静态 GitHub Pages，Markdown 是唯一内容来源

## 本地运行

```bash
python3 -m http.server 4173
```

访问 `http://localhost:4173/website/`。

## GitHub Pages

仓库使用 [`.github/workflows/pages.yml`](.github/workflows/pages.yml) 将 `website/` 与根目录课程组装为发布产物。在仓库 Pages 设置中选择 **GitHub Actions**，推送到 `main` 后自动发布。

## 内容规范

- [AGENTS.md](AGENTS.md)：内容定位、课程结构、写作和验证的最高规范。
- [CONTENT.md](CONTENT.md)：课程目录与维护入口。
- [CONTRIBUTING.md](CONTRIBUTING.md)：贡献流程。
