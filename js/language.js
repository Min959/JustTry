/** 中英文介面翻譯與動態新增 DOM 節點觀察。 */
const LANG_KEY="notebook_ui_language";
let uiLanguage=localStorage.getItem(LANG_KEY)==="zh-TW"?"zh-TW":"en";
const LANG_ZH_MAP={
"YOUR PRIVATE LEARNING SPACE":"你的私人學習空間","A private space for your notes and ideas.":"專屬於你的筆記與想法空間。",
"Username":"帳號","Password":"密碼","Sign In":"登入","Forgot password? Send reset link":"忘記密碼？寄送重設連結",
"Set a New Password":"設定新密碼","Enter your new password and confirm it below.":"請輸入新密碼並於下方再次確認。",
"New Password":"新密碼","Confirm New Password":"確認新密碼","Save New Password":"儲存新密碼",
"Private notebook. Accounts are managed by the administrator.":"私人筆記本。帳號由管理員管理。",
"MY PRIVATE SPACE":"我的私人空間","Sign Out":"登出","NOTEBOOK":"筆記本","Notes":"筆記","Reading":"閱讀","Categories":"分類","Statistics":"統計","Search notes…":"搜尋筆記…","01 Neutral":"01 中性標準","02 Cool":"02 冷調護眼","03 Warm":"03 暖調紙感","04 Deep Green":"04 深綠靜謐","APPEARANCE":"外觀配色","Menu":"選單",
"LEARNING":"學習","Review Quiz":"複習測驗","Review Progress":"複習進度","ABOUT":"關於","Release Note":"版本更新","Markdown Guide":"Markdown 格式指南",
"PRIVATE · SECURE":"私人・安全","MY PERSONAL KNOWLEDGE BASE":"我的個人知識庫","Keep your notes, ideas, and useful information in one place.":"將筆記、想法與實用資訊集中整理在這裡。",
"New Note":"新增筆記","Search titles, content, or categories…":"搜尋標題、內容或分類…","All Categories":"所有主分類","All Subcategories":"所有子分類",
"ORGANIZE YOUR NOTEBOOK":"整理你的筆記本","Organize main categories and subcategories. Changes are reflected in your notes.":"管理主分類與子分類，變更會同步反映在筆記中。",
"Add Main Category":"新增主分類","YOUR NOTEBOOK AT A GLANCE":"筆記本總覽","Track your notes and category distribution. Import or export backups.":"查看筆記數量與分類分布，也可匯入或匯出備份。",
"Main Category Breakdown":"主分類統計","Import / Export Notes":"匯入／匯出筆記","Use JSON for full backups or CSV to edit in a spreadsheet. Imports add notes without overwriting existing notes.":"使用 JSON 完整備份，或使用 CSV 在試算表中編輯。匯入時會新增筆記，不會覆蓋現有內容。",
"Export JSON Backup":"匯出 JSON 備份","Export CSV":"匯出 CSV","Import Notes":"匯入筆記","Recently Updated Notes":"最近更新的筆記",
"ACTIVE RECALL":"主動回想","Choose a category and review up to 20 notes in one session.":"選擇分類，每次最多複習 20 則筆記。",
"Main Category":"主分類","Subcategory":"子分類","All Notes":"所有筆記","All Subcategories":"所有子分類",
"Start 20-Question Review":"開始 20 題複習","YOUR LEARNING HISTORY":"你的學習紀錄","Track remembered notes, notes to revisit, and progress by category.":"追蹤已記住與需要再複習的筆記，以及各分類的學習進度。",
"CHANGELOG":"更新紀錄","Feature updates and release history.":"功能更新與版本紀錄。",
"NOTE FORMATTING":"筆記格式","Use Markdown in your note content to make important information easier to read.":"在筆記內容中使用 Markdown，讓重要資訊更清楚易讀。",
"Headings":"標題","Start a line with # symbols to create a heading. More # symbols make smaller headings.":"在行首輸入 # 符號即可建立標題。# 越多，標題層級越小。",
"Bold and Italic":"粗體與斜體","Use asterisks to emphasize words or phrases.":"使用星號強調文字或片語。","Lists":"清單","Use - or * for a bulleted list, or numbers for an ordered list.":"使用 - 或 * 建立項目符號清單，或使用數字建立編號清單。",
"Quotes":"引用","Start a line with > to display a quotation.":"在行首輸入 > 即可建立引用區塊。",
"Inline Code and Code Blocks":"行內程式碼與程式碼區塊","Wrap a short command or expression in backticks. Use three backticks for a multi-line code block.":"用反引號包住短指令或運算式；使用三個反引號可建立多行程式碼區塊。",
"Links and Divider":"連結與分隔線","Create a link with square brackets and parentheses. Use three hyphens on a line to add a divider.":"使用方括號與圓括號建立連結。在單獨一行輸入三個連字號可加入分隔線。",
"How to use it in Notebook":"如何在 Notebook 中使用","Open ":"開啟 "," or edit an existing note.":"或編輯現有筆記。","Enter Markdown syntax in the Note Content field.":"在「筆記內容」欄位輸入 Markdown 語法。",
"Select ":"選擇 "," to see the formatted result before saving.":"，即可在儲存前預覽格式。"," to continue changing the original text, then save.":"，繼續編輯原始文字後再儲存。",
"Markdown changes only how your note is displayed. Your original note text remains saved as entered.":"Markdown 只會改變筆記的顯示方式，原始文字仍會依照輸入內容儲存。",
"Cancel":"取消","Save Note":"儲存筆記","Close ×":"關閉 ×","Edit":"編輯","Preview":"預覽","Markdown supported":"支援 Markdown",
"Total Notes":"筆記總數","Subcategories":"子分類數","Updated Today":"今日更新","notes":"則筆記","No notes yet. Select “New Note” to get started.":"目前沒有筆記。點選「新增筆記」開始使用。",
"Subcategory":"子分類","No Subcategory":"不指定子分類","Give this note a title":"輸入筆記標題","Write your notes, examples, ideas, or anything you want to remember…":"在這裡輸入筆記、範例、想法或任何想記住的內容…",
"Examples: # Heading · **bold** · *italic* · - list · 1. numbered list · > quote · code":"範例：# 標題 · **粗體** · *斜體* · - 項目清單 · 1. 編號清單 · > 引用 · 程式碼",
"Select a subcategory":"選擇子分類","Edit Main":"編輯主分類","Delete Main":"刪除主分類","Edit Subcategory":"編輯子分類","Delete Subcategory":"刪除子分類","Add Subcategory":"新增子分類",
"MAIN CATEGORY":"主分類","No main categories yet. Add a main category to get started.":"目前沒有主分類。請先新增主分類。",
"Reviewed":"已複習","Remembered":"已記住","Need Review":"需要複習","Accuracy":"正確記憶率","answers recorded":"筆回答紀錄","marked as remembered":"標記為已記住","marked for another review":"標記為需要再複習","across all reviews":"所有複習紀錄","Sessions":"複習次數","completed or in progress":"已完成或進行中","unique notes reviewed":"不重複筆記數",
"Progress by Main Category":"各主分類複習進度","Recent Review Activity":"最近複習紀錄","No review data yet.":"尚無複習資料。","Complete your first review session to see your progress here.":"完成第一次複習後，這裡就會顯示你的進度。",
"notes available · up to 20 questions per session":"則筆記可供複習・每次最多 20 題","No notes found in this selection.":"此分類中沒有可複習的筆記。",
"SESSION COMPLETE":"本次複習完成","Review complete":"複習完成","You reviewed ":"你已複習 "," notes.":" 則筆記。","Start Another Session":"再開始一次","View Progress":"查看進度",
"Question ":"第 "," of ":" 題，共 ","% complete":"% 已完成","RECALL THIS NOTE":"回想這則筆記","Try to recall the key information before revealing your note.":"顯示筆記前，請先試著回想其中的重點。",
"Reveal Note":"顯示筆記","I remembered":"我記住了","Need to review":"需要再複習",
"Review tracking is not set up yet. Please run supabase/review_tracking.sql in Supabase SQL Editor.":"尚未設定複習紀錄。請先在 Supabase SQL Editor 執行 supabase/review_tracking.sql。",
"Could not save review progress: ":"無法儲存複習進度：","Please create a main category before adding a note.":"新增筆記前，請先建立主分類。",
"Note saved":"筆記已儲存","Delete this note? This action cannot be undone.":"確定刪除此筆記？此操作無法復原。",
"Note deleted":"筆記已刪除","Please select a subcategory first.":"請先選擇子分類。",
"Add failed: ":"新增失敗：","Rename failed: ":"重新命名失敗：","Delete failed: ":"刪除失敗：","Category renamed":"分類已重新命名","Category deleted":"分類已刪除","Main category added":"主分類已新增","Subcategory added":"子分類已新增",
"Enter a new main category name:":"請輸入新的主分類名稱：","Enter a subcategory name:":"請輸入子分類名稱：","Enter a new category name:":"請輸入新的分類名稱：",
"Main category already exists":"主分類已存在","Subcategory already exists":"子分類已存在","A category with this name already exists at this level":"此層級已有相同名稱的分類",
"Delete this subcategory? Notes will be kept, but their subcategory will be cleared.":"確定刪除此子分類？筆記會保留，但子分類欄位將清空。",
"Delete this main category? First delete its subcategories and move its notes to another category.":"確定刪除此主分類？請先刪除其子分類，並將筆記移至其他分類。",
"Please delete or move this main category’s subcategories first":"請先刪除或移動此主分類底下的子分類",
"This category still has notes. Move them to another category first":"此分類仍有筆記，請先將筆記移至其他分類",
"Could not update notes: ":"無法更新筆記：","Category renamed, but notes could not be updated: ":"分類已重新命名，但無法更新筆記：",
"Sign-in failed. Please check your username and password.":"登入失敗，請確認帳號與密碼。",
"Login failed. Please check your username and password.":"登入失敗，請確認帳號與密碼。",
"Login failed. Check your username and password, or confirm that username login is deployed.":"登入失敗。請確認帳號密碼，或確認帳號登入功能已部署。",
"Username must be 3–32 characters, start with a letter, and contain only letters, numbers, periods, underscores, or hyphens.":"帳號長度須為 3–32 個字元，以英文字母開頭，且只能包含英文字母、數字、句點、底線或連字號。",
"Unable to load data: ":"無法載入資料：","Unable to read sign-in status: ":"無法讀取登入狀態：","Supabase is not configured. Please check config.js.":"尚未設定 Supabase，請檢查 config.js。",
"Your 12-hour session has expired. Please sign in again.":"登入工作階段已超過 12 小時，請重新登入。",
"Signed out successfully":"已成功登出","Sign-out failed: ":"登出失敗：","Password must be at least 6 characters.":"密碼至少需要 6 個字元。","The passwords do not match.":"兩次輸入的密碼不一致。",
"Password updated. Please sign in with your new password.":"密碼已更新，請使用新密碼登入。","Enter the email address registered with Supabase to receive a password reset link:":"請輸入註冊於 Supabase 的電子郵件地址，以接收密碼重設連結：",
"Failed to send: ":"寄送失敗：","If this email is registered, a password reset link will be sent.":"若此電子郵件已註冊，系統將寄送密碼重設連結。",
"Save failed: ":"儲存失敗：","Review tracking is not set up yet.":"尚未設定複習紀錄。","Please create a main category before adding a note.":"新增筆記前，請先建立主分類。",
"Import failed: ":"匯入失敗：","Successfully imported ":"成功匯入 "," notes":" 則筆記","The CSV file is empty":"CSV 檔案是空的","No notes to import":"沒有可匯入的筆記","No notes with both title and content were found":"找不到同時包含標題與內容的筆記",
"Export JSON Backup":"匯出 JSON 備份","JSON backup exported":"已匯出 JSON 備份","CSV exported":"已匯出 CSV",
"CSV columns: category, subcategory, title, content, created_at, updated_at. JSON must use this notebook’s backup format.":"CSV 欄位：category、subcategory、title、content、created_at、updated_at。JSON 必須使用本筆記本的備份格式。",
"Version ":"版本 ","Added ":"新增：","Removed ":"移除：","Improved ":"改善：",
"Note Title":"筆記標題","Note Content":"筆記內容","No subcategory":"不指定子分類","No Subcategory":"不指定子分類",
"MAIN CATEGORY":"主分類","SUBCATEGORY":"子分類","No main categories yet. Add a main category to get started.":"目前沒有主分類。請先新增主分類。",
"Uncategorized":"未分類","No subcategory":"無子分類","Main Category Breakdown":"主分類統計","Subcategory":"子分類",
"Need Review":"需要複習","Review again":"再次複習","Remembered":"已記住","Review Progress":"複習進度",
"Added subtle ruled lines to the note editor for easier reading and writing.":"筆記編輯器新增淡色橫線，讓閱讀與書寫更方便。",
"Note content supports Markdown headings, bold, italic, lists, quotes, and code.":"筆記內容支援 Markdown 標題、粗體、斜體、清單、引用與程式碼格式。",
"Formatted Markdown is displayed in note cards and review answers; the original text is preserved.":"筆記卡片與複習答案會以 Markdown 格式呈現，原始文字則完整保留。",
"Added a Review Quiz tab with all-notes, main-category, and subcategory selection.":"新增複習測驗頁籤，可選擇所有筆記、主分類或子分類。",
"Added active recall: reveal each note after trying to remember it, then mark Remembered or Need to Review.":"新增主動回想功能：先嘗試回想，再顯示筆記，並標記是否記住或需要複習。",
"Each review session contains up to 20 randomly selected notes.":"每次複習最多隨機挑選 20 則筆記。",
"Added a Review Progress tab with review totals, remembered rate, category progress, and recent activity.":"新增複習進度頁籤，顯示複習總數、記憶率、分類進度與最近紀錄。",
"Review history is stored securely in Supabase and shared across devices.":"複習紀錄安全地儲存在 Supabase，並可跨裝置同步。",
"Added custom username sign-in through a Supabase Edge Function.":"透過 Supabase Edge Function 新增自訂帳號登入。",
"Username-to-email mappings are stored in a private Supabase schema and are never exposed to the browser.":"帳號與電子郵件的對應資料儲存在私有 Supabase schema，不會暴露給瀏覽器。",
"Supabase Auth continues to verify the existing password and preserves existing notes and RLS permissions.":"仍由 Supabase Auth 驗證原有密碼，並保留既有筆記與 RLS 權限。",
"Password reset links are sent to the registered email address.":"密碼重設連結會寄送至已註冊的電子郵件地址。",
"Removed note tags and related interface elements.":"移除筆記標籤及相關介面。",
"Added category and subcategory management, synced with Supabase.":"新增主分類與子分類管理，並與 Supabase 同步。",
"Note editor now uses linked dropdowns for categories and subcategories.":"筆記編輯器改用連動下拉選單選擇分類與子分類。",
"Added JSON and CSV import/export to notebook statistics.":"筆記統計頁新增 JSON 與 CSV 匯入／匯出功能。",
"Improved mobile navigation, note cards, forms, and editor dialogs.":"改善手機版導覽、筆記卡片、表單與編輯視窗。",
"Unified the experience into one notebook with four main categories and custom subcategories.":"整合為單一筆記本，使用四個主分類與自訂子分類。",
"Added a statistics page and release history.":"新增統計頁面與版本更新紀錄。",
"Removed vocabulary quizzes and learning statistics.":"移除單字測驗與學習統計功能。",
"Added email/password sign-in and password reset.":"新增電子郵件／密碼登入與密碼重設功能。",
"Total Notes":"筆記總數","Subcategories":"子分類數","Updated Today":"今日更新","Main Category":"主分類",
"Importing adds notes without overwriting existing notes. Continue?":"匯入只會新增筆記，不會覆蓋現有筆記。是否繼續？",
"The file contains ":"檔案包含 "," records, of which ":" 筆資料，其中 "," records match the expected format. Importing adds notes and will not overwrite existing notes. Continue?":" 筆符合預期格式。匯入只會新增筆記，不會覆蓋現有筆記。是否繼續？"

};
const LANG_TEXT_NODES=new WeakMap();
const LANG_ATTRS=new WeakMap();
function langTranslate(value){
 let out=String(value);
 if(uiLanguage!=="zh-TW")return out;
 const keys=Object.keys(LANG_ZH_MAP).sort((a,b)=>b.length-a.length);
 for(const key of keys)out=out.split(key).join(LANG_ZH_MAP[key]);
 return out;
}
function applyLanguage(root=document.body){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;
 while((node=walker.nextNode())){
  if(!node.nodeValue.trim())continue;
  if(node.parentElement?.closest("#login,script,style,code,pre,.note-content,.tag,.note-card h3,.category-manage-card h3"))continue;
  if(!LANG_TEXT_NODES.has(node))LANG_TEXT_NODES.set(node,node.nodeValue);
  const translated=langTranslate(LANG_TEXT_NODES.get(node));if(node.nodeValue!==translated)node.nodeValue=translated;
 }
 root.querySelectorAll?.("input[placeholder],textarea[placeholder]").forEach(el=>{
  let old=LANG_ATTRS.get(el);if(!old){old={};LANG_ATTRS.set(el,old)}
  if(old.placeholder===undefined)old.placeholder=el.getAttribute("placeholder")||"";
  const translated=langTranslate(old.placeholder);if(el.getAttribute("placeholder")!==translated)el.setAttribute("placeholder",translated);
 });
 document.querySelectorAll("#language-toggle").forEach(toggle=>{const label=toggle.querySelector(".language-toggle-label");if(label)label.textContent=uiLanguage==="en"?"中":"En";toggle.setAttribute("aria-label",uiLanguage==="en"?"Switch to Traditional Chinese":"切換為英文");});
 document.documentElement.lang=uiLanguage==="zh-TW"?"zh-Hant":"en";
}
function setLanguage(lang){
 uiLanguage=lang;localStorage.setItem(LANG_KEY,lang);applyLanguage();
}
export function initLanguage(){
 applyLanguage();
 document.querySelectorAll("#language-toggle").forEach(toggle=>toggle.addEventListener("click",()=>setLanguage(uiLanguage==="en"?"zh-TW":"en")));
 const observer=new MutationObserver(records=>records.forEach(record=>{
  if(record.type==="childList")record.addedNodes.forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE)applyLanguage(n);else if(n.nodeType===Node.TEXT_NODE&&n.nodeValue.trim()&&!n.parentElement?.closest("#login,script,style,code,pre,.note-content,.tag,.note-card h3,.category-manage-card h3")){if(!LANG_TEXT_NODES.has(n))LANG_TEXT_NODES.set(n,n.nodeValue);const translated=langTranslate(LANG_TEXT_NODES.get(n));if(n.nodeValue!==translated)n.nodeValue=translated;}});
  else if(record.type==="characterData"){const n=record.target;if(!LANG_TEXT_NODES.has(n))LANG_TEXT_NODES.set(n,n.nodeValue);const translated=langTranslate(LANG_TEXT_NODES.get(n));if(n.nodeValue!==translated)n.nodeValue=translated;}
  else if(record.type==="attributes"&&record.attributeName==="placeholder"){const el=record.target;let old=LANG_ATTRS.get(el);if(!old){old={};LANG_ATTRS.set(el,old)}if(old.placeholder===undefined)old.placeholder=el.getAttribute("placeholder")||"";const translated=langTranslate(old.placeholder);if(el.getAttribute("placeholder")!==translated)el.setAttribute("placeholder",translated);}
 }));
 observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["placeholder"]});
 const originalPrompt=window.prompt.bind(window),originalConfirm=window.confirm.bind(window);
 window.prompt=(message,defaultValue)=>originalPrompt(langTranslate(message),defaultValue);
 window.confirm=message=>originalConfirm(langTranslate(message));
}

