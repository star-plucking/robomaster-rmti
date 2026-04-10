# RoboMaster RMTI

一个基于 `Vue 3 + Vite` 的 `RMTI` 测试页，用来测“你在 RoboMaster 世界里更像哪台车，或者哪种赛场幽灵”。

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署到 GitHub Pages

这个项目已经自带了 GitHub Actions 工作流：

- 文件：`.github/workflows/deploy-pages.yml`
- 触发条件：推送到 `main` 分支

你需要做的事：

1. 初始化 git 仓库并推到 GitHub

```bash
git init
git add .
git commit -m "Initial RMTI test"
git branch -M main
git remote add origin <你的仓库地址>
git push -u origin main
```

2. 到 GitHub 仓库页面打开 `Settings -> Pages`

3. 在 `Build and deployment` 里选择：
   `Source = GitHub Actions`

4. 之后每次推送到 `main`，GitHub 都会自动构建并部署

## 说明

- `vite.config.js` 里已经设置了 `base: "./"`，适合直接部署到 Pages
- 如果你后面改成自定义域名，也可以继续沿用这套流程
