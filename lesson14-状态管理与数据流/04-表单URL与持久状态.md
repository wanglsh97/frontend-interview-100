---
title: 表单、URL 与持久状态
description: 按编辑、分享、刷新恢复和隐私需求选择 Form、URL、Storage 与跨标签同步
---

# 表单、URL 与持久状态

Form、URL 和 Storage 都能保存值，但它们代表不同事实：编辑中的用户意图、可分享导航状态和可恢复本地数据不应相互替代。

## 载体选择

- Form State 包含 value、dirty、touched、validation、submit、server error 和 reset；提交成功后如何重置或保留草稿应由产品规则决定。
- URL Search Param 适合筛选、排序、分页、Tab 等可链接状态；不要把密码、Token、个人信息或过大 JSON 放入 URL。
- `localStorage` 适合少量可公开、可恢复的偏好，IndexedDB 适合更大离线数据；两者都受 Origin、Quota、用户清理和版本迁移影响。
- `storage` Event 或 BroadcastChannel 可通知其他 tab，但不能替代服务器同步、冲突处理或权限验证。

## Demo：将筛选状态序列化到 URL

```js
const params = new URLSearchParams(location.search);
params.set('sort', 'price');
params.set('page', '2');
history.replaceState(null, '', `?${params}`);
```

刷新和分享链接后读取相同参数。解析时仍要校验枚举值、范围和缺失值，不能信任 URL 中的任意字符串。

## 相关知识

- [状态分类与数据流](./01-状态分类与数据流.md)
- [离线与本地优先](./07-离线与本地优先.md)

## 参考资料

- [MDN · URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)：查询 URL 参数解析和序列化。
- [MDN · Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)：理解 Storage 生命周期、同步性和安全边界。
