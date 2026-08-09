---
title: Git 数据模型与日常操作
description: 理解 Working Tree、Index、Commit、Object、Reference 与可恢复的本地变更
---

# Git 数据模型与日常操作

Git 用内容寻址对象和可移动的 Reference 表示历史；日常命令的差异来自它们操作 Working Tree、Index、Commit 或 Reference 的哪一层。

## 三个状态与对象

- Working Tree 是当前检出的文件，Index 是下一次 Commit 的候选快照，`HEAD` 指向当前 Commit 或 Branch。
- Commit 指向一棵 Tree 和父 Commit，Tree 指向目录条目，Blob 保存文件内容；Branch 与 Tag 本质上是指向 Commit 的 Reference。
- `git status` 先确认变化位于哪一层，`git diff` 比较 Working Tree 与 Index，`git diff --staged` 比较 Index 与 `HEAD`。
- `restore`、`reset`、`revert` 都可能“撤销”，但影响层级不同；共享历史优先用新增 Commit 的 `revert`，不要凭感觉重写 Reference。

## Demo：观察暂存快照

```sh
git status
git diff
git add src/app.js
git diff --staged
git commit -m "feat: add greeting"
git log --oneline -3
```

依次运行并修改同一文件两次：第一次 `git add` 后再修改，`git diff --staged` 与 `git diff` 会显示不同内容，说明 Index 不是“文件夹”，而是独立快照。

## 恢复边界

- `git restore <file>` 默认恢复 Working Tree；使用 `--staged` 才从 Index 取消暂存。
- `git reflog` 记录本地 Reference 移动，是恢复误删 Branch、误 Rebase 的重要入口；它不是远程备份，也可能被清理。
- 任何覆盖性操作前先看 `status`、`diff`、目标 Commit；未提交且无备份的内容可能无法恢复。

## 相关知识

- [分支、合并与变基](./02-分支合并与变基.md)
- [冲突处理与历史修复](./03-冲突处理与历史修复.md)

## 参考资料

- [Pro Git · Git Internals](https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain)：理解 Object、Reference 与底层模型。
- [Git documentation · git restore](https://git-scm.com/docs/git-restore)：核对恢复命令影响的层级。
