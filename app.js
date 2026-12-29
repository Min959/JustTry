const $=s=>document.querySelector(s);
const SESSION_MAX_AGE=12*60*60*1000;
const SESSION_KEY="men_session_started_at";
let sessionTimer=null;
const DEFAULT_CATEGORIES=["Daily Life","Work & Career","Travel & Situations","Learning & Reflection"];
const RELEASES=[{version:"2.2.0",date:"2026-12-28",title:"自訂英文帳號登入安全架構",items:["新增透過 Supabase Edge Function 的自訂英文帳號登入。","帳號與 Email 對照資料只存放在 Supabase 私有 schema，不公開給瀏覽器。","登入仍由 Supabase Auth 驗證原有密碼，並沿用既有筆記與 RLS 權限。","忘記密碼時改以註冊 Email 寄送重設連結。"]},{version:"2.1.0",date:"2026-12-27",title:"分類管理與手機體驗更新",items:["移除筆記標籤欄位與相關介面。","新增Main Category、Subcategory管理頁面，分類同步儲存於 Supabase。","筆記Edit改用連動下拉選單選擇Main Category與Subcategory。","筆記統計新增 JSON／CSV 匯入與匯出。","優化手機版導覽列、筆記卡片、表單與Edit視窗。"]},{version:"2.0.0",date:"2026-12-27",title:"人筆記架構改版",items:["整合為單一人筆記空間，提供四Main Category與自訂Subcategory。","New Note統計頁與 Release Note 版本紀錄。","移除單字測驗與學習統計。"]},{version:"1.0.0",date:"2026-12-21",title:"私人英文學習網站初版",items:["建立 Email／密碼登入與密碼重設流程。"]}];
let db,user,notes=[],categories=[],editingId=null,loginUsername="";
const LOGIN_NAME_KEY="men_login_username";
function esc(v=""){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2600)}
function clearLogin(){["username","email","password","new-password","confirm-password"].forEach(id=>{const e=$("#"+id);if(e)e.value=""});$("#recovery-msg").textContent="";$("#login-msg").textContent="";$("#recovery-form").hidden=true;$("#login-form").hidden=false;$("#forgot").hidden=false}
function showLogin(){$("#app").hidden=true;$("#login").hidden=false;clearLogin();user=null}
function showApp(){$("#login").hidden=true;$("#app").hidden=false;$("#who").textContent=loginUsername||user?.email||""}
function categoryById(id){return categories.find(c=>c.id===id)}
async function loadCategories(){
 let {data,error}=await db.from("notebook_categories").select("*").order("sort_order").order("name");
 if(error)throw error;
 categories=data||[];
 if(!categories.some(c=>!c.parent_id)){
  const rows=DEFAULT_CATEGORIES.map((name,i)=>({user_id:user.id,name,parent_id:null,sort_order:i}));
  const ins=await db.from("notebook_categories").insert(rows);
  if(ins.error)throw ins.error;
  const again=await db.from("notebook_categories").select("*").order("sort_order").order("name");
  if(again.error)throw again.error;
  categories=again.data||[];
 }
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
 renderFilters();const q=$("#search").value.trim().toLowerCase(),cat=$("#category-filter").value,sub=$("#subcategory-filter").value;
 const arr=notes.filter(n=>(!cat||n.category===cat)&&(!sub||n.subcategory===sub)&&(!q||[n.title,n.content,n.category,n.subcategory].join(" ").toLowerCase().includes(q)));
 $("#notes-list").innerHTML=arr.map(n=>'<article class="note-card"><div class="note-meta"><span class="tag">'+esc(n.category||"Uncategorized")+'</span>'+(n.subcategory?'<span class="tag">'+esc(n.subcategory)+'</span>':"")+'<span>'+new Date(n.updated_at||n.created_at).toLocaleDateString("en-US")+'</span></div><h3>'+esc(n.title)+'</h3><p>'+esc(n.content)+'</p><div class="note-actions"><button class="mini" data-edit="'+n.id+'">Edit</button><button class="mini danger" data-delete="'+n.id+'">Delete</button></div></article>').join("")||'<p class="muted empty">No notes yet. Select “New Note” to get started.</p>';
}
function stat(a,b,c){return '<div class="stat"><span>'+a+'</span><strong>'+b+'</strong><small>'+c+'</small></div>'}
function renderStats(){
 let total=notes.length,used=new Set(notes.map(n=>n.subcategory).filter(Boolean)).size,today=notes.filter(n=>new Date(n.updated_at||n.created_at).toDateString()===new Date().toDateString()).length;
 $("#stats-summary").innerHTML=stat("Total Notes",total,"notes")+stat("Subcategories",categories.filter(c=>c.parent_id).length,"")+stat("Updated Today",today,"notes")+stat("Main Category",mains().length,"");
 $("#category-stats").innerHTML=mains().map(c=>{let a=notes.filter(n=>n.category===c.name);return '<div class="category-card"><strong>'+esc(c.name)+'</strong><span>'+a.length+' notes筆記 · '+subsOf(c.id).length+' Subcategory</span></div>'}).join("");
 const recent=[...notes].sort((a,b)=>new Date(b.updated_at||b.created_at)-new Date(a.updated_at||a.created_at)).slice(0,8);
 $("#recent-notes").innerHTML=recent.map(n=>'<p><b>'+esc(n.title)+'</b><span class="muted recent-meta">'+esc(n.category)+' / '+esc(n.subcategory||"No subcategory")+' · '+new Date(n.updated_at||n.created_at).toLocaleDateString("en-US")+'</span></p>').join("")||'<p class="muted">No notes yet.</p>';
}
function renderRelease(){$("#release-list").innerHTML=RELEASES.map(r=>'<article class="release-item"><h3>Version '+esc(r.version)+' — '+esc(r.title)+'</h3><small>'+esc(r.date)+'</small><ul>'+r.items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></article>').join("")}
function renderCategories(){
 $("#category-manager").innerHTML=mains().map(main=>'<article class="category-manage-card"><div class="manage-head"><div><span class="eyebrow">Main Category</span><h3>'+esc(main.name)+'</h3></div><div class="manage-actions"><button class="mini" data-rename-main="'+main.id+'">Rename</button><button class="mini danger" data-delete-main="'+main.id+'">Delete</button></div></div><div class="sub-list">'+(subsOf(main.id).map(s=>'<div class="sub-row"><span>'+esc(s.name)+'</span><div><button class="mini" data-rename-sub="'+s.id+'">修改</button><button class="mini danger" data-delete-sub="'+s.id+'">Delete</button></div></div>').join("")||'<p class="muted">No subcategories yet</p>')+'</div><button class="btn outline add-sub" data-add-sub="'+main.id+'">＋ Add Subcategory</button></article>').join("");
}
function view(id){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("active",e.id===id));document.querySelectorAll("nav [data-view]").forEach(e=>e.classList.toggle("active",e.dataset.view===id));if(id==="statistics")renderStats();if(id==="categories")renderCategories();if(id==="release")renderRelease()}
async function load(){await loadCategories();let {data,error}=await db.from("personal_notes").select("*").order("updated_at",{ascending:false});if(error)throw error;notes=data||[];renderNotes();renderStats();renderCategories();renderRelease()}
function fillSubSelect(mainId,selected=""){
 const el=$("#field-subcategory");const subs=subsOf(mainId);
 el.innerHTML='<option value="">No Subcategory</option>'+subs.map(s=>'<option value="'+esc(s.name)+'">'+esc(s.name)+'</option>').join("");
 el.value=subs.some(s=>s.name===selected)?selected:"";
}
function openEditor(id=null){
 editingId=id;let n=notes.find(x=>x.id===id)||{};
 $("#modal-title").textContent=id?"Edit筆記":"New Note";
 const main=mains().find(c=>c.name===(n.category||""))||mains()[0];
 $("#fields").innerHTML='<label>Main Category<select id="field-category" name="category" required>'+mains().map(c=>'<option value="'+esc(c.name)+'" '+(main&&c.id===main.id?"selected":"")+'>'+esc(c.name)+'</option>').join("")+'</select></label><label>Subcategory<select id="field-subcategory" name="subcategory"></select></label><label>Note Title<input name="title" required maxlength="180" value="'+esc(n.title||"")+'" placeholder="為這notes筆記取標題"></label><label>Note Content<textarea name="content" required placeholder="Write your notes, examples, ideas, or anything you want to remember…">'+esc(n.content||"")+'</textarea></label>';
 fillSubSelect(main?.id,n.subcategory||"");
 $("#field-category").onchange=()=>{const c=mains().find(x=>x.name===$("#field-category").value);fillSubSelect(c?.id,"")};
 $("#modal").hidden=false;
}
async function saveNote(e){
 e.preventDefault();let data=Object.fromEntries(new FormData(e.target));data.updated_at=new Date().toISOString();data.tags="";
 let q=editingId?db.from("personal_notes").update(data).eq("id",editingId):db.from("personal_notes").insert({...data,user_id:user.id});
 let {error}=await q;if(error){toast("Save failed: "+error.message);return}
 $("#modal").hidden=true;await load();toast("Note saved");
}
async function deleteNote(id){if(!confirm("確定Delete這notes筆記？Delete後無法復原。"))return;let {error}=await db.from("personal_notes").delete().eq("id",id);if(error){toast("Delete失敗："+error.message);return}await load();toast("筆記已Delete")}
async function login(e){e.preventDefault();$("#login-msg").textContent="";const username=$("#username").value.trim().toLowerCase(),password=$("#password").value;let sessionData;
 if(username.includes("@")){const {data,error}=await db.auth.signInWithPassword({email:username,password});if(error){$("#login-msg").textContent="Login failed. Please check your username and password.";return}sessionData=data}
 else {if(!/^[a-z][a-z0-9._-]{2,31}$/.test(username)){$("#login-msg").textContent="帳號需為 3–32 英文字母、數字或 . _ -，且以英文字母開頭。";return}const {data,error}=await db.functions.invoke("login-with-username",{body:{username,password}});if(error||!data?.access_token||!data?.refresh_token){$("#login-msg").textContent="Login failed. Check your username and password, or confirm that username login is deployed.";return}const {data:result,error:setError}=await db.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});if(setError||!result.session){$("#login-msg").textContent="Login failed. Please try again.";return}sessionData=result}
 localStorage.setItem(SESSION_KEY,String(Date.now()));loginUsername=username.includes("@")?"":username;if(loginUsername)localStorage.setItem(LOGIN_NAME_KEY,loginUsername);else localStorage.removeItem(LOGIN_NAME_KEY);user=sessionData.user||sessionData.session?.user;$("#password").value="";showApp();startSessionExpiry();try{await load()}catch(err){toast("Unable to load data: "+err.message)}}
