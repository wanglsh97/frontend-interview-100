---
title: Docker 与 Docker Compose
description: 通过 Image、Container、Volume、Network 和可复现构建组织运行环境
---

# Docker 与 Docker Compose

Container 打包进程及其依赖环境，不自动提供安全、数据持久化或生产编排；Image 可复现性和 Runtime 配置同样重要。

## 核心知识

- Image 是分层不可变模板，Container 是其运行实例；构建 Context、Layer Cache、Base Image 和 `.dockerignore` 影响体积、速度和供应链风险。
- 一个 Container 应以明确的主进程运行，正确处理 `SIGTERM`、健康检查、资源限制与非 Root 用户；不要用无限 Shell 脚本掩盖进程退出。
- Volume 持久化数据，Network 提供服务发现；本地 Compose 方便复现依赖，但不等价于生产的高可用、Secret 和权限模型。
- Multi-stage Build 可将构建工具排除出运行 Image；固定依赖版本、扫描漏洞并记录 SBOM，减少“本机正常”的环境漂移。

## Demo：最小化 Node Runtime Image

```dockerfile
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
```

运行 `docker build` 和 `docker run -p 8080:80`，检查产物仅包含静态文件。实际项目应固定 Base Image Digest，并按依赖实际支持的 Node 版本调整示例。

## 参考资料

- [Docker Docs：Get started](https://docs.docker.com/get-started/)：理解 Image、Container、Volume 与 Network。
- [Docker Docs：Compose](https://docs.docker.com/compose/)：查阅多服务本地编排和环境变量行为。
