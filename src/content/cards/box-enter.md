---
title: "if box.exists(): cat.enter()"
category: humor
tags: [纸箱, 减压, 行为]
summary: "为什么猫看到任何方形容器都要钻进去？这不是 bug，是一段有研究支撑的 feature。"
author: jyqx666
date: 2026-05-09
sources:
  - label: "Vinke et al. (2014). Will a hiding box provide stress reduction for shelter cats? Applied Animal Behaviour Science"
    url: "https://doi.org/10.1016/j.applawim.2014.09.002"
---

## 现象

```js
function onSeeContainer(obj) {
  if (obj.canFit(this)) {
    return this.enter(obj);  // 纸箱、洗衣篮、行李箱、画在地上的方框
  }
}
```

包括**地上贴的胶带方框**也算（社交网络称之为 "cat squares"）。

## 不是玩笑——这背后有研究

乌得勒支大学的 Vinke 等人（2014）在荷兰一家收容所做过对照实验：把刚入舍的猫分成两组，一组的笼子里放纸箱，另一组没有。

结果：**有纸箱组**的猫，应激评分（Kessler & Turner Cat-Stress-Score）在最初几天显著低于对照组，恢复到基线状态的速度也更快。

## 解读

- 猫遇到压力源的本能不是对抗，而是**藏起来**
- 三面有遮挡的小空间能让它快速完成"环境扫描 → 退守 → 观察"的循环
- 纸箱是开放空间里成本最低的"安全屋"——这就是它在新环境里第一件事是钻箱子的原因

所以你新买的猫爬架被冷落而快递箱被宠幸，不是猫不识货，是**纸箱确实更治愈**。
