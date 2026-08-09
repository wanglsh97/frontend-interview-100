---
title: Git Hook 与提交规范
description: 用 Hook、提交信息和自动检查降低低成本错误，但不依赖本地门禁保证质量
---

# Git Hook 与提交规范

Hook 能在 Git 事件前后执行检查；它是反馈加速器，不是不可绕过的安全或质量边界。

## 使用边界

- `pre-commit` 适合快速格式化、Lint 或相关测试；耗时检查应放 CI，避免阻塞日常工作。
- `commit-msg` 可校验提交格式；Conventional Commits 有助于生成 Changelog，但团队应先统一语义。
- Hook 可被跳过、未安装或版本不一致，因此服务端 CI/保护规则必须独立保证关键检查。

## Demo：最小提交信息检查

```sh
#!/bin/sh
grep -Eq '^(feat|fix|docs|refactor): .+' "$1" || {
  echo 'format: type: summary'; exit 1;
}
```

保存为 `.git/hooks/commit-msg` 并赋予可执行权限；提交 `fix: handle empty input` 验证通过。团队项目应通过工具化安装 Hook，不能要求手工复制。

## 相关知识

- [版本、发布与变更日志](./06-版本发布与变更日志.md)
- [Pull Request 与代码评审](./04-PullRequest与代码评审.md)

## 参考资料

- [Git documentation · githooks](https://git-scm.com/docs/githooks)：查询 Hook 名称、参数和执行时机。
