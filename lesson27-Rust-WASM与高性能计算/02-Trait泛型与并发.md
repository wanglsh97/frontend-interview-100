---
title: Trait、泛型与并发
description: 用 Trait Bound、Zero-cost Abstraction、Send 与 Sync 组织可复用且安全的 Rust 代码
---

# Trait、泛型与并发

Trait 定义能力契约，Generic 让同一算法作用于多种类型；抽象仍需通过 Profile 验证，不应假定任何泛型实现都零成本。

## 核心知识

- Trait 类似能力接口，`impl Trait` 与 Trait Bound 限定 Type 行为；Dynamic Dispatch 与 Static Dispatch 在扩展性和运行开销上取舍不同。
- Generic、Enum 和 Pattern Matching 让失败与状态成为 Type System 的一部分，避免隐式 `null` 和字符串状态。
- `Send` 表示 Value 可在线程间转移，`Sync` 表示共享 Reference 是安全的；它们是编译器检查的标记，不等于业务无锁。
- `async` 用 Future 表达协作式并发，需要 Executor 驱动；阻塞 CPU 或 I/O 仍可能阻塞 Runtime，应使用合适的任务池和 Backpressure。

## Demo：用 Result 表达失败

```rust
fn parse_port(value: &str) -> Result<u16, std::num::ParseIntError> {
    value.parse::<u16>()
}
```

分别测试合法端口、非数字与超出范围的输入；调用侧必须处理 `Err`，而不是把输入错误延迟为 Runtime Panic。

## 参考资料

- [Rust Book：Traits](https://doc.rust-lang.org/book/ch10-02-traits.html)：理解 Trait 与 Generic Bound。
- [Rust Book：Fearless Concurrency](https://doc.rust-lang.org/book/ch16-00-concurrency.html)：学习线程、消息与共享状态。
