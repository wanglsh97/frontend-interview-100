---
title: CI、CD 与 GitHub Actions
description: 以可重复验证、制品溯源、环境审批和最小权限构建交付流水线
---

# CI、CD 与 GitHub Actions

CI 验证变更可集成，CD 将已验证制品交付到目标环境；两者的核心是可信输入、明确 Gate 与可追溯的输出。

## 核心知识

- Pipeline 应从 Lint、Test、Build、Security Scan 到 Artifact 发布逐层缩小不确定性；不把依赖网络、共享环境或手工步骤隐藏为“测试通过”。
- Build Once、Promote Many 避免不同环境重新构建得到不同制品；记录 Commit SHA、依赖锁文件、Image Digest 与部署版本。
- GitHub Actions 的 `permissions`、Token、Secret、Third-party Action 和 Fork PR 是攻击面；默认最小权限，固定 Action 到受信任 Revision。
- Environment Protection、Approval、Concurrency 与可回滚部署让高风险变更可控；部署失败应保留日志、Artifact 和明确的恢复路径。

## Demo：最小权限的检查 Job

```yaml
permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683 # v4.2.2
      - run: npm ci && npm test
```

示例固定到 `actions/checkout` 的完整 Commit SHA；升级时先审计变更再替换。用 Pull Request 验证 Job 在干净环境可复现，并确认它没有不需要的写权限。

## 参考资料

- [GitHub Actions Documentation](https://docs.github.com/actions)：查阅 Workflow、Artifact、Environment 与运行模型。
- [GitHub：Security hardening for GitHub Actions](https://docs.github.com/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)：核对 Token、Secret 和第三方 Action 风险。
