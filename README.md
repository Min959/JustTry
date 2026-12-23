# My English Notebook｜私人英文學習筆記

將「微光日記」改造成私人英文學習網站。GitHub Pages 提供前端，Supabase 負責登入與私人資料。

## 功能
- Email／密碼登入、登出、忘記密碼重設（不開放公開註冊）。
- 單字管理：中文解釋、詞性、發音提示、例句、標籤、熟悉程度。
- 英文語音播放（瀏覽器 SpeechSynthesis）。
- 文法筆記、例句收藏、個人筆記。
- 隨機單字測驗與成績紀錄。
- 學習統計、CSV 單字匯入與匯出。
- Supabase RLS：每筆資料僅允許該登入使用者讀寫。

## 一次性設定
1. 在 https://supabase.com 建立專案。
2. Supabase → SQL Editor，貼上並執行 `supabase/schema.sql` 全文。
3. Supabase → Authentication → Users → Add user，建立自己的 Email 與密碼。本網站不提供公開註冊。
4. Supabase → Authentication → URL Configuration：Site URL 設為 `https://min959.github.io/JustTry/`，Redirect URLs 加入同一網址。
5. 編輯根目錄 `config.js`，將兩個 YOUR_ 項目替換為 Supabase Project URL 與 anon/publishable key。
6. 等待 GitHub Pages 部署完成，開啟 https://min959.github.io/JustTry/ 登入。

## 安全
anon/publishable key 可放前端；絕對不可放 service_role key、資料庫密碼或其他私密金鑰。真正的資料隔離由資料表 RLS policy 執行，而不是前端密碼。請不要分享登入帳密。

## CSV
欄位標題：`word,meaning,part_of_speech,pronunciation,example,tags,status`。status 使用 `new`、`learning`、`known`。建議以 UTF-8 CSV 匯入。

發音採用瀏覽器內建語音合成，聲音會依裝置與瀏覽器而不同。
