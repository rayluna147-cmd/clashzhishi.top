# CLASHZHISHI.TOP — IndexNow 提交工具说明

脚本路径：`scripts/indexnow/submit.mjs`

## 使用流程

1. 生成一个 32 位十六进制随机字符串作为你的 IndexNow Key（切勿写入 Git 前端源码或公开文档）。
2. 在 `public/` 下创建 `<YOUR_KEY>.txt`，文件内容仅包含该 Key 本身，并随站点部署上线，确保 `https://clashzhishi.top/<YOUR_KEY>.txt` 返回 `200 OK`。
3. 本地或 CI 执行构建并先进行干跑校验：
   ```bash
   npm run build
   node scripts/indexnow/submit.mjs --dry-run
   ```
4. 确认 URL 列表无误后，通过环境变量正式提交：
   ```bash
   INDEXNOW_KEY=<YOUR_KEY> npm run indexnow
   ```
