---
title: Python 与 AI 生态
description: 连接模型 SDK、数据处理、向量检索、任务运行与 Web 应用边界
---

# Python 与 AI 生态

Python 拥有丰富 AI 库，但“能调用模型”不等于具备可靠 AI 应用；输入数据、成本、延迟、评估、安全和人类确认仍需单独设计。

## 核心知识

- Python 常承担 Data Ingestion、Embedding、Model SDK、Evaluation、Batch Task 和服务编排；前端负责交互、流式呈现与用户授权。
- 选择 Library 时区分 Model Provider SDK、Framework、Vector Store Client 与本地计算库，固定版本并审查传输数据和 License。
- 长时间模型调用与批任务需要 Queue、Retry、Idempotency、Rate Limit、Cost Budget 和可取消状态；不要在同步 Web Request 中无限等待。
- Prompt、Document、Trace 和用户反馈可能含敏感数据，需定义 Redaction、Retention、Access Control 和 Evaluation Dataset 的治理。

## Demo：为模型调用设置预算

```python
if request.tokens > settings.max_input_tokens:
    raise ValueError('input too large')
result = await model.generate(request)
```

同时记录 Model、版本、Token、Latency、Cost 和结果状态，但不记录未脱敏原文。用离线 Evaluation 和线上监控验证质量变化。

## 相关知识

- [AI 应用工程](../lesson29-AI应用工程/index.md)
- [RAG](../lesson30-RAG/index.md)

## 参考资料

- [Python Packaging User Guide](https://packaging.python.org/en/latest/)：管理 AI 项目的依赖与可复现环境。
- [OpenTelemetry Python](https://opentelemetry.io/docs/languages/python/)：为模型调用和服务链路接入 Trace 与 Metrics。