function showRecovery(){$("#app").hidden=true;$("#login").hidden=false;$("#login-form").hidden=true;$("#forgot").hidden=true;$("#recovery-form").hidden=false;$("#login-msg").textContent="";$("#new-password").focus()}
async function updatePassword(e){e.preventDefault();let p=$("#new-password").value,p2=$("#confirm-password").value;if(p.length<6){$("#recovery-msg").textContent="密碼至少需要 6 字元。";return}if(p!==p2){$("#recovery-msg").textContent="The passwords do not match.";return}let {error}=await db.auth.updateUser({password:p});if(error){$("#recovery-msg").textContent="Update failed: "+error.message;return}await db.auth.signOut({scope:"local"});clearLogin();$("#login-msg").textContent="Password updated. Please sign in with your new password."}
async function logout(expired=false){if(sessionTimer){clearInterval(sessionTimer);sessionTimer=null}localStorage.removeItem(SESSION_KEY);localStorage.removeItem(LOGIN_NAME_KEY);loginUsername="";let {error}=await db.auth.signOut({scope:"local"});if(error){toast("Sign-out failed: "+error.message);return}showLogin();if(expired)$("#login-msg").textContent="Your 12-hour session has expired. Please sign in again.";else toast("Signed out successfully")}
function startSessionExpiry(){if(sessionTimer)clearInterval(sessionTimer);sessionTimer=setInterval(()=>{const started=Number(localStorage.getItem(SESSION_KEY)||0);if(started&&Date.now()-started>=SESSION_MAX_AGE)logout(true)},30000)}
function checkSessionAge(){let started=Number(localStorage.getItem(SESSION_KEY)||0);if(!started){started=Date.now();localStorage.setItem(SESSION_KEY,String(started))}if(Date.now()-started>=SESSION_MAX_AGE){logout(true);return false}startSessionExpiry();return true}
async function addMain(){let name=prompt("請輸入新的Main Category名稱：");if(!name||!name.trim())return;name=name.trim();if(mains().some(c=>c.name===name)){toast("Main Category已存在");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:null,sort_order:mains().length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Main Category已新增")}
async function addSub(parentId){let name=prompt("請輸入Subcategory名稱：");if(!name||!name.trim())return;name=name.trim();if(subsOf(parentId).some(c=>c.name===name)){toast("Subcategory已存在");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:parentId,sort_order:subsOf(parentId).length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Subcategory已新增")}
async function renameCategory(id){let c=categoryById(id);if(!c)return;let name=prompt("Enter a new category name:",c.name);if(!name||!name.trim()||name.trim()===c.name)return;name=name.trim();let duplicate=categories.some(x=>x.parent_id===c.parent_id&&x.name===name);if(duplicate){toast("A category with this name already exists at this level");return}const old=c.name;let {error}=await db.from("notebook_categories").update({name}).eq("id",id);if(error){toast("Rename failed: "+error.message);return}if(!c.parent_id){let r=await db.from("personal_notes").update({category:name}).eq("category",old);if(r.error){toast("分類已改名，但筆記Update failed: "+r.error.message);return}}else{let r=await db.from("personal_notes").update({subcategory:name}).eq("subcategory",old).eq("category",mains().find(m=>m.id===c.parent_id)?.name);if(r.error){toast("Subcategory已改名，但筆記Update failed: "+r.error.message);return}}await load();toast("Category renamed")}
async function deleteCategory(id){let c=categoryById(id);if(!c)return;if(!confirm(c.parent_id?"確定Delete這Subcategory？相關筆記會保留，但Subcategory欄位將清空。":"確定Delete這Main Category？必須先Delete其Subcategory，且相關筆記需先移到其他分類。"))return;
 if(!c.parent_id){if(subsOf(id).length){toast("請先Delete或移動此Main Category底下的Subcategory");return}if(notes.some(n=>n.category===c.name)){toast("This category still has notes. Move them to another category first");return}}
 else {let main=mains().find(m=>m.id===c.parent_id);let r=await db.from("personal_notes").update({subcategory:""}).eq("category",main?.name).eq("subcategory",c.name);if(r.error){toast("Could not update notes: "+r.error.message);return}}
 let {error}=await db.from("notebook_categories").delete().eq("id",id);if(error){toast("Delete失敗："+error.message);return}await load();toast("分類已Delete")}
function downloadFile(name,type,content){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
function exportJSON(){const payload={format:"my-english-notebook",version:1,exported_at:new Date().toISOString(),categories:categories.map(c=>({name:c.name,parent:categoryById(c.parent_id)?.name||null,sort_order:c.sort_order})),notes:notes.map(n=>({category:n.category,subcategory:n.subcategory,title:n.title,content:n.content,created_at:n.created_at,updated_at:n.updated_at}))};downloadFile("my-english-notebook-backup.json","application/json;charset=utf-8",JSON.stringify(payload,null,2));toast("JSON backup exported")}
function csvCell(v){return '"'+String(v??"").replace(/"/g,'""')+'"'}
function exportCSV(){const rows=[["category","subcategory","title","content","created_at","updated_at"],...notes.map(n=>[n.category,n.subcategory,n.title,n.content,n.created_at,n.updated_at])];downloadFile("my-english-notes.csv","text/csv;charset=utf-8","\uFEFF"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n"));toast("CSV exported")}
function parseCSV(text){let rows=[],row=[],cell="",quoted=false;for(let i=0;i<text.length;i++){let ch=text[i],next=text[i+1];if(quoted){if(ch==='"'&&next==='"'){cell+='"';i++}else if(ch==='"')quoted=false;else cell+=ch}else if(ch==='"')quoted=true;else if(ch===","){row.push(cell);cell=""}else if(ch==="\n"){row.push(cell);rows.push(row);row=[];cell=""}else if(ch!=="\r")cell+=ch}if(cell.length||row.length){row.push(cell);rows.push(row)}return rows}
async function importFile(file){
 try{const raw=await file.text();let rows=[];
  if(file.name.toLowerCase().endsWith(".json")){let parsed=JSON.parse(raw);rows=Array.isArray(parsed)?parsed:(parsed.notes||[]);if(parsed.categories&&Array.isArray(parsed.categories)){for(const item of parsed.categories.filter(x=>!x.parent)){if(!mains().some(c=>c.name===item.name)){const ins=await db.from("notebook_categories").insert({user_id:user.id,name:item.name,parent_id:null,sort_order:item.sort_order||0});if(ins.error)throw ins.error;await loadCategories()}}for(const item of parsed.categories.filter(x=>x.parent)){const parent=mains().find(c=>c.name===item.parent);if(parent&&!subsOf(parent.id).some(c=>c.name===item.name)){const ins=await db.from("notebook_categories").insert({user_id:user.id,name:item.name,parent_id:parent.id,sort_order:item.sort_order||0});if(ins.error)throw ins.error}}await loadCategories()}}
  else {let matrix=parseCSV(raw.replace(/^\uFEFF/,""));if(!matrix.length)throw Error("The CSV file is empty");let heads=matrix.shift().map(x=>x.trim().toLowerCase());rows=matrix.filter(r=>r.some(x=>x.trim())).map(r=>Object.fromEntries(heads.map((h,i)=>[h,r[i]??""])));}
  if(!rows.length)throw Error("No notes to import");
  const valid=rows.filter(n=>String(n.title||"").trim()&&String(n.content||"").trim());
  if(!valid.length)throw Error("No notes with both title and content were found");
  if(!confirm("The file contains "+rows.length+" records, of which "+valid.length+" 筆符合格式。匯入後會New Note，不會覆蓋現有資料。要繼續嗎？"))return;
  const mainNames=mains().map(c=>c.name),batch=valid.map(n=>({user_id:user.id,category:mainNames.includes(n.category)?n.category:mainNames[0],subcategory:String(n.subcategory||""),title:String(n.title).trim(),content:String(n.content),created_at:n.created_at||new Date().toISOString(),updated_at:new Date().toISOString()}));
  const {error}=await db.from("personal_notes").insert(batch);if(error)throw error;await load();toast("Successfully imported "+batch.length+" notes筆記");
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
$("#login-form").addEventListener("submit",login);$("#recovery-form").addEventListener("submit",updatePassword);
$("#forgot").onclick=async()=>{let email=prompt("請輸入註冊 Supabase 帳號時使用的 Email，以接收密碼重設連結：");if(!email||!email.trim())return;let {error}=await db.auth.resetPasswordForEmail(email.trim(),{redirectTo:location.origin+location.pathname});$("#login-msg").textContent=error?"Failed to send: "+error.message:"If this email is registered, a password reset link will be sent."};
$("#logout").onclick=()=>logout(false);$("#add-note").onclick=()=>openEditor();$("#editor").addEventListener("submit",saveNote);$("#close-editor").onclick=$("#cancel-editor").onclick=()=>$("#modal").hidden=true;
$("#search").oninput=renderNotes;$("#category-filter").onchange=()=>{renderFilters();renderNotes()};$("#subcategory-filter").onchange=renderNotes;
document.querySelectorAll("nav [data-view]").forEach(b=>b.onclick=()=>view(b.dataset.view));
$("#add-main").onclick=addMain;$("#export-json").onclick=exportJSON;$("#export-csv").onclick=exportCSV;$("#import-trigger").onclick=()=>$("#import-file").click();$("#import-file").onchange=e=>{if(e.target.files[0])importFile(e.target.files[0])};
document.body.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;for(const [attr,fn] of [["data-edit",openEditor],["data-delete",deleteNote],["data-add-sub",addSub],["data-rename-main",renameCategory],["data-rename-sub",renameCategory],["data-delete-main",deleteCategory],["data-delete-sub",deleteCategory]])if(b.hasAttribute(attr)){fn(b.getAttribute(attr));return}});
init();
