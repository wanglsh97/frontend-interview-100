---
title: Python Web API
description: 用 FastAPI、Schema、依赖注入、认证与异步边界提供可靠服务接口
---

# Python Web API

Python Web API 的质量来自稳定契约、输入校验、认证、超时、日志和部署模型，而不是路由函数本身。

## 核心知识

- FastAPI 可从 Type Hint/Pydantic Model 生成校验与 OpenAPI，但 Schema 变更仍要考虑 Consumer、兼容和错误语义。
- Route Handler 应协调 Application Service，不把 Database、Permission、业务规则和 HTTP 细节混在一个函数中。
- `async def` 只适用于非阻塞依赖；同步 ORM、CPU 计算或 SDK 调用应移动到合适的线程/任务边界。
- 认证授权、Rate Limit、CORS、Request Size、Timeout、Health Check 和 Structured Log 是生产 API 的基础，不可由框架默认值替代。

## Demo：显式请求模型

```python
class CreateTask(BaseModel):
    title: str = Field(min_length=1, max_length=200)

@app.post('/tasks', status_code=201)
async def create_task(input: CreateTask):
    return await service.create(input)
```

测试非法 Body、重复提交、无权限与下游超时；为成功响应、错误码和 Idempotency 语义编写 API Contract Test。

## 参考资料

- [FastAPI Documentation](https://fastapi.tiangolo.com/)：查阅请求校验、依赖、OpenAPI 与部署。
- [Pydantic Documentation](https://docs.pydantic.dev/)：理解 Model Validation 和序列化边界。
