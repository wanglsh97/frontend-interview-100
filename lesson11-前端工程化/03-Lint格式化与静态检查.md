---
title: Lint、格式化与静态检查
description: 用 Formatter、Linter、Type Check 和架构规则提供快速、确定的工程反馈
---

# Lint、格式化与静态检查

Format、Lint、Type Check 和测试回答不同问题：格式统一、可疑代码、静态契约和运行行为不应相互替代。

## 工具职责

- Prettier 等 Formatter 消除格式争论，通常应自动运行；它不会发现业务 Bug 或依赖边界错误。
- ESLint/Stylelint 检查可疑模式、约定和可访问性规则；Rule 应有理由、Owner 和可渐进修复的范围。
- Type Check 发现静态契约不一致，但 `any`、断言和外部输入会绕过检查；它不能替代 Runtime Validation。
- 架构 Lint 能限制 Deep Import、循环依赖和非法层级；规则应避免误报过多，否则团队会整体忽略。

## Demo：分层本地检查

```json
{
  "scripts": {
    "format:check": "prettier --check .",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit"
  }
}
```

本地可快速运行对应命令，CI 再执行可重复的完整检查。不要在每次 Commit 强制全量慢检查，除非已证明反馈时间可接受。

## 相关知识

- [Git Hook 与提交规范](../lesson08-Git与工程协作/05-GitHook与提交规范.md)
- [测试与质量保障](../lesson13-测试与质量保障/index.md)

## 参考资料

- [ESLint · Rules](https://eslint.org/docs/latest/rules/)：查询 Rule 类别、配置和可修复性。
- [Prettier · Options](https://prettier.io/docs/options)：了解 Formatter 的有限、稳定配置面。
