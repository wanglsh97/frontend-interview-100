---
domain: 工程化与质量
title: Git 与工程协作
stage: foundation
status: complete
description: 用版本控制、评审和发布协作管理持续变化的软件
---

# Lesson 08 · Git 与工程协作

本课从 Git 数据模型出发，覆盖分支、合并、评审、提交规范和团队协作流程。目标是让变更可审查、可追溯、可恢复，而不是背诵命令表。

## 知识大纲

- Git 数据与本地变更
  - Working Tree、Index、Commit、Tree、Blob、Reference、HEAD、Reflog 与恢复边界
  - Status、Diff、Add、Commit、Restore、Reset、Stash 与可逆性判断
- 历史整合与协作
  - Branch、Merge、Rebase、Fast-forward、Conflict、Cherry-pick、Revert 与共享历史
  - Remote、Fetch、Push、Pull、Tracking Branch、Pull Request、Review、Ownership 与合并策略
- 质量与知识沉淀
  - Hook、Commit Message、Conventional Commit、Version、Changelog、Release 与自动化边界
  - RFC、ADR、Runbook、设计文档、决策权衡与异步协作

## 文档地图

1. [Git 数据模型与日常操作](./01-Git数据模型与日常操作.md)：理解提交、分支、暂存和引用。
2. [分支、合并与变基](./02-分支合并与变基.md)：选择合适的历史整合方式。
3. [冲突处理与历史修复](./03-冲突处理与历史修复.md)：安全处理错误提交和复杂冲突。
4. [Pull Request 与代码评审](./04-PullRequest与代码评审.md)：建立可审查变更和反馈规范。
5. [Git Hook 与提交规范](./05-GitHook与提交规范.md)：连接本地检查、提交信息和自动化。
6. [版本、发布与变更日志](./06-版本发布与变更日志.md)：管理语义化版本和发布记录。
7. [技术决策与工程文档](./07-技术决策与工程文档.md)：沉淀方案、权衡和长期上下文。

## 适合层级

- 这是基础，必掌握。

## 课程边界

- CI/CD 自动化放在 DevOps 课程，代码质量工具放在工程化课程。

## 延伸方向

- [Lesson 11 · 前端工程化](../lesson11-前端工程化/index.md)：继续配置项目边界、规范和研发效能。
- [Lesson 13 · 测试与质量保障](../lesson13-测试与质量保障/index.md)：把评审与自动化测试结合为质量门禁。
- [Lesson 24 · DevOps 云与可观测性](../lesson24-DevOps云与可观测性/index.md)：继续理解 CI/CD、发布、回滚和运行保障。
