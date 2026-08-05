---
title: Linux、Shell 与 Nginx
description: 用进程、文件、网络、权限和反向代理建立服务运行基础
---

# Linux、Shell 与 Nginx

线上排障从观察开始：进程、端口、文件权限、资源用量和请求日志是比盲目重启更可靠的入口。

## 核心知识

- Process、Signal、Exit Code、stdin/stdout/stderr 与环境变量决定服务如何启动、停止和报告失败；不要把 Shell Profile 当作生产环境配置来源。
- 文件权限、用户、Group、路径与挂载点决定服务可读写范围；服务账号应最小化权限，Secret 不应出现在命令行或日志。
- Nginx 可提供静态文件、TLS Termination、反向代理、缓存和限流；Proxy Header、超时、请求体大小与错误页需按上游契约配置。
- 用 `ps`、`lsof`、`ss`、`curl`、日志和 Metrics 定位问题，先确认监听、DNS、TLS、网络和上游状态再修改配置。

## Demo：验证反向代理

```nginx
location /api/ {
  proxy_pass http://127.0.0.1:3000/;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

执行 `nginx -t` 后再 Reload，并用 `curl -I https://example.com/api/health` 验证状态码与 Header。注意 `proxy_pass` 末尾 `/` 会影响转发路径，修改前要用真实路由验证。

## 参考资料

- [Nginx Admin Guide](https://docs.nginx.com/nginx/admin-guide/)：查阅反向代理、TLS、日志与运行配置。
- [GNU Bash Manual](https://www.gnu.org/software/bash/manual/)：理解 Shell 的命令、变量、退出码与脚本行为。
