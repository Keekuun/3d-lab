# 3D Lab

> WebGL & Three.js 学习笔记与可运行 Demo · 计划域名 [3d.zkkysqs.top](https://3d.zkkysqs.top)

从 [keekuun.github.io](https://github.com/Keekuun/keekuun.github.io) 的 `docs/3d/` 与 Demo 应用迁移而来。

## 本地开发

```bash
pnpm install
pnpm docs:dev      # 笔记站 http://localhost:5173
pnpm webgl:dev     # WebGL Demo http://localhost:5173
pnpm threejs:dev   # Three.js Demo http://localhost:5174
```

## 目录

| 路径 | 说明 |
|------|------|
| `docs/webgl/` | WebGL 系列笔记（含 WebGL2 / WebGPU / 进阶） |
| `docs/threejs/` | Three.js 系列笔记（含进阶 / 工程 / 实践） |
| `apps/webgl-demos/` | WebGL 可运行示例 |
| `apps/threejs-demos/` | Three.js Labs / 作品集 / 进阶 Demo |

## 部署

推送到 `main` 后 GitHub Actions 构建 VitePress 并发布到 GitHub Pages（`3d.zkkysqs.top`）。

Demo 应用本地或自行部署到 Vercel 等静态托管。
