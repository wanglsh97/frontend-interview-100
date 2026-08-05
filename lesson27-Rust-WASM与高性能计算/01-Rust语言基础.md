---
title: Rust 语言基础
description: 用 Ownership、Borrowing、Type 与 Result 建立 Rust 的内存安全心智模型
---

# Rust 语言基础

Rust 通过 Ownership 和 Borrowing 在编译期约束资源访问，目标是减少内存安全错误；它不消除逻辑错误、I/O 失败或不安全 FFI 风险。

## 核心知识

- 每个 Value 有 Owner，离开 Scope 时执行 Drop；Move 转移所有权，Copy 类型可按值复制。
- Reference 分为不可变 Borrow 和可变 Borrow；同一时刻遵守“多个只读或一个可写”，防止 Data Race 和悬垂引用。
- `Option<T>` 表示值可能不存在，`Result<T, E>` 表示可恢复失败；用 `?` 传播或转换 Error，不用 `unwrap()` 掩盖生产失败。
- Lifetime 描述 Reference 的有效关系，通常由编译器推断；它不是 Runtime 垃圾回收机制。

## Demo：安全 Borrow

```rust
fn first_word(text: &str) -> &str {
    text.split_whitespace().next().unwrap_or("")
}
```

运行 `cargo test` 验证空字符串和多个词；返回值借用输入，调用者不能在使用结果前让输入失效。

## 参考资料

- [The Rust Programming Language](https://doc.rust-lang.org/book/)：系统学习 Ownership、Borrowing 与 Error Handling。
- [Rust Standard Library](https://doc.rust-lang.org/std/)：查阅常用 Type 与 Trait 的行为。
