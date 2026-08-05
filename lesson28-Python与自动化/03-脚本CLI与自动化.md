---
title: 脚本、CLI 与自动化
description: 用参数、文件、退出码、日志和幂等性将一次性脚本变为可靠工具
---

# 脚本、CLI 与自动化

自动化脚本也是软件：输入不可信、重复运行、部分失败和权限边界都要被设计，不能因“内部工具”忽略风险。

## 核心知识

- CLI 使用明确参数、默认值、Help、Exit Code 与 Machine-readable Output；不要靠位置参数或 Print 文本作为唯一接口。
- 文件操作使用 `pathlib`、临时文件和原子 Rename，避免相对路径、Shell Injection、覆盖用户数据和半写入文件。
- Batch Task 应可重试、可断点、可审计；对外部副作用使用 Idempotency Key、Dry Run 和确认机制。
- Logging 记录上下文、步骤和失败，不记录 Secret 或完整敏感数据；Scheduler/CI 应捕获 Exit Code 和 Log Artifact。

## Demo：支持 Dry Run 的 CLI

```python
parser.add_argument('--dry-run', action='store_true')
if args.dry_run:
    print(f'Would delete {path}')
else:
    path.unlink()
```

先在临时目录以 `--dry-run` 验证目标集合，再运行真实删除；生产脚本应拒绝宽泛路径并记录执行者和时间。

## 参考资料

- [argparse](https://docs.python.org/3/library/argparse.html)：构建有帮助信息与参数校验的 CLI。
- [pathlib](https://docs.python.org/3/library/pathlib.html)：安全处理文件系统路径。
