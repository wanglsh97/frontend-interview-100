---
title: 后量子 Web 安全
description: 以 crypto-agility 管理后量子密码迁移，而不是临时替换某个算法
---

# 后量子 Web 安全

量子计算会改变部分公钥密码的风险模型；Web 工程的重点是识别依赖、支持可替换算法并规划兼容迁移。

## 核心知识

- 后量子密码（PQC）主要影响密钥交换和数字签名；对称加密、TLS 协议版本和证书生命周期也要一并评估。
- 迁移应从资产盘点开始：TLS 终止点、SDK、证书、代码签名、设备固件和供应链都可能嵌入算法假设。
- 使用标准库、浏览器和基础设施提供的能力；不要自行实现密码算法。Hybrid 部署、性能、互操作与回滚策略需要在真实链路中验证。
- 没有适用于所有系统的统一切换日期。以标准状态、供应商支持和自身威胁模型决定实验与上线节奏。

## Demo

先将加密依赖记录为可审计资产，而不是直接修改生产 TLS 配置：

```json
{
  "endpoint": "api.example.com",
  "purpose": "TLS termination",
  "keyExchange": "provider-managed",
  "signature": "provider-managed",
  "owner": "platform",
  "migrationPlan": "test hybrid support in staging"
}
```

将清单接入发布评审。观察每个关键入口是否有负责人、当前算法来源、测试环境和回滚路径；缺少任何一项时，不能把“支持 PQC”当作已完成。

## 相关知识

- [HTTPS 与 TLS](../lesson01-网络/05-HTTPS与TLS.md)
- [软件供应链](../lesson24-DevOps云与可观测性/10-云安全与成本.md)

## 参考资料

- [NIST Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography)：跟踪标准化项目及已发布标准。
- [IETF TLS Working Group](https://datatracker.ietf.org/wg/tls/about/)：了解 TLS 扩展与互操作讨论。
