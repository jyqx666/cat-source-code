# 猫の源代码

把猫的离奇行为当作 bug 来读源码 —— 伪代码、研究文献、和不正经的注释一起放。

🌐 在线访问：（部署完后回填）

## 它是什么

一个卡片墙网站，每张卡片是关于猫的一则知识，分三类：

- 🟢 **底层代码** —— 用伪代码 / 流程图解释猫的某个行为
- 🟣 **幽默表现** —— 段子、观察、奇怪习性
- 🔵 **相关研究** —— 真实科研论文、可查证的引用

## 想贡献一张卡片？

**最简单的方式**：访问网站 `/admin/`，用 GitHub 账号登录，在网页编辑器里写。提交后会自动开一个 PR 给我审核，合并就上线。

**进阶方式**（会用 Git）：fork 这个仓库，在 `src/content/cards/` 下加一个 `.md` 文件，发 PR。

### 卡片格式

```markdown
---
title: "标题"
category: code   # code | humor | research
tags: [行为, 凌晨]
summary: "一句话简介"
author: 你的名字
date: 2026-05-10
sources:
  - label: "论文/网页标题"
    url: "https://..."
---

正文 markdown...
```

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

技术栈：Astro · Decap CMS · Cloudflare Pages
