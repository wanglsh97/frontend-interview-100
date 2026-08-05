---
title: Schema、校验与错误模型
description: 在服务端校验边界输入，并用稳定、可操作且不泄露内部信息的错误模型反馈失败
---

# Schema、校验与错误模型

Schema 将输入、输出和不变量显式化；错误模型要让调用方能够正确恢复、提示或重试，而不暴露内部实现细节。

## 核心知识

- 在服务端对类型、长度、格式、范围、对象关系和权限进行校验；客户端校验只能减少无效请求，不能作为防御。
- 区分 Validation Error、Authentication/Authorization Error、Not Found、Conflict、Rate Limit 和 Internal Error，给出稳定的机器可读 `code`。
- 错误响应可包含字段路径、用户可读消息和 Request ID，但不应回显密码、Token、SQL、Stack 或供应商内部错误。
- Schema 演进优先新增可选字段、宽容读取、明确废弃期和兼容测试；改变字段含义常比删字段更危险。

## Demo：统一错误对象

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Request contains invalid fields.",
    "fields": [{ "path": "email", "code": "invalid_format" }],
    "requestId": "req_123"
  }
}
```

让客户端按 `code` 和 `fields` 分支处理，而不是匹配自然语言 `message`；服务端日志用 `requestId` 关联内部异常详情。

## 相关知识

- [API 契约与资源建模](./01-API契约与资源建模.md)
- [认证、授权与限流](./07-认证授权与限流.md)

## 参考资料

- [RFC 9457：Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457)：使用标准问题响应表达 HTTP API 错误。
- [JSON Schema](https://json-schema.org/specification)：定义和验证 JSON 数据结构。

