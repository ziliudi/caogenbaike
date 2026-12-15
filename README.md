# 草根百科

记录在互联网中仗义执言、帮助他人、揭露问题、推动事情向前的人。

## 技术栈

- Astro
- Markdown 内容
- 原生 CSS
- Cloudflare Pages 静态部署

## 本地运行

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
npm run preview
```

## 添加人物

在 `src/content/heroes/` 新建 Markdown 文件：

```md
---
name: 人物姓名
nickname: 网络昵称
category: 网络互助
description: 一句话介绍人物及其公开行动。
activeYears: "2018—至今"
location: 中国
featured: false
draft: false
---

## 人物简介

介绍人物公开资料。

## 主要事迹

按时间顺序记录可核验的事迹。

## 资料来源

- [来源标题](https://example.com/)
```

## 添加事件

在 `src/content/events/` 新建 Markdown 文件，字段示例：

```yaml
---
title: 事件标题
date: "2024"
category: 网络互助
summary: 事件简述。
draft: false
---
```

## 发布前提醒

- 将演示档案 `src/content/heroes/demo-hero.md` 替换或删除。
- 所有公开人物资料应有可靠来源。
- 区分事实、当事人陈述与未证实信息。
- 不发布私人敏感信息，不鼓励网暴或人肉搜索。

## Cloudflare Pages

连接 GitHub 仓库后设置：

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
