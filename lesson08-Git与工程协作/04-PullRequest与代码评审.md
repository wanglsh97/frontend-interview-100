---
title: Pull Request 与代码评审
description: 用小而可验证的 Pull Request 建立正确性、可维护性与知识共享
---

# Pull Request 与代码评审

Pull Request 是变更协商和质量门禁，不是合并前的形式手续。

## 评审重点

- PR 应说明问题、方案、风险、验证方式和回滚路径；把无关重构与功能变更拆开。
- Reviewer 先看行为、边界、安全、测试和可维护性，再讨论风格；评论应指出证据和建议动作。
- Code Owner、Required Review、CI 与合并策略共同定义责任，不能用“已批准”替代自动验证。

## Demo：PR 描述模板

```md
## 变更
- 修复搜索结果被旧请求覆盖
## 验证
- 单测：npm test
- 手工：快速连续输入三个关键词
## 风险与回滚
- 风险：请求取消兼容性；回滚此 PR 即可
```

提交前让未参与实现的人按描述复现验证，描述无法复现通常表示范围或证据不够清楚。

## 相关知识

- [冲突处理与历史修复](./03-冲突处理与历史修复.md)
- [Git Hook 与提交规范](./05-GitHook与提交规范.md)

## 参考资料

- [GitHub Docs · Code review](https://docs.github.com/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests)：查询 PR Review 流程和权限。
