---
title: Kubernetes 与云原生
description: 用声明式资源、控制循环、调度、服务发现和健康检查管理容器化工作负载
---

# Kubernetes 与云原生

Kubernetes 用声明式 Desired State 和 Controller 持续趋近目标状态；它适合需要编排的平台，但会增加网络、权限、排障和成本复杂度。

## 核心知识

- Pod 是调度单元，Deployment 管理无状态副本与滚动更新，Service 提供稳定访问入口；ConfigMap 与 Secret 注入配置但不会替代 Secret 管理策略。
- Request/Limits 影响调度和资源隔离；Readiness 决定是否接收流量，Liveness 触发重启，Startup Probe 保护慢启动应用。
- Ingress/Gateway、DNS、Network Policy、Service Account 与 RBAC 共同决定流量和身份边界；Cluster 内网络不应默认可信。
- 不要因“用了 Kubernetes”自动获得高可用。需要多副本、反亲和、容量、备份、升级演练和观测证据。

## Demo：Readiness Probe

```yaml
readinessProbe:
  httpGet:
    path: /health/ready
    port: 3000
  initialDelaySeconds: 3
```

让 `/health/ready` 仅在依赖可用且应用能服务请求时返回成功。使用 `kubectl describe pod` 和 Endpoint 状态验证未就绪 Pod 不接收 Service 流量。

## 参考资料

- [Kubernetes Documentation](https://kubernetes.io/docs/home/)：查阅 Workload、Service、Probe、RBAC 与网络模型。
- [Kubernetes：Liveness, Readiness, and Startup Probes](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)：区分三类健康检查。
