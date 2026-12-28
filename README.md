# My English Notebook v2.1

私人英文筆記網站：GitHub Pages + Supabase Auth/Postgres。

## 功能
- 私人 Email/密碼登入、密碼重設。
- 個人筆記：新增、編輯、刪除、搜尋與分類篩選。
- 分類管理：建立/修改/刪除大分類與小分類，跨裝置同步。
- 筆記編輯使用大分類/小分類下拉選單。
- 筆記統計與 JSON/CSV 匯入匯出。
- Release Note。
- 手機版響應式介面。
- Supabase RLS 限制每位使用者只能存取自己的資料。

## 更新資料庫
Supabase Dashboard → SQL Editor，執行 `supabase/schema.sql` 全文。此腳本會新增 `notebook_categories` 表並設定 RLS；原有 `personal_notes` 保留，標籤欄位僅保留在資料庫以相容舊資料，網站不再使用標籤。

## 匯入/匯出
- JSON：完整備份格式，包含分類與筆記。
- CSV：欄位為 `category, subcategory, title, content, created_at, updated_at`；使用 UTF-8 BOM，可用 Excel 編輯。
- 匯入會新增筆記，不會覆蓋既有筆記。匯入前會顯示筆數確認。

## 安全
前端僅使用 Supabase publishable/anon key，不可放置 service_role 或 secret key。資料表使用 RLS。
