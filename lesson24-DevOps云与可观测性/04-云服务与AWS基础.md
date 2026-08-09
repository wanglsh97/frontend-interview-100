---
title: 云服务与 AWS 基础
description: 用计算、存储、网络、身份和托管服务建立云资源的共同心智模型
---

# 云服务与 AWS 基础

云服务把基础设施抽象为按需资源，但权限、网络、数据责任与成本不会自动消失；AWS 名称只是理解通用云能力的一组例子。

## 核心知识

- Compute 可为 VM、Container、Function 或托管 Platform；选择取决于运行时、扩缩容、启动延迟、运维边界与成本曲线。
- Object Storage、Block Storage、Database 与 Cache 的一致性、访问模型和生命周期不同；不要把上传文件、事务数据和临时缓存放在同一种存储中。
- VPC、Subnet、Route、Security Group、Load Balancer、DNS 和 TLS 共同构成访问路径。公网可访问与“只允许目标端口”是两项不同控制。
- IAM 的 Principal、Policy、Role 与临时凭证应贯彻最小权限；应用使用 Workload Identity/Role，不在代码或环境镜像中写长期 Key。

## Demo：权限策略的资源边界

```json
{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::public-assets-example/*"
}
```

用 IAM Policy Simulator 或测试 Role 验证允许的对象和拒绝的对象；不要把示例替换成全局 `*` 以便“先跑通”。

## 参考资料

- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html)：从安全、可靠性、性能、成本和运维角度评估架构。
- [AWS IAM User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html)：理解 Principal、Policy、Role 与临时凭证。
