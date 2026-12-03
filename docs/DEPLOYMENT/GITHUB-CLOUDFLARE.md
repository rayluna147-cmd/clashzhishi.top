# CLASHZHISHI.TOP — GitHub + Cloudflare Pages 部署指南

> 声明：本指南仅提供标准部署配置与操作说明；未经站长明确授权，不擅自修改 DNS 或执行正式生产上线。

## 一、Cloudflare Pages 构建配置

| 配置项 | 推荐值 |
| :--- | :--- |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node.js 版本环境变量 | `NODE_VERSION = 22`（或 `20`+） |

## 二、GitHub 自动部署流程

1. 在 GitHub 创建私有或公开仓库（例如 `clashzhishi-top`），推送当前项目代码至 `main` 分支。
2. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 选择该 GitHub 仓库，按上表填写构建命令 `npm run build` 与输出目录 `dist`，并在 Environment Variables 中添加 `NODE_VERSION = 22`。
4. 每次向 `main` 分支推送代码时，Cloudflare Pages 自动触发构建与全球边缘部署；Pull Request 自动生成预览链接（Preview Deployments）。

## 三、自定义域名绑定（clashzhishi.top）

1. 首次构建成功后，进入 Pages 项目的 **Custom domains** → **Set up a custom domain**。
2. 输入 `clashzhishi.top`，按 Cloudflare 向导完成 DNS CNAME/Apex 绑定与自动 SSL/TLS 证书签发。
3. 建议在 Cloudflare 规则中将 `www.clashzhishi.top` 通过 301 重定向至主规范域名 `https://clashzhishi.top`（与站内 Canonical 保持一致）。
4. 项目已内置 `public/_headers`（安全响应头与静态资源长缓存）与 `public/_redirects`（基础 301 规范化重定向），Cloudflare Pages 会自动识别生效。

## 四、环境变量与安全规范

- 严禁将 `INDEXNOW_KEY` 或任何第三方 API 密钥写入前端代码或 `astro.config.mjs`。
- 所有构建期或脚本期敏感变量仅配置于本地 `.env`（已加入 `.gitignore`）或 CI/CD Secrets。

## 五、常见部署故障排查

1. **构建报 Node 版本过低**：确认 Cloudflare Pages 环境变量已设置 `NODE_VERSION = 22`。
2. **自定义域名无法访问或证书 Pending**：检查域名 NS 是否正确托管于 Cloudflare，避免同时存在冲突的旧 A 记录。
3. **修改内容后旧缓存未刷新**：Cloudflare Pages 每次部署会自动刷新 HTML 边缘缓存；静态图片在 `_headers` 中配置了 `immutable`，更新图片建议变更文件名。
