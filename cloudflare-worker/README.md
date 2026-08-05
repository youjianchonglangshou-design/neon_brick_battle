# Neon Brick Battle Online Worker（v93.4）

這個 Worker 提供：

- 系統端隨機房號與 4 位數密碼
- SQLite-backed Durable Object：一個房號對應一個房間
- WebSocket Hibernation API
- 房主／玩家 2 即時連線狀態
- 斷線重連、同席位新連線取代舊連線
- 房主關房、玩家 2 離房
- 密碼錯誤限制：每個來源 60 秒內 5 次，封鎖 30 秒
- 房間閒置 180 分鐘後由 Alarm 自動清除

## Cloudflare Dashboard 部署（建議）

1. 把整個專案上傳 GitHub。
2. Cloudflare → Workers & Pages → Create application → Import a repository。
3. 選擇 `neon_brick_battle` 儲存庫。
4. Worker 名稱必須是 `neon-brick-battle-online`。
5. Root directory 設為 `cloudflare-worker`。
6. Deploy command 保持 `npx wrangler deploy`，按 Save and Deploy。
7. 部署完成後複製網址，例如：
   `https://neon-brick-battle-online.<你的 workers.dev 子網域>.workers.dev`
8. 回到網站根目錄 `index.html`，找到：
   `<meta name="neon-online-worker" content="" />`
   把 content 改成上面的 Worker 網址，再推送 GitHub。

## 測試

打開：

`https://你的-worker網址/health`

正常會看到：

`{"ok":true,"service":"neon-brick-battle-online",...}`

## 選用安全設定

可在 Worker → Settings → Variables & Secrets 新增加密 Secret：

- 名稱：`PASSWORD_PEPPER`
- 值：任意 32 字以上隨機字串

新增後房間密碼與連線 Token 的儲存雜湊會再混入此 Secret。不要把值放進 GitHub。

## 本機開發

```bash
npm install
npm run dev
```
