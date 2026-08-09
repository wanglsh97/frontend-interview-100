---
title: Python 语言基础
description: 用集合、函数、类型、异常和资源管理编写可维护的 Python 代码
---

# Python 语言基础

Python 以动态类型和简洁语法提高表达效率，但可维护代码仍要明确数据形状、失败路径和资源生命周期。

## 核心知识

- `list`、`dict`、`set`、`tuple` 分别适合有序序列、Key/Value、去重集合和不可变记录；选择要匹配访问与变更语义。
- Function、Class、Module 与 Package 组织职责；避免可变默认参数、隐藏全局状态和循环 Import。
- Type Hint 配合 Type Checker 提前发现接口不匹配，但不会在 Runtime 自动校验外部 JSON、环境变量或用户输入。
- 用具体 Exception、`try/except/finally`、Context Manager 处理失败与资源释放；不要用裸 `except` 吞掉错误。

## Demo：显式输入与失败

```python
def parse_port(value: str) -> int:
    port = int(value)
    if not 0 < port < 65536:
        raise ValueError('port out of range')
    return port
```

用 `pytest` 测试正常值、非数字和边界值；调用侧捕获 `ValueError` 并提供可操作的错误信息。

## 参考资料

- [Python Tutorial](https://docs.python.org/3/tutorial/)：学习核心语法与标准库用法。
- [Python Typing](https://docs.python.org/3/library/typing.html)：查阅 Type Hint 语义和限制。
