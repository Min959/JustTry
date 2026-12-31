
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
 document.querySelectorAll("#language-toggle").forEach(toggle=>{toggle.querySelectorAll(".language-option").forEach((el,i)=>el.classList.toggle("active",uiLanguage==="en"?i===0:i===1));toggle.setAttribute("aria-label",uiLanguage==="en"?"Switch to Traditional Chinese":"切換為英文");});
 document.documentElement.lang=uiLanguage==="zh-TW"?"zh-Hant":"en";
}
function setLanguage(lang){
 uiLanguage=lang;localStorage.setItem(LANG_KEY,lang);applyLanguage();
}
function initLanguage(){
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

const $=s=>document.querySelector(s);
const SESSION_MAX_AGE=12*60*60*1000;
const SESSION_KEY="men_session_started_at";
let sessionTimer=null;
const DEFAULT_CATEGORIES=["Daily Life","Work & Career","Travel & Situations","Learning & Reflection"];
const RELEASES=[{version:"2.7.0",date:"2026-12-30",title:"Mobile Editing and Reading Improvements",items:["Expanded the note editor into a full-screen mobile workspace with larger touch targets and a more usable writing area.","Grouped writing controls and color settings to reduce clutter on small screens.","Rearranged Reading filters and appearance controls into compact groups, with more comfortable text spacing for long notes."]},{version:"2.6.0",date:"2026-12-30",title:"Simpler Color Selection and Cleaner Interface",items:["Replaced color swatches with simple color pickers. Click the color square to choose any background or text color.","Removed the Recently Updated Notes panel and extra introductory labels and descriptions to keep the workspace uncluttered."]},{version:"2.5.0",date:"2026-12-30",title:"Editor Preferences, Untitled Notes, and Security Hardening",items:["Reduced the note editor and Reading color palettes to six easy-to-select colors.","Notes can now be saved without a title; the first line is no longer used as an automatic title.","The sign-in screen is now English-only, and the unnecessary private-space label has been removed.","Added a Content Security Policy to restrict scripts, connections, fonts, and other page resources to the services Notebook uses.","Added a Referrer Policy to limit information shared when navigating to other websites."]},{version:"2.4.0",date:"2026-12-29",title:"Lined Notes and Markdown Formatting",items:["Added subtle ruled lines to the note editor for easier reading and writing.","Note content supports Markdown headings, bold, italic, lists, quotes, and code.","Formatted Markdown is displayed in note cards and review answers; the original text is preserved."]},{version:"2.3.0",date:"2026-12-29",title:"Active Recall Review and Progress Tracking",items:["Added a Review Quiz tab with all-notes, main-category, and subcategory selection.","Added active recall: reveal each note after trying to remember it, then mark Remembered or Need to Review.","Each review session contains up to 20 randomly selected notes.","Added a Review Progress tab with review totals, remembered rate, category progress, and recent activity.","Review history is stored securely in Supabase and shared across devices."]},{version:"2.2.0",date:"2026-12-28",title:"Custom Username Login Security",items:["Added custom username sign-in through a Supabase Edge Function.","Username-to-email mappings are stored in a private Supabase schema and are never exposed to the browser.","Supabase Auth continues to verify the existing password and preserves existing notes and RLS permissions.","Password reset links are sent to the registered email address."]},{version:"2.1.0",date:"2026-12-27",title:"Category Management and Mobile Improvements",items:["Removed note tags and related interface elements.","Added category and subcategory management, synced with Supabase.","Note editor now uses linked dropdowns for categories and subcategories.","Added JSON and CSV import/export to notebook statistics.","Improved mobile navigation, note cards, forms, and editor dialogs."]},{version:"2.0.0",date:"2026-12-27",title:"Notebook Structure Update",items:["Unified the experience into one notebook with four main categories and custom subcategories.","Added a statistics page and release history.","Removed vocabulary quizzes and learning statistics."]},{version:"1.0.0",date:"2026-12-21",title:"Initial Private Notebook Release",items:["Added email/password sign-in and password reset."]}]
let db,user,notes=[],categories=[],editingId=null,loginUsername="";

const LOGIN_NAME_KEY="men_login_username";
function esc(v=""){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function renderMarkdown(value=""){const source=String(value||"");if(window.marked&&window.DOMPurify)return window.DOMPurify.sanitize(window.marked.parse(source,{breaks:true,gfm:true}));return esc(source).split(String.fromCharCode(10)).join("<br>");}
function setEditorMode(mode){const input=$("#field-content"),preview=$("#field-content-preview");if(!input||!preview)return;const edit=mode==="edit";input.hidden=!edit;preview.hidden=edit;preview.innerHTML=renderMarkdown(input.value);document.querySelectorAll("[data-editor-mode]").forEach(b=>b.classList.toggle("active",b.dataset.editorMode===mode));}
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2600)}
function clearLogin(){["username","email","password","new-password","confirm-password"].forEach(id=>{const e=$("#"+id);if(e)e.value=""});$("#recovery-msg").textContent="";$("#login-msg").textContent="";$("#recovery-form").hidden=true;$("#login-form").hidden=false;$("#forgot").hidden=false}
function showLogin(){$("#app").hidden=true;$("#login").hidden=false;clearLogin();user=null}
function showApp(){$("#login").hidden=true;$("#app").hidden=false;$("#who").textContent=loginUsername||user?.email||""}
function categoryById(id){return categories.find(c=>c.id===id)}
async function loadCategories(){
 let {data,error}=await db.from("notebook_categories").select("*").order("sort_order").order("name");
 if(error)throw error;
 categories=data||[];
}
function mains(){return categories.filter(c=>!c.parent_id)}
function subsOf(parentId){return categories.filter(c=>c.parent_id===parentId)}
function renderFilters(){
 const old=$("#category-filter").value,oldSub=$("#subcategory-filter").value;
 $("#category-filter").innerHTML='<option value="">All Categories</option>'+mains().map(c=>'<option value="'+esc(c.name)+'">'+esc(c.name)+'</option>').join("");
 $("#category-filter").value=old;
 const selectedMain=mains().find(c=>c.name===$("#category-filter").value);
 const subs=selectedMain?subsOf(selectedMain.id):categories.filter(c=>c.parent_id).filter(c=>notes.some(n=>n.subcategory===c.name));
 $("#subcategory-filter").innerHTML='<option value="">All Subcategories</option>'+subs.map(c=>'<option value="'+esc(c.name)+'">'+esc(c.name)+'</option>').join("");
 $("#subcategory-filter").value=oldSub;
}
function renderNotes(){
  renderFilters();const cat=$("#category-filter").value,sub=$("#subcategory-filter").value,term=($("#notes-search")?.value||"").trim().toLocaleLowerCase();
  const arr=notes.filter(n=>(!cat||n.category===cat)&&(!sub||n.subcategory===sub)&&(!term||[n.title,n.content,n.category,n.subcategory].some(v=>String(v||"").toLocaleLowerCase().includes(term))));
 $("#notes-list").innerHTML=arr.map(n=>'<article class="note-card"><div class="note-meta"><span class="tag">'+esc(n.category||"Uncategorized")+'</span>'+(n.subcategory?'<span class="tag">'+esc(n.subcategory)+'</span>':"")+'<span>'+new Date(n.updated_at||n.created_at).toLocaleDateString("en-US")+'</span></div>'+(n.title?'<h3>'+esc(n.title)+'</h3>':"")+'<div class="note-content">'+renderMarkdown(n.content)+'</div><div class="note-actions"><button class="mini" data-edit="'+n.id+'">Edit</button><button class="mini danger" data-delete="'+n.id+'">Delete</button></div></article>').join("")||'<p class="muted empty">No notes yet. Select “New Note” to get started.</p>';
}
function stat(a,b,c){return '<div class="stat"><span>'+a+'</span><strong>'+b+'</strong><small>'+c+'</small></div>'}
function renderStats(){
 let total=notes.length,used=new Set(notes.map(n=>n.subcategory).filter(Boolean)).size,today=notes.filter(n=>new Date(n.updated_at||n.created_at).toDateString()===new Date().toDateString()).length;
 $("#stats-summary").innerHTML=stat("Total Notes",total,"notes")+stat("Subcategories",categories.filter(c=>c.parent_id).length,"")+stat("Updated Today",today,"notes")+stat("Main Category",mains().length,"");
 $("#category-stats").innerHTML=mains().map(c=>{let a=notes.filter(n=>n.category===c.name);return '<div class="category-card"><strong>'+esc(c.name)+'</strong><span>'+a.length+' notes · '+subsOf(c.id).length+' Subcategory</span></div>'}).join("");
 
}
function renderRelease(){$("#release-list").innerHTML=RELEASES.map(r=>'<article class="release-item"><h3>Version '+esc(r.version)+' — '+esc(r.title)+'</h3><small>'+esc(r.date)+'</small><ul>'+r.items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></article>').join("")}
function renderCategories(){
  $("#category-manager").innerHTML=mains().map(main=>{
   const subs=subsOf(main.id);
   return '<article class="category-manage-card"><div class="manage-head"><div><h3>'+esc(main.name)+'</h3><small class="muted">Subcategories ('+subs.length+')</small></div><div class="manage-actions"><button class="mini" data-rename-main="'+main.id+'">Edit</button><button class="mini danger" data-delete-main="'+main.id+'">Delete</button></div></div><div class="sub-manager"><select aria-label="Subcategory" data-sub-select="'+main.id+'"><option value="">Select a subcategory</option>'+subs.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("")+'</select><div class="sub-manager-actions"><button class="mini" data-rename-selected-sub="'+main.id+'" '+(subs.length?"":"disabled")+'>Edit Subcategory</button><button class="mini danger" data-delete-selected-sub="'+main.id+'" '+(subs.length?"":"disabled")+'>Delete Subcategory</button></div></div><button class="btn outline add-sub" data-add-sub="'+main.id+'">＋ Add Subcategory</button></article>';
  }).join("")||'<p class="muted">No categories yet. Add a main category to get started.</p>';
}
const NOTEBOOK_PALETTES={
neutral:{bg:"#121212",panel:"#1b1b1b",panel2:"#242424",field:"#1a1a1a",text:"#E0E0E0",heading:"#F5F5F5",muted:"#9E9E9E",line:"#383838",accent:"#9EADB9",accentStrong:"#D5DEE5"},
cool:{bg:"#161B22",panel:"#1d242d",panel2:"#252e39",field:"#1b222b",text:"#D0D7DE",heading:"#F0F6FC",muted:"#8B949E",line:"#394653",accent:"#8DAFC8",accentStrong:"#C4DCEC"},
warm:{bg:"#1C1B18",panel:"#25231f",panel2:"#302d27",field:"#24221e",text:"#E3DFD7",heading:"#F4F1EA",muted:"#9C9890",line:"#49443b",accent:"#B8A98D",accentStrong:"#E4D5B9"},
green:{bg:"#17211D",panel:"#202c25",panel2:"#29382f",field:"#1c2821",text:"#D7E2DA",heading:"#F1F7F2",muted:"#91A197",line:"#3b5144",accent:"#91B5A0",accentStrong:"#C5E0CD"}
};
function applyNotebookPalette(key){
 const p=NOTEBOOK_PALETTES[key]||NOTEBOOK_PALETTES.neutral;
 Object.entries({bg:p.bg,panel:p.panel,"panel-2":p.panel2,field:p.field,text:p.text,heading:p.heading,muted:p.muted,line:p.line,accent:p.accent,"accent-strong":p.accentStrong}).forEach(([k,v])=>document.documentElement.style.setProperty("--"+k,v));
 document.documentElement.style.setProperty("--note-editor-bg",p.field);document.documentElement.style.setProperty("--note-editor-text",p.text);
 document.documentElement.style.setProperty("--reader-bg",p.panel);document.documentElement.style.setProperty("--reader-text",p.text);
 localStorage.setItem("notebook_palette",key);
 document.querySelectorAll("[data-palette]").forEach(b=>b.classList.toggle("selected",b.dataset.palette===key));
}
function renderReader(){
 if(!$("#reader-list"))return;
 const main=$("#reader-category").value,sub=$("#reader-subcategory").value,term=($("#reader-search")?.value||"").trim().toLocaleLowerCase(),list=mains();
 $("#reader-category").innerHTML='<option value="">All Categories</option>'+list.map(c=>'<option value="'+esc(c.name)+'">'+esc(c.name)+'</option>').join("");$("#reader-category").value=main;
 const parent=list.find(c=>c.name===main),children=parent?subsOf(parent.id):categories.filter(c=>c.parent_id);
 $("#reader-subcategory").innerHTML='<option value="">All Subcategories</option>'+children.map(c=>'<option value="'+esc(c.name)+'">'+esc(c.name)+'</option>').join("");$("#reader-subcategory").value=sub;
 const rows=notes.filter(n=>(!main||n.category===main)&&(!sub||n.subcategory===sub)&&(!term||[n.title,n.content,n.category,n.subcategory].some(v=>String(v||"").toLocaleLowerCase().includes(term))));
 $("#reader-list").innerHTML=rows.map(n=>'<article class="reader-card"><div class="note-meta"><span class="tag">'+esc(n.category||"Uncategorized")+'</span>'+(n.subcategory?'<span class="tag">'+esc(n.subcategory)+'</span>':"")+'</div>'+(n.title?'<h2>'+esc(n.title)+'</h2>':'')+'<div class="note-content">'+renderMarkdown(n.content)+'</div></article>').join("")||'<p class="muted">No notes in this selection.</p>';
}
function applyMarkdownAction(action){const el=$("#field-content");if(!el)return;const s=el.selectionStart,e=el.selectionEnd,v=el.value,chosen=v.slice(s,e);let next=v,x=s,y=e;if(action==="heading"){const line=v.lastIndexOf("\n",s-1)+1;next=v.slice(0,line)+"# "+v.slice(line);x=s+2;y=e+2}else if(action==="bold"){next=v.slice(0,s)+"**"+chosen+"**"+v.slice(e);x=s+2;y=e+2}else if(action==="list"){const line=v.lastIndexOf("\n",s-1)+1,idx=v.indexOf("\n",e),stop=idx<0?v.length:idx,block=v.slice(line,stop),changed=block.split("\n").map(t=>t.trim()?"- "+t:t).join("\n");next=v.slice(0,line)+changed+v.slice(stop);x=line;y=line+changed.length}el.value=next;el.focus();el.setSelectionRange(x,y);el.dispatchEvent(new Event("input",{bubbles:true}))}

function view(id){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("active",e.id===id));document.querySelectorAll("nav [data-view]").forEach(e=>e.classList.toggle("active",e.dataset.view===id));if(id==="statistics")renderStats();if(id==="categories")renderCategories();if(id==="release")renderRelease();if(id==="reader")renderReader()}
async function load(){await loadCategories();let {data,error}=await db.from("personal_notes").select("*").order("updated_at",{ascending:false});if(error)throw error;notes=data||[];renderNotes();renderStats();renderCategories();renderRelease();renderReader()}
function fillSubSelect(mainId,selected=""){
 const el=$("#field-subcategory");const subs=subsOf(mainId);
 el.innerHTML='<option value="">No Subcategory</option>'+subs.map(s=>'<option value="'+esc(s.name)+'">'+esc(s.name)+'</option>').join("");
 el.value=subs.some(s=>s.name===selected)?selected:"";
}
function openEditor(id=null){
 if(!mains().length){toast("Please create a main category before adding a note.");view("categories");return}
 editingId=id;let n=notes.find(x=>x.id===id)||{};
 $("#modal-title").textContent=id?"Edit Note":"New Note";
 const main=mains().find(c=>c.name===(n.category||""))||mains()[0];
 $("#fields").innerHTML='<label>Main Category<select id="field-category" name="category" required>'+mains().map(c=>'<option value="'+esc(c.name)+'" '+(main&&c.id===main.id?"selected":"")+'>'+esc(c.name)+'</option>').join("")+'</select></label><label>Subcategory<select id="field-subcategory" name="subcategory"></select></label><input type="hidden" name="title" value="'+esc(n.title||"")+'"><label>Note Content<textarea id="field-content" name="content" required placeholder="Write your notes, examples, ideas, or anything you want to remember…">'+esc(n.content||"")+'</textarea></label>';
 fillSubSelect(main?.id,n.subcategory||"");
 const mainLabel=$("#fields label"),subLabel=mainLabel?.nextElementSibling;if(mainLabel&&subLabel){const group=document.createElement("div");group.className="editor-categories";mainLabel.before(group);group.append(mainLabel,subLabel)}
  $("#field-content").insertAdjacentHTML("beforebegin",'<div class="editor-toolbar"><div class="editor-mode"><button type="button" class="mini active" data-editor-mode="edit">Edit</button><button type="button" class="mini" data-editor-mode="preview">Preview</button></div><div class="markdown-actions"><button type="button" class="mini" data-md-action="heading">Heading #</button><button type="button" class="mini" data-md-action="list">List -</button><button type="button" class="mini" data-md-action="bold">Bold **</button></div></div>');
  $("#field-content").insertAdjacentHTML("afterend",'<div id="field-content-preview" class="markdown-preview" hidden></div><small class="editor-help">Examples: # Heading · **bold** · *italic* · - list · 1. numbered list · &gt; quote · code</small>');
  $("#field-content").addEventListener("input",()=>{if(!$("#field-content-preview").hidden)setEditorMode("preview")});
 $("#field-category").onchange=()=>{const c=mains().find(x=>x.name===$("#field-category").value);fillSubSelect(c?.id,"")};
 $("#modal").hidden=false;
}
async function saveNote(e){
 e.preventDefault();let data=Object.fromEntries(new FormData(e.target));data.title=String(data.title||"").trim().slice(0,180);data.updated_at=new Date().toISOString();data.tags="";
 let q=editingId?db.from("personal_notes").update(data).eq("id",editingId):db.from("personal_notes").insert({...data,user_id:user.id});
 let {error}=await q;if(error){toast("Save failed: "+error.message);return}
 $("#modal").hidden=true;await load();toast("Note saved");
}
async function deleteNote(id){if(!confirm("Delete this note? This action cannot be undone."))return;let {error}=await db.from("personal_notes").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}await load();toast("Note deleted")}
async function handleLogin(e){e.preventDefault();const button=$("#login-submit"),message=$("#login-msg"),original=button?.textContent||"Sign In";if(button){button.disabled=true;button.textContent="Signing in…"}message.textContent="Connecting…";try{if(!db)throw new Error("Login service is not ready. Please refresh the page.");await login(e)}catch(error){message.textContent="Login could not start: "+(error?.message||String(error))}finally{if(button){button.disabled=false;button.textContent=original}}}
async function login(e){e.preventDefault();const username=$("#username").value.trim().toLowerCase(),password=$("#password").value;let sessionData;
 if(username.includes("@")){const {data,error}=await db.auth.signInWithPassword({email:username,password});if(error){$("#login-msg").textContent="Login failed. Please check your username and password.";return}sessionData=data}
 else {if(!/^[a-z][a-z0-9._-]{2,31}$/.test(username)){$("#login-msg").textContent="Username must be 3–32 characters, start with a letter, and contain only letters, numbers, periods, underscores, or hyphens.";return}const {data,error}=await Promise.race([db.functions.invoke("login-with-username",{body:{username,password}}),new Promise((_,reject)=>setTimeout(()=>reject(new Error("The login service timed out. Please try again.")),15000))]);if(error||!data?.access_token||!data?.refresh_token){let detail=error?.message||data?.error||"The login service did not return a session.";try{if(error?.context instanceof Response){const body=await error.context.clone().json();detail=body.msg||body.message||body.error||detail}}catch{}$("#login-msg").textContent="Login failed: "+detail;return}const {data:result,error:setError}=await db.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});if(setError||!result.session){$("#login-msg").textContent="Login failed. Please try again.";return}sessionData=result}
 localStorage.setItem(SESSION_KEY,String(Date.now()));loginUsername=username.includes("@")?"":username;if(loginUsername)localStorage.setItem(LOGIN_NAME_KEY,loginUsername);else localStorage.removeItem(LOGIN_NAME_KEY);user=sessionData.user||sessionData.session?.user;$("#password").value="";showApp();startSessionExpiry();try{await load()}catch(err){toast("Unable to load data: "+err.message)}}
