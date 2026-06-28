# 部署说明

## GitHub Pages（推荐）

仓库中的 `.github/workflows/pages.yml` 会在 `main` 分支更新时发布整个静态站点。

首次发布：

1. 在 GitHub 创建一个公开仓库。
2. 将本地仓库推送到 `main`。
3. 打开 `Settings → Pages`，选择 `GitHub Actions`。
4. 等待 `Deploy static site to Pages` 工作流完成。

站点默认地址：

```text
https://<GitHub 用户名>.github.io/<仓库名>/
```

工作流通过 HTTPS 发布，不需要额外证书配置。

## 自定义域名与 DNS

如果使用 `game.example.com`：

1. 在 DNS 服务商新增 CNAME：`game` → `<GitHub 用户名>.github.io`。
2. 在 GitHub Pages 的 `Custom domain` 填入 `game.example.com`。
3. DNS 生效后勾选 `Enforce HTTPS`。

使用根域名时，按 GitHub Pages 当前文档配置 A / AAAA 或 ALIAS / ANAME 记录；不要把 API Key、Token 或账号信息提交进仓库。

## 发布前检查

```bash
npm run check
npm start
```

人工走查：标题页 → 降心猿 → 当前地图节点 → 出一张牌 → 结束回合，并确认控制台没有资源 404。

