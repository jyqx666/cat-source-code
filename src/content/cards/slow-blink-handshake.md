---
title: "缓慢眨眼 = TCP 三次握手"
category: code
tags: [社交, 眨眼, 信任]
summary: "猫朝你慢慢眨眼是一种已被实验验证的友好信号。把它当成一次握手协议来理解。"
author: jyqx666
date: 2026-05-07
sources:
  - label: "Humphrey et al. (2020). The role of cat eye narrowing movements in cat–human communication. Scientific Reports"
    url: "https://www.nature.com/articles/s41598-020-73426-0"
---

## 协议流程

```
Human  ----  SLOW_BLINK  ---->  Cat       # SYN: 我没有敌意
Human  <---  SLOW_BLINK  ----   Cat       # SYN-ACK: 收到，我也没有
Human  ----  APPROACH    ---->  Cat       # ACK: 那我可以靠近了吗
```

任何一步失败都会回到 IDLE 状态。

## 实验依据

Humphrey 等人（2020，《Scientific Reports》）做了两组对照实验：

1. **实验一**：让猫主在猫面前缓慢眨眼。结果：猫**回应缓慢眨眼**的概率显著高于无表情对照组。
2. **实验二**：换成**陌生人**做缓慢眨眼。结果：陌生人之后伸手，猫**主动靠近**的概率也显著高于陌生人面无表情时。

## 实操

- 距离猫 1 米左右，**不要直视它的瞳孔**（直视=敌意）
- 软化目光，半眯眼，停留约 1 秒
- 如果它回眨或者眯起眼，可以再靠近半步
- 它转头舔毛——很正常，不是拒绝，是"收到，我先忙别的"

> 用这套协议跟陌生猫打招呼，比直接伸手成功率高得多。
