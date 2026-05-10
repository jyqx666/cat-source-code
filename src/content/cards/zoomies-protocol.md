---
title: "while(true): 凌晨三点的暴走协议"
category: code
tags: [行为, 凌晨, FRAP]
summary: "猫科动物子时突然百米冲刺的伪代码实现。学名 FRAP（Frenetic Random Activity Period）。"
author: jyqx666
date: 2026-05-10
sources:
  - label: "International Cat Care - Understanding cat behaviour"
    url: "https://icatcare.org/advice/understanding-your-cat/"
---

## 触发条件

每天大约凌晨 2:30–4:00，猫主进程会从待机态突然进入暴走态，俗称 **the zoomies**。

```python
def cat_main_loop():
    while alive:
        if hunger > 0.7:
            yowl(target=human, volume="MAX")
        elif energy > 0.95 and hour in NIGHT_HOURS:
            # FRAP: 释放白天积压的捕猎能量
            sprint(path=random_choice([
                "客厅 → 卧室 → 客厅",
                "床上 → 衣柜顶 → 床上",
                "厕所 → 厨房 → 沙发后",
            ]))
            energy -= 0.5
        else:
            sleep(duration=hours(2))
```

## 为什么是凌晨

猫是**晨昏性动物**（crepuscular），野外的捕猎窗口在黎明和黄昏。被人类驯养后，捕猎行为没了出口，能量就以"室内冲刺"的形式释放。年轻猫和单猫家庭尤其明显。

> 减少凌晨暴走的常见做法：睡前 15 分钟用逗猫棒陪玩到它喘气，再喂一小餐。模拟"狩猎 → 进食 → 梳毛 → 睡觉"的完整循环。
