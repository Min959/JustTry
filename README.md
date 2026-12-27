# My English Notebook｜私人英文學習筆記 v2

以 GitHub Pages 託管前端，Supabase Auth 與 Postgres 儲存私人筆記。

## v2 功能
- Email／密碼登入、忘記密碼與重設密碼。
- 登出時清除登入表單中的 Email、密碼及瀏覽器頁面狀態。
- 單一個人筆記系統，不再分開管理單字、文法、例句。
- 四大分類：生活與日常應用、工作與職場英文、旅遊與情境英文、學習整理與心得。
- 每篇筆記可自訂小分類、標題、內容與標籤。
- 支援關鍵字搜尋、分類篩選、新增、編輯及刪除。
- 筆記統計：總筆記數、小分類數、今日更新、四大分類分布、最近更新。
- Release Note 版本紀錄。
- Supabase Row Level Security：登入使用者只能讀寫自己的筆記。

## 首次設定與資料庫更新
1. 開啟 Supabase 專案的 SQL Editor。
2. 將 `supabase/schema.sql` 全文貼上並執行。此腳本會建立或更新 `public.personal_notes`，並設定 RLS 與權限。
3. 若舊版已有 `personal_notes` 資料表，腳本會保留原有筆記並新增分類欄位；舊資料預設歸入「生活與日常應用」。
4. Supabase → Authentication → URL Configuration，Site URL 與 Redirect URLs 設為 `https://min959.github.io/JustTry/`。
5. `config.js` 僅放 Supabase Project URL 與 anon/publishable key。絕不可放 service_role key 或資料庫密碼。
6. 等 GitHub Pages 部署完成後，重新整理網站並登入。

## 四大分類建議
- 生活與日常應用：日常對話、購物餐飲、社交寒暄。
- 工作與職場英文：Email、會議表達、簡報、職場溝通。
- 旅遊與情境英文：機場、飯店、交通、景點與突發狀況。
- 學習整理與心得：文法觀察、常見錯誤、學習心得、待複習內容。

小分類由使用者在新增或編輯筆記時自由輸入，日後可依使用情況持續擴充。

## 安全
網站不提供公開註冊。前端只使用 Supabase publishable/anon key；資料存取安全由資料表 RLS policy 控制。不要分享密碼或任何 Secret Key。
