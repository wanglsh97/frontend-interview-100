---
title: API 契约与资源建模
description: 用稳定的资源、操作、Schema 和失败语义定义跨团队服务边界
---

# API 契约与资源建模

API 是独立演进的调用方与服务方之间的契约；先建模业务能力和状态转换，再选 REST、GraphQL 或 RPC 的表达形式。

## 核心知识

- 契约包含资源标识、输入输出、权限、错误、顺序、一致性与兼容策略，不只是 URL 和 JSON 示例。
- 资源适合表达可寻址的业务实体；动作适合不可自然映射为 CRUD 的命令。命名应面向领域，不泄露数据库表和内部微服务拓扑。
- 服务端是最终的校验和授权边界；客户端类型与 UI 约束改善开发体验，但不替代服务端验证。
- 提供机器可读 Schema、可运行示例和契约测试，让 SDK、Mock、文档与服务实现从同一来源演进。

## Demo：定义最小资源契约

```yaml
paths:
  /projects/{projectId}:
    get:
      responses:
        '200': { description: Project found }
        '404': { description: Project not found or not visible }
```

将这段 OpenAPI 与实际响应一起测试；调用方应只依赖已声明的字段和状态码。响应中的 `404` 是否隐藏资源存在性，取决于安全策略，需全局一致。

## 相关知识

- [REST API](./02-REST-API.md)
- [Schema、校验与错误模型](./04-Schema校验与错误模型.md)

## 参考资料

- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)：定义 HTTP API 的机器可读契约。
- [Google API Design Guide](https://google.aip.dev/)：参考长期可维护的资源、方法与错误设计原则。

