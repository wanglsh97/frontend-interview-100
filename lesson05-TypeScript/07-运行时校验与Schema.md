---
title: 运行时校验与 Schema
description: 在 API、表单、配置和存储边界以 Schema 验证 unknown 数据，再映射为可信 Type
---

# 运行时校验与 Schema

网络响应、URL、表单、环境变量和缓存数据在进入应用时都是 `unknown`；TypeScript 不会替这些数据做运行时验证。

## 静态 Type 与运行时 Schema

- Static Type 服务开发时检查，Runtime Schema 服务执行时校验；两者应共享领域命名和测试，但不能互相假装已经验证。
- Parser 应返回受信任的值或清晰错误，避免在入口使用 `as User` 直接把未知 JSON 伪装成业务对象。
- Schema 需要明确可选字段、默认值、未知字段策略、版本迁移和错误呈现；这些都是 API Contract 的一部分。
- 可以手写 Guard，或选用 Schema Library；选型取决于生态、性能、错误信息和 Type 推导质量，不是 TypeScript 的内置能力。

## Demo：手写窄而真实的 Parser

```ts
type User = { id: string; name: string };

function parseUser(input: unknown): User {
  if (typeof input !== 'object' || input === null) throw new TypeError('user must be an object');
  const value = input as Record<string, unknown>;
  if (typeof value.id !== 'string' || typeof value.name !== 'string') {
    throw new TypeError('user fields are invalid');
  }
  return { id: value.id, name: value.name };
}

console.log(parseUser(JSON.parse('{"id":"u1","name":"Ada"}')));
```

运行 `npx tsc --strict --noEmit schema.ts`，再给 JSON 添加数字 `id` 验证 Parser 确实拒绝错误数据。这里的断言只用于在已检查 Object 后读取 Property，并不替代检查本身。

## 相关知识

- [类型模型与类型推断](./01-类型模型与类型推断.md)
- [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)

## 参考资料

- [TypeScript Handbook · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)：学习从 `unknown` 收窄到可信 Type 的基础。
- [JSON Schema](https://json-schema.org/understanding-json-schema/)：了解跨语言 Schema 的通用表达与验证模型。
