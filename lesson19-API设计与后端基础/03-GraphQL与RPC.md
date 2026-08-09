---
title: GraphQL 与 RPC
description: 比较图查询和远程调用模式，按数据聚合、操作语义和治理成本选择接口形式
---

# GraphQL 与 RPC

GraphQL 让客户端声明所需数据形状，RPC 直接表达业务动作；它们都需要授权、复杂度限制、缓存和演进治理。

## 核心知识

- GraphQL Schema 由 Type、Query、Mutation 与 Subscription 组成，适合多客户端的关联数据聚合；Resolver 仍需逐字段授权、批处理和 Error Boundary。
- GraphQL 不会自动消除 N+1、过度查询或权限泄露；使用 DataLoader、Query Complexity、Depth Limit、Persisted Query 等控制成本。
- RPC 适合清晰命令，例如 `ApproveInvoice`、`GenerateReport`；HTTP/JSON、gRPC 和 Connect 等只是传输与编码选择。
- 不必为每个系统统一一种风格：REST 可承担资源边界，GraphQL 可承担聚合读模型，RPC 可承担强业务命令。

## Demo：限制 GraphQL 查询复杂度

```graphql
query Project($id: ID!) {
  project(id: $id) { id name members { id displayName } }
}
```

服务端应为字段配置复杂度并在执行前拒绝超过预算的查询；只在前端限制选择集不能防止恶意调用者。使用 Trace 检查 Resolver 数量与下游请求数。

## 相关知识

- [Schema、校验与错误模型](./04-Schema校验与错误模型.md)
- [BFF、网关与实时接口](./08-BFF网关与实时接口.md)

## 参考资料

- [GraphQL Specification](https://spec.graphql.org/)：查阅 Schema、执行和错误响应定义。
- [gRPC：Core concepts](https://grpc.io/docs/what-is-grpc/core-concepts/)：理解 RPC、Service、Message 与 Streaming 模型。

