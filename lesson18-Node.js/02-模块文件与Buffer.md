---
title: 模块、文件与 Buffer
description: 使用 ESM、文件系统和二进制数据 API 安全地组织服务端代码与数据边界
---

# 模块、文件与 Buffer

Node.js 同时支持 ESM 和 CommonJS；文件、路径和二进制数据应保持明确编码与边界，避免把用户输入直接变成系统路径。

## 核心知识

- ESM 使用静态 `import`、URL 语义和异步加载模型；CommonJS 使用 `require` 和缓存。一个项目应明确模块策略，跨边界互操作要按 Node 规则验证。
- `Buffer` 是原始字节序列，`string` 是经过编码解释的文本。网络、文件、加密和 Stream 边界常处理 Buffer，编码转换应显式指定。
- 使用 `node:path` 和受控基目录构造文件路径，拒绝逃逸根目录的输入；不要将 URL 参数直接交给 `readFile` 或 Shell。
- 异步 `fs/promises` 改善并发，但不能代替访问控制、原子写入策略和错误处理。

## Demo：限制文件读取根目录

```js
import path from 'node:path';
import { readFile } from 'node:fs/promises';

const root = path.resolve('public');
const filePath = path.resolve(root, userPath);
if (!filePath.startsWith(`${root}${path.sep}`)) throw new Error('invalid path');
const bytes = await readFile(filePath);
```

分别传入 `guide.md` 与 `../.env` 验证；后者必须被拒绝。生产系统还需处理符号链接、允许列表、MIME Type 和访问授权，不能把该片段作为通用文件服务。

## 相关知识

- [ESM 与 CommonJS](../lesson09-模块与包管理/01-ESM与CommonJS.md)
- [Node 安全与性能](./08-Node安全与性能.md)

## 参考资料

- [Node.js：Modules](https://nodejs.org/api/modules.html)：查阅 CommonJS、解析与缓存模型。
- [Node.js：Buffer](https://nodejs.org/api/buffer.html)：理解字节、编码与 Buffer API。

