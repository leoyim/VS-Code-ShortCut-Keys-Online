# VS Code 键盘快捷键在线速查

[![Deploy](https://github.com/leoyim/VS-Code-ShortCut-Keys-Online/actions/workflows/deploy.yml/badge.svg)](https://github.com/leoyim/VS-Code-ShortCut-Keys-Online/actions/workflows/deploy.yml) [![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/)

**[English](./README.md)**

Visual Studio Code 键盘快捷键（Windows）在线速查表，支持 7 种语言。

🌐 **在线访问**: [https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/](https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/)

## 功能特点

- 三栏布局，还原 VS Code 官方快捷键速查表
- 支持 7 种语言：English、中文、日本語、한국어、Русский、Français、Deutsch
- 首次访问自动识别浏览器语言
- 响应式设计，适配手机、平板和桌面端
- 轻量纯前端，无需后端

## 技术栈

- Vue 3 + TypeScript
- Vite
- Tailwind CSS 3
- Lucide Icons
- Motion V（动画）

## 快速开始

**前提条件**: Node.js >= 18

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

## 部署到 GitHub Pages

项目已内置 GitHub Actions 工作流（`.github/workflows/deploy.yml`），支持自动部署。

1. 将仓库推送到 GitHub
2. 进入 **Settings → Pages → Source**，选择 **GitHub Actions**
3. 推送到 `main` 分支即可触发部署

## 项目结构

```
src/
├── App.vue            # 主应用组件
├── SectionBlock.vue   # 快捷键分区组件
├── data.ts            # 快捷键数据（全语言）
├── main.ts            # 应用入口
├── index.css          # Tailwind 导入
└── vite-env.d.ts      # Vue 模块类型声明
```

## 使用方法
![](images\vs-code-shortcut-keys-cn.jpeg)

## 许可证

Apache-2.0
