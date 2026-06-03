# VS Code Keyboard Shortcuts Online

[![Deploy](https://github.com/leoyim/VS-Code-ShortCut-Keys-Online/actions/workflows/deploy.yml/badge.svg)](https://github.com/leoyim/VS-Code-ShortCut-Keys-Online/actions/workflows/deploy.yml) [![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/)

**[中文文档](./README.zh-CN.md)**

An online reference for Visual Studio Code keyboard shortcuts (Windows), supporting 7 languages.

🌐 **Live Demo**: [https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/](https://leoyim.github.io/VS-Code-ShortCut-Keys-Online/)

## Features

- Three-column layout matching the official VS Code shortcuts cheat sheet
- 7 languages: English, 中文, 日本語, 한국어, Русский, Français, Deutsch
- Auto-detects browser language on first visit
- Responsive design — works on mobile, tablet, and desktop
- Lightweight, no backend required

## Tech Stack

- Vue 3 + TypeScript
- Vite
- Tailwind CSS 3
- Lucide Icons
- Motion V (animations)

## Getting Started

**Prerequisites**: Node.js >= 18

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to GitHub Pages

This project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) for automatic deployment.

1. Push the repo to GitHub
2. Go to **Settings → Pages → Source**, select **GitHub Actions**
3. Push to the `main` branch to trigger deployment

## Project Structure

```
src/
├── App.vue            # Main app component
├── SectionBlock.vue   # Shortcut section component
├── data.ts            # Shortcut data (all languages)
├── main.ts            # App entry
├── index.css          # Tailwind imports
└── vite-env.d.ts      # Vue module type declarations
```

## Shortcut Reference
![](images/vs-code-shortcut-keys-en.jpeg)

## License

Apache-2.0
