---
title: RAG 架构与适用边界
description: 用外部证据、检索、生成、引用与评测理解 RAG 的价值和失败模式
---

# RAG 架构与适用边界

RAG 在生成前检索外部知识并将候选证据提供给模型；它适合时效或私有知识问答，但不能替代确定性数据库查询、事务或权限系统。

## 核心知识

- 基本链路包括 Ingestion、Chunking、Embedding/Index、Retrieval、Rerank、Context Assembly、Generation、Citation 和 Evaluation。
- RAG 可改善知识更新和可追溯性，但仍会出现 Missed Retrieval、无关 Context、过期内容、错误引用和模型不遵循证据。
- 简单 FAQ、精确字段查询或强一致操作优先使用 Search、SQL、Rule 或 Tool；不要为了“AI 化”将所有业务操作改为 RAG。
- 设计时定义知识范围、答案允许的证据、权限、无答案语义、SLO、更新频率和成本预算。

## Demo：证据优先回答

```text
若给定 sources 不足以支持答案，回复“未在已授权资料中找到答案”，并返回可用 sources。
```

准备可回答、缺资料、冲突资料和越权资料四类 Query，验证系统不会编造答案或泄露未授权内容。

## 参考资料

- [Retrieval-Augmented Generation paper](https://arxiv.org/abs/2005.11401)：理解 RAG 的原始思想与实验设置。
- [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework)：从风险角度设计生成系统的控制。
