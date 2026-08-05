---
title: Vue 生态
description: 使用 Vue Reactivity、Composition API、Template 与 Single-File Component 组织可维护应用
---

# Vue 生态

Vue 以细粒度 Reactivity 追踪依赖，Template 声明 UI，Composition API 组织可复用逻辑；响应式方便但不能替代清晰的数据边界。

## 核心边界

- `ref` 包装基础值，`reactive` 包装 Object；Destructuring `reactive` Property 会失去响应式连接，需用 `toRef`/`toRefs` 或保持访问路径。
- `computed` 表达可缓存的派生状态，`watch`/`watchEffect` 用于响应外部副作用；不要把应当 `computed` 的数据用 watcher 复制到另一份 State。
- SFC 把 Template、Script、Style 组合在组件文件中；Scoped Style 不是 Shadow DOM，仍需理解选择器与全局样式边界。
- Lifecycle Hook、Composables 与 Router/Store 生态应保持资源 Cleanup、错误处理和 Type Contract。

## Demo：派生状态使用 computed

```vue
<script setup>
import { computed, ref } from 'vue';
const query = ref('');
const products = ref([{ name: 'Keyboard' }, { name: 'Mouse' }]);
const visible = computed(() => products.value.filter((p) => p.name.includes(query.value)));
</script>
```

改变 `query` 后 `visible` 自动重算；不要额外 `watch(query)` 再手动写入一份过滤结果。

## 相关知识

- [框架共同模型](./01-框架共同模型.md)
- [路由、表单与数据加载](./05-路由表单与数据加载.md)

## 参考资料

- [Vue · Reactivity Fundamentals](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)：理解 `ref`、`reactive` 与解包。
- [Vue · Computed Properties](https://vuejs.org/guide/essentials/computed.html)：区分 Computed 与 Method/Watcher。