function showRecovery(){$("#app").hidden=true;$("#login").hidden=false;$("#login-form").hidden=true;$("#forgot").hidden=true;$("#recovery-form").hidden=false;$("#login-msg").textContent="";$("#new-password").focus()}
async function updatePassword(e){e.preventDefault();let p=$("#new-password").value,p2=$("#confirm-password").value;if(p.length<6){$("#recovery-msg").textContent="Password must be at least 6 characters.";return}if(p!==p2){$("#recovery-msg").textContent="The passwords do not match.";return}let {error}=await db.auth.updateUser({password:p});if(error){$("#recovery-msg").textContent="Update failed: "+error.message;return}await db.auth.signOut({scope:"local"});clearLogin();$("#login-msg").textContent="Password updated. Please sign in with your new password."}
async function logout(expired=false){if(sessionTimer){clearInterval(sessionTimer);sessionTimer=null}localStorage.removeItem(SESSION_KEY);localStorage.removeItem(LOGIN_NAME_KEY);loginUsername="";let {error}=await db.auth.signOut({scope:"local"});if(error){toast("Sign-out failed: "+error.message);return}showLogin();if(expired)$("#login-msg").textContent="Your 12-hour session has expired. Please sign in again.";else toast("Signed out successfully")}
function startSessionExpiry(){if(sessionTimer)clearInterval(sessionTimer);sessionTimer=setInterval(()=>{const started=Number(localStorage.getItem(SESSION_KEY)||0);if(!started||Date.now()-started>=SESSION_MAX_AGE)logout(true)},30000)}
function checkSessionAge(){const started=Number(localStorage.getItem(SESSION_KEY)||0);if(!started||Date.now()-started>=SESSION_MAX_AGE){logout(true);return false}startSessionExpiry();return true}
async function addMain(){let name=prompt("Enter a new main category name:");if(!name||!name.trim())return;name=name.trim();if(mains().some(c=>c.name===name)){toast("Main category already exists");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:null,sort_order:mains().length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Main category added")}
async function addSub(parentId){let name=prompt("Enter a subcategory name:");if(!name||!name.trim())return;name=name.trim();if(subsOf(parentId).some(c=>c.name===name)){toast("Subcategory already exists");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:parentId,sort_order:subsOf(parentId).length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Subcategory added")}
async function renameCategory(id){let c=categoryById(id);if(!c)return;let name=prompt("Enter a new category name:",c.name);if(!name||!name.trim()||name.trim()===c.name)return;name=name.trim();let duplicate=categories.some(x=>x.parent_id===c.parent_id&&x.name===name);if(duplicate){toast("A category with this name already exists at this level");return}const old=c.name;let {error}=await db.from("notebook_categories").update({name}).eq("id",id);if(error){toast("Rename failed: "+error.message);return}if(!c.parent_id){let r=await db.from("personal_notes").update({category:name}).eq("category",old);if(r.error){toast("Category renamed, but notes could not be updated: "+r.error.message);return}}else{let r=await db.from("personal_notes").update({subcategory:name}).eq("subcategory",old).eq("category",mains().find(m=>m.id===c.parent_id)?.name);if(r.error){toast("Subcategory renamed, but notes could not be updated: "+r.error.message);return}}await load();toast("Category renamed")}
async function deleteCategory(id){let c=categoryById(id);if(!c)return;if(!confirm(c.parent_id?"Delete this subcategory? Notes will be kept, but their subcategory will be cleared.":"Delete this main category? First delete its subcategories and move its notes to another category."))return;
 if(!c.parent_id){if(subsOf(id).length){toast("Please delete or move this main category’s subcategories first");return}if(notes.some(n=>n.category===c.name)){toast("This category still has notes. Move them to another category first");return}}
 else {let main=mains().find(m=>m.id===c.parent_id);let r=await db.from("personal_notes").update({subcategory:""}).eq("category",main?.name).eq("subcategory",c.name);if(r.error){toast("Could not update notes: "+r.error.message);return}}
 let {error}=await db.from("notebook_categories").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}await load();toast("Category deleted")}
function downloadFile(name,type,content){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function exportJSON(){if(notes.some(n=>typeof n.title!=="string"||typeof n.content!=="string")){toast("Export failed: invalid note data.");return}const payload={format:"my-english-notebook",version:1,exported_at:new Date().toISOString(),categories:categories.map(c=>({name:c.name,parent:categoryById(c.parent_id)?.name||null,sort_order:c.sort_order})),notes:notes.map(n=>({category:n.category,subcategory:n.subcategory,title:n.title,content:n.content,created_at:n.created_at,updated_at:n.updated_at}))};downloadFile("my-english-notebook-backup.json","application/json;charset=utf-8",JSON.stringify(payload,null,2));toast("JSON backup exported")}
function csvCell(v){return '"'+String(v??"").replace(/"/g,'""')+'"'}
function exportCSV(){if(notes.some(n=>typeof n.title!=="string"||typeof n.content!=="string")){toast("Export failed: invalid note data.");return}const rows=[["category","subcategory","title","content","created_at","updated_at"],...notes.map(n=>[n.category,n.subcategory,n.title,n.content,n.created_at,n.updated_at])];downloadFile("my-english-notes.csv","text/csv;charset=utf-8","\uFEFF"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n"));toast("CSV exported")}
function parseCSV(text){let rows=[],row=[],cell="",quoted=false,closed=false;for(let i=0;i<text.length;i++){const ch=text[i],next=text[i+1];if(quoted){if(ch==='"'&&next==='"'){cell+='"';i++}else if(ch==='"'){quoted=false;closed=true}else cell+=ch}else if(ch==='"'){if(cell.length||closed)throw Error("Invalid CSV quote placement.");quoted=true}else if(ch===","){row.push(cell);cell="";closed=false}else if(ch==="\n"||ch==="\r"){if(ch==="\r"&&next==="\n")continue;row.push(cell);rows.push(row);row=[];cell="";closed=false}else{if(closed&&ch.trim())throw Error("Unexpected text after quoted CSV field.");cell+=ch}}if(quoted)throw Error("CSV has an unclosed quoted field.");if(cell.length||row.length){row.push(cell);rows.push(row)}return rows}
async function importFile(file){
 try{const raw=await file.text();let rows=[],parsed=null;
  if(file.name.toLowerCase().endsWith(".json")){parsed=JSON.parse(raw);if(!Array.isArray(parsed)&&(!parsed||parsed.format!=="my-english-notebook"||!Array.isArray(parsed.notes)))throw Error("Unsupported JSON backup format.");rows=Array.isArray(parsed)?parsed:parsed.notes;if(parsed.categories!==undefined&&!Array.isArray(parsed.categories))throw Error("Invalid categories array in JSON backup.");}
  else {let matrix=parseCSV(raw.replace(/^\uFEFF/,""));if(!matrix.length)throw Error("The CSV file is empty");let heads=matrix.shift().map(x=>x.trim().toLowerCase());if(!["title","content"].every(k=>heads.includes(k)))throw Error("CSV must include title and content columns.");rows=matrix.filter(r=>r.some(x=>x.trim())).map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]??""])));}
   if(!rows.length)throw Error("No notes to import");if(rows.length>5000)throw Error("Import is limited to 5,000 records at a time.");const invalid=rows.filter(n=>!n||typeof n.title!=="string"||typeof n.content!=="string"||!n.title.trim()||!n.content.trim()||n.title.length>180||n.content.length>200000);if(invalid.length)throw Error(invalid.length+" record(s) have missing or invalid title/content. Please correct the file and try again.");const valid=rows;
  if(!confirm("The file contains "+rows.length+" records, of which "+valid.length+" records match the expected format. Importing adds notes and will not overwrite existing notes. Continue?"))return;
  if(parsed&&Array.isArray(parsed.categories)){for(const item of parsed.categories.filter(x=>x&&!x.parent)){if(typeof item.name!=="string"||!item.name.trim())throw Error("Invalid main category.");if(!mains().some(c=>c.name===item.name)){const ins=await db.from("notebook_categories").insert({user_id:user.id,name:item.name.trim(),parent_id:null,sort_order:Number(item.sort_order)||0});if(ins.error)throw ins.error;await loadCategories()}}for(const item of parsed.categories.filter(x=>x&&x.parent)){if(typeof item.name!=="string"||typeof item.parent!=="string"||!item.name.trim())throw Error("Invalid subcategory.");const parent=mains().find(c=>c.name===item.parent);if(parent&&!subsOf(parent.id).some(c=>c.name===item.name)){const ins=await db.from("notebook_categories").insert({user_id:user.id,name:item.name.trim(),parent_id:parent.id,sort_order:Number(item.sort_order)||0});if(ins.error)throw ins.error;await loadCategories()}}}
   const mainNames=mains().map(c=>c.name),batch=valid.map(n=>({user_id:user.id,category:mainNames.includes(n.category)?n.category:mainNames[0],subcategory:(subsOf(mains().find(c=>c.name===(mainNames.includes(n.category)?n.category:mainNames[0]))?.id).some(s=>s.name===String(n.subcategory||""))?String(n.subcategory||""):""),title:String(n.title).trim(),content:String(n.content),created_at:n.created_at||new Date().toISOString(),updated_at:new Date().toISOString()}));
  const {error}=await db.from("personal_notes").insert(batch);if(error)throw error;await load();toast("Successfully imported "+batch.length+" notes");
 }catch(e){toast("Import failed: "+e.message)}finally{$("#import-file").value=""}
}
async function init(){
 let c=window.APP_CONFIG||{};if(!c.SUPABASE_URL||!c.SUPABASE_ANON_KEY){$("#login-msg").textContent="Supabase is not configured. Please check config.js.";return}
 let hp=new URLSearchParams(location.hash.replace(/^#/,"")),qp=new URLSearchParams(location.search),recovery=hp.get("type")==="recovery"||qp.get("type")==="recovery";
 db=window.supabase.createClient(c.SUPABASE_URL,c.SUPABASE_ANON_KEY);
 db.auth.onAuthStateChange((event,session)=>{if(event==="PASSWORD_RECOVERY"){showRecovery();return}if(recovery&&session){showRecovery();return}if(!session&&event==="SIGNED_OUT"){if(sessionTimer){clearInterval(sessionTimer);sessionTimer=null}localStorage.removeItem(SESSION_KEY);localStorage.removeItem(LOGIN_NAME_KEY);loginUsername="";showLogin()}});
 let {data,error}=await db.auth.getSession();if(error){$("#login-msg").textContent="Unable to read sign-in status: "+error.message;return}if(recovery){showRecovery();return}
 if(data.session){if(!checkSessionAge())return;loginUsername=localStorage.getItem(LOGIN_NAME_KEY)||"";user=data.session.user;showApp();try{await load()}catch(err){toast("Unable to load data: "+err.message)}}
}
$("#login-form").addEventListener("submit",handleLogin);$("#recovery-form").addEventListener("submit",updatePassword);$("#reader-category").onchange=()=>{$("#reader-subcategory").value="";renderReader()};$("#reader-subcategory").onchange=renderReader;$("#reader-search").oninput=renderReader;$("#notes-search").oninput=renderNotes;
$("#forgot").onclick=async()=>{let email=prompt("Enter the email address registered with Supabase to receive a password reset link:");if(!email||!email.trim())return;let {error}=await db.auth.resetPasswordForEmail(email.trim(),{redirectTo:location.origin+location.pathname});$("#login-msg").textContent=error?"Failed to send: "+error.message:"If this email is registered, a password reset link will be sent."};
$("#logout").onclick=()=>logout(false);$("#add-note").onclick=()=>openEditor();


document.body.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.editorMode){setEditorMode(b.dataset.editorMode)}if(b.dataset.mdAction)applyMarkdownAction(b.dataset.mdAction)});$("#editor").addEventListener("submit",saveNote);$("#close-editor").onclick=$("#cancel-editor").onclick=()=>$("#modal").hidden=true;
$("#category-filter").onchange=()=>{renderFilters();renderNotes()};$("#subcategory-filter").onchange=renderNotes;
document.querySelectorAll("nav [data-view]").forEach(b=>b.onclick=()=>{view(b.dataset.view);$("#mobile-menu").classList.remove("open");$("#mobile-menu-toggle").setAttribute("aria-expanded","false")});
$("#mobile-menu-toggle").onclick=()=>{const open=$("#mobile-menu").classList.toggle("open");$("#mobile-menu-toggle").setAttribute("aria-expanded",String(open))};
const headerControls=document.querySelector(".header-right"),menuAccount=$("#menu-account-tools"),navigation=$("#app-navigation"),mobileMenu=$("#mobile-menu"),fontControls=$("#font-size-controls"),fontMenu=$("#menu-font-size-tools"),menuTools=document.querySelector(".menu-tools"),header=document.querySelector("header");const moveHeaderControls=()=>{const mobile=window.matchMedia("(max-width: 640px)").matches;if(mobile){if(navigation.parentElement!==mobileMenu)mobileMenu.insertBefore(navigation,mobileMenu.firstChild);if(menuTools.parentElement!==mobileMenu)mobileMenu.appendChild(menuTools);if(headerControls.parentElement!==menuAccount)menuAccount.appendChild(headerControls);if(fontControls.parentElement!==fontMenu)fontMenu.appendChild(fontControls)}else{if(navigation.parentElement!==header)header.insertBefore(navigation,menuTools);if(menuTools.parentElement!==header)header.insertBefore(menuTools,fontControls);if(fontControls.parentElement!==header)header.insertBefore(fontControls,headerControls);if(headerControls.parentElement!==header)header.appendChild(headerControls)}};moveHeaderControls();window.addEventListener("resize",moveHeaderControls);
const FONT_SIZES={small:0.9,medium:1,large:1.15,xxlarge:1.3};function applyFontSize(size){const key=FONT_SIZES[size]?size:"medium";document.documentElement.style.setProperty("--font-scale",FONT_SIZES[key]);localStorage.setItem("notebook_font_size",key);document.querySelectorAll("[data-font-size]").forEach(b=>b.classList.toggle("selected",b.dataset.fontSize===key))}document.querySelectorAll("[data-font-size]").forEach(b=>b.addEventListener("click",()=>applyFontSize(b.dataset.fontSize)));applyFontSize(localStorage.getItem("notebook_font_size")||"medium");
document.querySelectorAll("[data-palette]").forEach(b=>b.addEventListener("click",()=>applyNotebookPalette(b.dataset.palette)));
$("#add-main").onclick=addMain;$("#export-json").onclick=exportJSON;$("#export-csv").onclick=exportCSV;$("#import-trigger").onclick=()=>$("#import-file").click();$("#import-file").onchange=e=>{if(e.target.files[0])importFile(e.target.files[0])};
 document.body.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;for(const [attr,fn] of [["data-edit",openEditor],["data-delete",deleteNote],["data-add-sub",addSub],["data-rename-main",renameCategory],["data-delete-main",deleteCategory]])if(b.hasAttribute(attr)){fn(b.getAttribute(attr));return}for(const [attr,fn] of [["data-rename-selected-sub",renameCategory],["data-delete-selected-sub",deleteCategory]])if(b.hasAttribute(attr)){const select=document.querySelector('[data-sub-select="'+b.getAttribute(attr)+'"]');if(!select||!select.value){toast("Please select a subcategory first.");return}fn(select.value);return}});
applyNotebookPalette(localStorage.getItem("notebook_palette")||"neutral");
initLanguage();
init().catch(error=>{const message=$("#login-msg");if(message)message.textContent="Notebook could not initialize: "+(error?.message||String(error));});