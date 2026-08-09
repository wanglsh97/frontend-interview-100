---
title: REST API
description: 用 HTTP 的资源、方法、状态码、缓存与条件请求语义设计可预测的服务接口
---

# REST API

REST API 借用 HTTP 的统一接口语义；“路径里全是动词”或“所有请求都返回 200”会让缓存、重试、监控和调用方处理失去共同规则。

## 核心知识

- `GET` 是安全读取，`PUT` 替换指定资源，`PATCH` 部分更新，`POST` 通常创建或提交命令，`DELETE` 删除；实际语义仍需由契约明确。
- 选择 `200`、`201`、`202`、`204`、`400`、`401`、`403`、`404`、`409`、`422`、`429`、`5xx` 需要表达真实结果，而不是让调用方解析成功消息。
- `ETag` 与 `If-Match` 可用于条件写入，避免静默覆盖；Cache-Control 和条件 GET 让可缓存资源降低网络与服务压力。
- URL 层级表达关系即可，避免无限嵌套；分页、筛选与排序是 Collection 的查询语义，不应混入隐藏的全局状态。

## Demo：带并发控制的更新

```http
PATCH /projects/p_123 HTTP/1.1
If-Match: "v7"
Content-Type: application/json

{ "name": "Knowledge Atlas" }
```

若当前 ETag 已变化，服务应返回可识别的冲突结果（如 `412 Precondition Failed`），客户端再拉取最新版本、提示用户或合并变更，而不是静默重试覆盖。

## 相关知识

- [幂等、并发与版本](./06-幂等并发与版本.md)
- [分页、过滤与批量](./05-分页过滤与批量.md)

## 参考资料

- [RFC 9110：HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110)：核对方法、状态码、条件请求与语义。
- [MDN：HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)：查阅常用状态码的语义与边界。

