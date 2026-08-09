---
title: Monorepo 与任务编排
description: 用 Package Boundary、Task Graph、Cache 与 Affected Scope 管理多包仓库
---

# Monorepo 与任务编排

Monorepo 是多个相关 Package 共享版本库的组织方式；它不自动解决依赖方向、发布策略或团队 Ownership。

## 编排边界

- Workspace 定义 Package 与依赖关系；每个 Package 仍应有独立的 Public API、依赖声明和测试责任。
- Task Graph 按 `build`、`test`、`lint` 等任务依赖排序；Cache Key 必须包含输入、配置、工具版本和环境，错误缓存比不缓存更危险。
- Affected 执行缩短反馈时间，但依赖图不完整、生成文件遗漏或全局配置变化会导致漏测，应保留定期全量验证。
- Remote Cache 可共享确定性任务结果；Secret、环境差异和非确定性输出不能被不加区分地缓存。

## Demo：声明任务依赖

```json
{ "tasks": { "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] } } }
```

先构建依赖 Package 再构建当前 Package；修改生成配置后验证 Cache 是否正确失效，而不只测缓存命中速度。

## 相关知识

- [项目结构与边界](./01-项目结构与边界.md)
- [开发者体验与研发效能](./07-开发者体验与研发效能.md)

## 参考资料

- [Turborepo · Task Dependencies](https://turborepo.com/docs/crafting-your-repository/using-tags)：理解任务依赖和缓存边界。
