# My English Notebook v2.2

私人英文筆記網站：GitHub Pages + Supabase Auth/Postgres。

## 功能
- 自訂英文帳號／原有密碼登入（透過 Supabase Edge Function）。
- 私人 Email/密碼帳號、Email 密碼重設。
- 個人筆記、分類管理、統計、JSON/CSV 匯入匯出、Release Note。
- 手機版響應式介面。
- Supabase RLS 限制每位使用者只能存取自己的資料。

## 自訂英文帳號登入設定（必須完成）
1. 在 Supabase SQL Editor 執行 `supabase/username_login.sql`。
2. 在 SQL 中將最後一段的 `YOUR_USERNAME` 與 `YOUR_REGISTERED_EMAIL` 替換成你想使用的英文帳號及原本 Supabase Auth 的 Email，再執行該 INSERT。帳號格式：3–32 位，以英文字母開頭，可包含英文字母、數字、點、底線及連字號。
3. 部署 Edge Function：在專案根目錄執行 `supabase functions deploy login-with-username --no-verify-jwt`。
4. Edge Function 需要 Supabase 專案預設的 `SUPABASE_URL`、`SUPABASE_SERVICE_ROLE_KEY`、`SUPABASE_ANON_KEY` 環境變數。若環境未提供 anon key，請在 Edge Function Secrets 設定 `SUPABASE_ANON_KEY` 為專案的 publishable/anon key。絕不可將 service_role key 放進 GitHub 或前端。
5. 登入頁輸入英文帳號與原本密碼。忘記密碼時仍透過註冊 Email 寄送重設連結。

## 安全設計
- 帳號與 Email 對照表位於未公開的 `private` schema，瀏覽器無法查詢。
- Edge Function 使用 service role 讀取對照表；service role 只存在 Supabase 伺服器端。
- 實際密碼驗證由 Supabase Auth token endpoint 執行，網站不儲存密碼。
- 未知帳號與錯誤密碼回傳相同訊息，避免帳號枚舉。
- Edge Function 不記錄或回傳密碼、Email 對照資訊或 service role key。
- 原有 Auth 使用者、筆記與 RLS 權限不變。

## 其他資料庫
筆記與分類資料表設定請參考 `supabase/schema.sql`。不要在公開 repository 放任何 secret。

## Source structure

The GitHub Pages frontend uses native JavaScript ES Modules and plain CSS imports. No Node.js, npm, or build step is required.

- `index.html`: page structure and script/style entry points.
- `config.js`: public Supabase URL and publishable key only.
- `js/app.js`: application startup, shared state, data access, and event coordination.
- `js/language.js`: English / Traditional Chinese interface translation.
- `js/utils.js`: shared escaping, Markdown rendering, and async timeout helper.
- `js/markdown.js`: note editor mode and Markdown toolbar actions.
- `js/appearance.js`: theme palettes, text colors, and font-size preferences.
- `js/data-transfer.js`: JSON/CSV backup, parsing, import, and export.
- `css/base.css`: global styles and shared primitives.
- `css/editor.css`: note editor and reading styles.
- `css/layout.css`: application layout and responsive refinements.
- `styles.css`: CSS import entry point; keep the import order intact.

The frontend modules are loaded directly by the browser. Keep module imports relative and do not add secrets to `config.js`.
