---
title: Embedding 与向量索引
description: 用向量表示、相似度、索引参数和版本管理支撑语义检索
---

# Embedding 与向量索引

Embedding 将文本映射为向量以比较语义相近度，但相似不等于相关、正确或可授权；模型、语言和索引参数都需通过任务数据验证。

## 核心知识

- Embedding Model、维度、归一化和 Similarity Metric 必须匹配；Cosine、Dot Product、Euclidean Distance 的含义不能混用。
- ANN Index 用 HNSW、IVF 等方法在延迟、内存和 Recall 间取舍；Index 参数改变会影响召回，需要离线和线上评估。
- 多语言、代码、表格和领域术语可能需要不同 Model 或字段策略；不要假设通用 Embedding 对每种语言和内容同样有效。
- 每个 Vector 记录 Embedding Model/Version、Chunk Version 和时间；切换 Model 时支持并行索引或重建，避免新旧向量混比。

## Demo：版本化 Vector

```json
{ "chunk_id": "c-42", "embedding_model": "embed-v3", "embedding_version": 3, "dimensions": 1536 }
```

用固定 Query Set 比较旧新 Index 的 Recall@k 与 Latency；迁移完成前按 Version 查询，不能在一个距离空间中混合不同 Model 的向量。

## 参考资料

- [FAISS Documentation](https://faiss.ai/)：了解向量 Similarity Search 和 ANN Index。
- [pgvector](https://github.com/pgvector/pgvector)：了解 Postgres 中的向量存储与索引选择。
