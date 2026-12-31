# My English Notebook

私人英文筆記網站，使用 GitHub Pages 與 Supabase 建置。網站採用原生 JavaScript ES Modules 與 CSS，無須 Node.js、npm 或前端打包程序。

- **網站**：https://min959.github.io/JustTry/
- **原始碼**：https://github.com/Min959/JustTry
- **主要分支**：`main`

## 功能

- **私人登入**：使用自訂英文帳號與原有密碼登入；支援透過註冊 Email 寄送密碼重設連結。
- **Notes**：新增、編輯、刪除與搜尋筆記，支援 Markdown 編輯及預覽。
- **Reading**：以閱讀模式瀏覽筆記，支援搜尋、分類篩選與文字大小調整。
- **Categories**：管理主分類與子分類。
- **Statistics**：查看主分類統計。
- **資料備份**：匯出 JSON 完整備份或 CSV；可匯入 JSON/CSV 筆記。
- **介面設定**：英文／繁體中文切換、深色系配色、文字顏色與字體大小調整。
- **Release Note**：查看版本更新紀錄。
- **響應式版面**：支援桌面與手機瀏覽。

## 技術架構

| 項目 | 使用技術 |
| --- | --- |
| 前端 | HTML、原生 JavaScript ES Modules、CSS |
| Markdown | marked、DOMPurify |
| 託管 | GitHub Pages |
| 登入與資料庫 | Supabase Auth、Postgres |
| 權限控管 | Supabase Row Level Security（RLS） |

## 專案結構

```text
.
├── index.html                  # 網頁結構與前端載入入口
├── config.js                   # Supabase URL 與公開 publishable/anon key
├── app.js                      # 舊版單檔程式（保留於根目錄）
├── styles.css                  # CSS 載入入口
├── css/
│   ├── base.css                # 全域樣式與共用元件
│   ├── editor.css              # 筆記編輯器與閱讀樣式
│   └── layout.css              # 頁面配置與響應式樣式
├── js/
│   ├── app.js                  # 應用程式入口、狀態、資料存取與事件協調
│   ├── language.js             # 英文／繁體中文介面文字
│   ├── utils.js                # 共用工具、HTML escaping、Markdown 與逾時處理
│   ├── markdown.js              # Markdown 編輯模式與工具列
│   ├── appearance.js           # 配色、文字顏色與字體大小
│   └── data-transfer.js        # JSON／CSV 匯入、匯出與解析
├── supabase/
│   ├── schema.sql              # 筆記與分類資料表及 RLS
│   ├── username_login.sql      # 自訂帳號登入對應設定
│   ├── review_tracking.sql     # 複習紀錄資料表設定
│   └── functions/
│       └── login-with-username/
│           └── index.ts        # 自訂英文帳號登入 Edge Function
├── data/                       # 專案資料檔
└── update_daily.py             # 每日資料更新輔助腳本
```

> 網站目前由 `index.html` 載入 `js/app.js`。根目錄的 `app.js` 是保留的舊版單檔程式，不是目前的模組入口。請勿任意刪除或改變 `styles.css` 中 CSS 的載入順序。

## 部署與執行

### GitHub Pages

1. 將變更提交至 `main` 分支。
2. 在 GitHub 專案的 **Settings → Pages** 確認已啟用 GitHub Pages，來源設定為 `main` 分支及根目錄。
3. 等待 GitHub Pages 完成部署，再開啟網站網址。

前端使用原生 ES Modules，沒有 npm install 或 build 步驟。

### Supabase 設定

網站前端需要 Supabase 專案 URL 與公開的 publishable/anon key，設定於根目錄的 `config.js`。這個檔案只能放公開前端金鑰，**不可放入 service_role key 或其他伺服器密鑰**。

資料庫 SQL 檔案位於 `supabase/`：

- `schema.sql`：筆記與分類資料表，以及使用者資料隔離 RLS。
- `username_login.sql`：自訂英文帳號與 Supabase Auth Email 的對應設定。
- `review_tracking.sql`：複習紀錄資料表設定。

既有網站已部署並使用中的資料庫，不需要為一般前端更新重複執行 SQL。只有在新環境建置或明確需要資料庫變更時，才依需求檢視並執行對應 SQL。

### 自訂英文帳號登入

若要在新的 Supabase 專案設定自訂帳號登入：

1. 在 Supabase SQL Editor 檢視並執行 `supabase/username_login.sql`。
2. 依 SQL 範本說明設定英文帳號與既有 Supabase Auth 使用者的 Email 對應。請勿將真實 Email 或個人帳號資料提交到公開程式碼。
3. 部署 Edge Function：

   ```bash
   supabase functions deploy login-with-username --no-verify-jwt
   ```

4. 確認 Edge Function 伺服器端可取得 `SUPABASE_URL`、`SUPABASE_SERVICE_ROLE_KEY` 與 `SUPABASE_ANON_KEY`。若環境未提供 anon key，才在 Supabase Function Secrets 設定 `SUPABASE_ANON_KEY`。
5. 登入時使用英文帳號及原本 Supabase Auth 密碼；密碼重設仍透過註冊 Email 完成。

**安全注意事項：** `SUPABASE_SERVICE_ROLE_KEY` 只能存放在 Supabase 伺服器端 Secrets，絕不可放入 `config.js`、前端程式碼或 GitHub repository。

## 安全與資料保護

- 筆記、分類及複習紀錄使用 RLS，限制已登入使用者存取自己的資料。
- 自訂帳號與 Email 的對照資訊應存放於受保護的資料庫 schema，由 Edge Function 在伺服器端處理。
- 前端不應儲存或記錄使用者密碼及伺服器密鑰。
- 修改資料庫結構或 RLS policy 前，請先備份資料並確認現有登入及資料存取流程。

## 開發注意事項

- 保持 JavaScript 模組的相對路徑正確。
- 新增前端功能時，優先放入對應的 `js/` 或 `css/` 模組，不要把所有程式重新集中到單一檔案。
- `styles.css` 的 @import 順序會影響樣式優先順序，調整前請先確認相依性。
- 不要在未確認影響前修改 Supabase schema、RLS、Edge Function 或既有使用者資料。
