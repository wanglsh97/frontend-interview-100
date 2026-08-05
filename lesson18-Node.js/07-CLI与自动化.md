---
title: CLI 与自动化
description: 用参数解析、退出码、标准流和可重复执行构建可靠的开发与运维命令行工具
---

# CLI 与自动化

CLI 是可组合的程序接口：输入、输出、退出码、配置和副作用都应稳定，才能被人和自动化流程可靠调用。

## 核心知识

- Positional Argument 表示对象，Option 表示行为或配置；为必需参数、默认值、互斥选项和 `--help` 提供明确反馈。
- `stdout` 输出机器或用户需要的正常结果，`stderr` 输出诊断；退出码 `0` 表示成功，非零表示不同失败类别，避免所有错误都 `console.log` 后继续执行。
- 支持 `--dry-run`、`--json`、非交互模式和幂等重试，让脚本可以安全集成 CI、Cron 或 Agent 工具调用。
- Shell 拼接用户输入会产生注入风险。优先使用 `spawn(command, args, { shell: false })`，限制可执行命令与路径。

## Demo：稳定的命令退出码

```js
if (!process.argv[2]) {
  console.error('usage: node cli.mjs <file>');
  process.exitCode = 2;
} else {
  console.log(JSON.stringify({ file: process.argv[2] }));
}
```

分别不带参数与传入参数运行，并检查 Shell 的退出码和标准输出。业务命令应把可预期失败映射到文档化的退出码，避免用异常 Stack 当作用户界面。

## 相关知识

- [模块、文件与 Buffer](./02-模块文件与Buffer.md)
- [供应链与依赖安全](../lesson16-Web安全与身份/07-供应链与依赖安全.md)

## 参考资料

- [Node.js：Process](https://nodejs.org/api/process.html)：查阅 argv、环境变量、信号与退出码。
- [Node.js：Child process](https://nodejs.org/api/child_process.html)：了解 `spawn`、参数传递和子进程生命周期。

