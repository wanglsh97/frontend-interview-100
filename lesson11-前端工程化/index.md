---
domain: 工程化与质量
title: 前端工程化
stage: advanced
status: complete
description: 用规范、工具、自动化和平台能力提升研发一致性与反馈速度
---

# Lesson 11 · 前端工程化

本课聚焦项目如何稳定演进，覆盖目录边界、配置、规范、Monorepo、自动化和开发者体验。重点是缩短可靠反馈回路，而不是为工具数量而工具化。

## 知识大纲

- 项目与配置边界
  - Domain/Feature/Layer、Public API、Dependency Direction、Module Boundary、Ownership
  - Environment、Configuration、Secret、Feature Flag、Schema、Build-time/Runtime 与可观测配置
- 质量与自动化
  - Lint、Format、Type Check、Static Analysis、Code Generation、Template 与质量门禁
  - 本地反馈、Pre-commit、CI、可跳过性、确定性与工具升级
- 规模与演进
  - Monorepo、Workspace、Task Graph、Cache、Affected、Remote Cache、Package Boundary 与版本策略
  - Dependency Upgrade、Codemod、Strangler、Compatibility Layer、平台能力与技术债治理
- 效能与治理
  - Onboarding、Build/Test 时间、Flaky Rate、Review Lead Time、认知负担与内开发者平台

## 文档地图

1. [项目结构与边界](./01-项目结构与边界.md)：设计可理解、可扩展的代码组织。
2. [环境、配置与秘密](./02-环境配置与秘密.md)：管理多环境差异和敏感配置。
3. [Lint、格式化与静态检查](./03-Lint格式化与静态检查.md)：统一 ESLint、Prettier、Stylelint 等工具职责。
4. [脚手架与代码生成](./04-脚手架与代码生成.md)：自动化重复结构并维护模板演进。
5. [Monorepo 与任务编排](./05-Monorepo与任务编排.md)：管理多包依赖、任务图和缓存。
6. [依赖升级与渐进迁移](./06-依赖升级与渐进迁移.md)：降低大型变更和技术债风险。
7. [开发者体验与研发效能](./07-开发者体验与研发效能.md)：用反馈时间和认知负担衡量工程系统。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- 具体打包器、测试和 CI/CD 分别放在专门课程。

## 延伸方向

- [Lesson 08 · Git 与工程协作](../lesson08-Git与工程协作/index.md)：将本地规范、评审和发布融入协作流程。
- [Lesson 12 · 构建工具与编译](../lesson12-构建工具与编译/index.md)：深入 Module Graph、Bundler 和编译优化。
- [Lesson 13 · 测试与质量保障](../lesson13-测试与质量保障/index.md)：建立分层测试和可靠质量门禁。
