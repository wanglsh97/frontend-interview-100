---
domain: 性能与安全
title: Web 安全与身份
stage: advanced
status: complete
description: 从信任边界出发建立浏览器攻击面、身份、供应链和隐私的分层防线
---

# Lesson 16 · Web 安全与身份

本课从信任边界出发，覆盖 XSS、CSRF、CSP、会话、OAuth、Passkey、依赖安全和隐私治理。安全不是单个 Header 或库的配置，而是浏览器、服务端、身份提供方与研发流程共同维持的约束。

## 知识大纲

- XSS、CSRF、点击劫持、开放重定向和注入
- HTTPS、CSP、安全首部、Cookie 和跨源边界
- Session、Token、JWT、OAuth 2.0、OIDC
- WebAuthn、Passkey、多因素认证和账号恢复
- 依赖供应链、秘密、上传、SSRF 和服务端边界
- 数据最小化、权限、隐私和安全响应

## 文档地图

1. [Web 威胁与信任边界](./01-Web威胁与信任边界.md)：建立浏览器与服务端共同的攻击面地图。
2. [XSS、CSRF 与注入防御](./02-XSS-CSRF与注入防御.md)：覆盖高频漏洞和正确防线。
3. [CSP 与安全首部](./03-CSP与安全首部.md)：用浏览器策略限制资源和页面能力。
4. [Cookie、Session 与 Token](./04-Cookie-Session与Token.md)：设计会话生命周期和安全存储。
5. [OAuth 2.0 与 OIDC](./05-OAuth与OIDC.md)：理解授权、登录和公开客户端安全。
6. [WebAuthn 与 Passkey](./06-WebAuthn与Passkey.md)：建立抗钓鱼公钥认证流程。
7. [供应链与依赖安全](./07-供应链与依赖安全.md)：治理依赖、构建、签名和秘密。
8. [隐私与安全运营](./08-隐私与安全运营.md)：覆盖数据最小化、审计、漏洞和事件响应。

## 适合层级

- 前端开发者：这是基础，必掌握。能够识别 XSS、CSRF、敏感数据暴露和不安全的客户端信任。
- 全栈与平台工程师：需要设计 Session、OAuth/OIDC、权限、审计和安全响应的跨系统边界。

## 课程边界

- 本课不替代专业渗透测试、合规咨询或安全应急流程，重点是产品研发和架构中的常见职责。
- TLS、HTTP 和浏览器同源策略的基础机制分别在 [Lesson 01](../lesson01-网络/index.md) 与 [Lesson 06](../lesson06-浏览器与WebAPI/index.md) 展开。
- 服务端输入校验、数据库权限和网络隔离在后端、数据库与 DevOps 课程展开。

## 延伸方向

- [Lesson 19 · API 设计与后端基础](../lesson19-API设计与后端基础/index.md)：将身份和授权落到 API 的资源、Scope 与错误模型。
- [Lesson 24 · DevOps 云与可观测性](../lesson24-DevOps云与可观测性/index.md)：将供应链控制、审计日志和事件响应接入交付体系。
