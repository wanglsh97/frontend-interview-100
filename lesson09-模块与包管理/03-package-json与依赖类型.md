---
title: package.json 与依赖类型
description: 用 package.json 定义 Package 元数据、入口、脚本和运行时依赖边界
---

# package.json 与依赖类型

`package.json` 是 Package 的公共元数据和安装契约；字段的含义取决于消费者、Registry、Package Manager 与 Runtime。

## 依赖边界

- `dependencies` 是发布后运行所需的直接依赖；`devDependencies` 只服务开发、构建或测试，不能被运行产物隐式依赖。
- `peerDependencies` 声明宿主应提供的兼容依赖，常用于 Plugin 或 Framework Library；同时需要定义 Version Range 和未满足时的行为。
- `optionalDependencies` 允许安装失败，但代码必须有真实 Fallback；`bundledDependencies` 会随 Package 打包，需谨慎评估体积和审计。
- `scripts` 是项目自动化入口；不要把 Secret 或不可复现的本机假设硬编码进脚本。

## Demo：明确 React Library 的 Peer Contract

```json
{
  "name": "@acme/widget",
  "peerDependencies": { "react": "^18.0.0 || ^19.0.0" },
  "devDependencies": { "react": "^19.0.0", "typescript": "^5.0.0" },
  "exports": { ".": "./dist/index.js" }
}
```

开发时需要 `react` 运行测试，但发布时不应把它复制为普通 `dependencies`；消费者需要安装兼容 React 版本，避免多个 React 实例破坏 Context 或 Hook。

## 相关知识

- [模块解析与 Package Exports](./02-模块解析与PackageExports.md)
- [语义化版本与锁文件](./04-语义化版本与锁文件.md)

## 参考资料

- [npm Docs · package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json)：查询字段与依赖类型当前语义。
- [Node.js · Packages](https://nodejs.org/api/packages.html)：理解 `type`、入口和 Package Scope。
