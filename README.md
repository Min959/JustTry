# 微光日記｜心情語錄 GitHub Pages

一個不需要後端、可免費部署在 GitHub Pages 的繁體中文正能量語錄網站。
AI 練習檔案, 不做任何負責
## 功能
- 每日一句：每日自動輪替，GitHub Actions 每天更新 `data/daily.json`。
- 搜尋：即時搜尋語錄文字、作者與分類。
- 收藏：使用瀏覽器 `localStorage`，收藏只保存在訪客自己的裝置。
- 分享／複製：支援手機原生分享（Web Share API），不支援時改用複製文字。
- 自訂語錄：可新增個人語錄，僅存在自己的瀏覽器，不會上傳到網站。
- RWD：支援手機、平板與桌面版。

## 資料夾結構

```text
mood-quotes-github-pages/
├── .github/
│   └── workflows/
│       └── daily-update.yml
├── data/
│   ├── daily.json
│   └── quotes.json
├── app.js
├── index.html
├── styles.css
├── update_daily.py
└── README.md
```

## 部署到 GitHub Pages

1. 在 GitHub 建立一個新的 Repository，例如 `mood-quotes`。
2. 將本資料夾內所有檔案上傳到 Repository 根目錄（不要只上傳 zip）。
3. 開啟 Repository 的 **Settings → Pages**。
4. 在 **Build and deployment** 中，Source 選 **Deploy from a branch**。
5. Branch 選 `main`，資料夾選 `/(root)`，按 Save。
6. 等待 GitHub Pages 部署完成。網址通常是 `https://你的帳號.github.io/mood-quotes/`。

若要使用 `https://你的帳號.github.io/` 作為網址，Repository 名稱必須是 `你的帳號.github.io`。

## 啟用每日自動更新

1. 到 Repository 的 **Settings → Actions → General**。
2. 確認允許 Actions 建立及核准 Pull Request；此專案只需 `contents: write` 權限。
3. 到 **Actions** 頁籤，確認工作流程已啟用。
4. 工作流程每天台灣時間約 00:15 執行，也可進入 **Actions → Update daily quote → Run workflow** 手動執行。
5. GitHub Actions 會更新 `data/daily.json` 並提交回 Repository。GitHub Pages 隨後會更新網站。

GitHub 排程偶爾可能延遲，不保證精確在 00:15 發佈。即使排程延遲，前端也會依日期從語錄庫選擇當日語錄，仍可正常顯示。

## 如何增加語錄

編輯 `data/quotes.json`，新增一筆物件：

```json
{
  "id": "q041",
  "text": "把想做的事化成今天的一小步。",
  "category": "正能量",
  "source": "原創",
  "author": "心情語錄編輯室"
}
```

`id` 必須唯一。建議使用自己創作、已取得授權，或確認屬於公有領域的內容。不要直接收錄未取得授權的現代書籍、歌詞或網路貼文。若使用他人作品，請正確標示作者與來源。

## 混合來源的運作方式

- 網站內建語錄：目前提供原創語錄作為起始內容。
- 經典／公開授權語錄：可自行補入 `quotes.json`，並將 `source` 標為「公有領域」或具體來源。
- 個人語錄：訪客透過頁面表單新增，儲存在自己的瀏覽器 `localStorage`。
- 若要讓所有訪客共同投稿，需要額外的後端或資料服務；純 GitHub Pages 靜態網站無法安全地直接接收並寫入 Repository。

## 本機預覽

因為網站使用 `fetch()` 讀取 JSON，請透過本機 HTTP server 預覽，不要直接雙擊 `index.html`。

```bash
python -m http.server 8000
```

然後開啟 `http://localhost:8000`。

## 技術
純 HTML、CSS、JavaScript、JSON；每日更新使用 GitHub Actions + Python。網站本身不需要伺服器、資料庫、API 金鑰或付費服務。
