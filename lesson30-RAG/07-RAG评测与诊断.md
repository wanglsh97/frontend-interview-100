---
title: RAG 评测与诊断
description: 分解 Ingestion、Retrieval、Context 与 Generation 信号，定位 RAG 失败根因
---

# RAG 评测与诊断

端到端答案差只能说明系统有问题；RAG 需要分层测量，才能知道是数据、Chunk、检索、重排、Context、模型还是权限导致失败。

## 核心知识

- Retrieval Metric 包括 Recall@k、MRR、nDCG、Latency 和 Filter Accuracy；Ground Truth 需要标注正确 Source/Chunk 与允许的替代证据。
- Generation Metric 包括 Correctness、Faithfulness/Support、Citation Precision、Completeness、Style 和拒答正确性；模型裁判需校准并辅以人工复核。
- 诊断记录 Query、Rewrite、Filter、候选、Rerank、Context、Model、Prompt、Answer、Citation 与 Token/Latency，形成可回放 Trace。
- Failure Taxonomy 区分 Not Indexed、Permission Denied、Retrieval Miss、Ranking Error、Context Overflow、Unsupported Claim 和 Model Formatting Error。

## Demo：分层追踪

```json
{ "query_id": "q1", "retrieved": ["c2", "c9"], "context": ["c2"], "citations": ["c2"], "status": "complete" }
```

对错误回答回放 Trace，先确认 Gold Chunk 是否存在和被授权，再判断是检索还是生成问题；不要只修改 Prompt 掩盖 Index 缺陷。

## 参考资料

- [RAGAS](https://docs.ragas.io/)：了解 RAG 评测常用维度与限制。
- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)：建立可版本化的任务评测。
