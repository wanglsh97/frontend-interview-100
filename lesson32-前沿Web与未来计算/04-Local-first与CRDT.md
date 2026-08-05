---
title: Local-first 与 CRDT
description: 用本地数据、同步协议、冲突语义和权限治理评估离线优先协作应用
---

# Local-first 与 CRDT

Local-first 将数据和交互优先放在设备端，以同步实现协作与恢复；它改善离线体验，却增加冲突、权限、存储、备份和数据生命周期复杂度。

## 核心知识

- Local-first 关注离线可用、低延迟、用户所有权和协作；本地副本不等于无需 Server，Identity、Sync、Backup、Share 和多设备恢复仍需服务。
- CRDT 通过可合并数据类型在并发修改下收敛，但“自动合并”不等于业务语义正确；金额、库存、权限等不变量需要业务协调。
- Sync Protocol 需定义 Device ID、Operation Log、Version Vector、Snapshot、Compaction、Encryption、Access Revocation 和冲突可见性。
- Browser Storage 有配额、清理和多端差异；加密本地数据的 Key Management、恢复与共享需要产品级设计。

## Demo：操作日志

```json
{ "op_id": "device-a:42", "doc_id": "d-1", "type": "insert", "after": "p7", "value": "hello" }
```

离线在两个设备修改后再同步，验证收敛、顺序、撤销权限和冲突提示；不要只用单设备 Happy Path 评估 CRDT。

## 参考资料

- [Local-first software](https://www.inkandswitch.com/essay/local-first/)：理解 Local-first 的原则与取舍。
- [Yjs Documentation](https://docs.yjs.dev/)：了解 CRDT 协作数据结构和同步概念。
