/**
 * My English Notebook — application entry point.
 * Feature logic is split into focused ES modules; this file coordinates app state and events.
 */
import { esc, renderMarkdown, withTimeout } from "./utils.js?v=1";
import { initLanguage } from "./language.js?v=1";
import { setEditorMode, applyMarkdownAction } from "./markdown.js?v=1";
import { initAppearance } from "./appearance.js?v=1";
import { exportJSON as exportJSONFile, exportCSV as exportCSVFile, importFile as importNotebookFile } from "./data-transfer.js?v=1";


const $=s=>document.querySelector(s);

// 共用應用程式狀態與 Supabase 資料存取。
let db,user,notes=[],categories=[],editingId=null,loginUsername="";

const REMEMBER_USERNAME_KEY="notebook_remembered_username";
function toast(s){const e=$("#toast");e.textContent=s;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2600)}
function clearLogin(){["password","new-password","confirm-password"].forEach(id=>{const e=$("#"+id);if(e)e.value=""});const remembered=localStorage.getItem(REMEMBER_USERNAME_KEY)||"";$("#username").value=remembered;const remember=$("#remember-username");if(remember)remember.checked=!!remembered;$("#recovery-msg").textContent="";$("#login-msg").textContent="";$("#recovery-form").hidden=true;$("#login-form").hidden=false;$("#forgot").hidden=false}
function showLogin(){$("#app").hidden=true;$("#login").hidden=false;clearLogin();user=null}
function showApp(){$("#login").hidden=true;$("#app").hidden=false;$("#who").textContent=loginUsername||user?.email||""}
function categoryById(id){return categories.find(c=>c.id===id)}
async function loadCategories(){
 let {data,error}=await db.from("notebook_categories").select("*").order("sort_order").order("name");
 if(error)throw error;
 categories=data||[];
}

const SESSION_MAX_AGE=12*60*60*1000;
const SESSION_KEY="men_session_started_at";
const LOGIN_NAME_KEY="notebook_login_name";
let sessionTimer=null;
const DEFAULT_CATEGORIES=["Daily Life","Work & Career","Travel & Situations","Learning & Reflection"];
const RELEASES=[{version:"1.0",date:"2026-12-31",title:"Notebook — Initial Release",items:["Established the Notebook workspace for creating, organizing, and reading personal notes.","Added main categories and subcategories, Markdown formatting, and URL link insertion.","Added category breakdown and JSON / CSV import and export.","Added four appearance palettes, adjustable text sizes, and a responsive mobile menu.","Added private username sign-in and secure cloud storage through Supabase."]}];
// 分類查詢與各頁面畫面渲染。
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
function renderStats(){
 $("#category-stats").innerHTML=mains().map(c=>{let a=notes.filter(n=>n.category===c.name);return '<div class="category-card"><strong>'+esc(c.name)+'</strong><span>'+a.length+' notes · '+subsOf(c.id).length+' Subcategory</span></div>'}).join("");
}
function renderRelease(){$("#release-list").innerHTML=RELEASES.map(r=>'<article class="release-item"><h3>Version '+esc(r.version)+' — '+esc(r.title)+'</h3><small>'+esc(r.date)+'</small><ul>'+r.items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></article>').join("")}
function renderCategories(){
  $("#category-manager").innerHTML=mains().map(main=>{
   const subs=subsOf(main.id);
   return '<article class="category-manage-card"><div class="manage-head"><div><h3>'+esc(main.name)+'</h3><small class="muted">Subcategories ('+subs.length+')</small></div><div class="manage-actions"><button class="mini" data-rename-main="'+main.id+'">Edit</button><button class="mini danger" data-delete-main="'+main.id+'">Delete</button></div></div><div class="sub-manager"><select aria-label="Subcategory" data-sub-select="'+main.id+'"><option value="">Select a subcategory</option>'+subs.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join("")+'</select><div class="sub-manager-actions"><button class="mini" data-rename-selected-sub="'+main.id+'" '+(subs.length?"":"disabled")+'>Edit Subcategory</button><button class="mini danger" data-delete-selected-sub="'+main.id+'" '+(subs.length?"":"disabled")+'>Delete Subcategory</button></div></div><button class="btn outline add-sub" data-add-sub="'+main.id+'">＋ Add Subcategory</button></article>';
  }).join("")||'<p class="muted">No categories yet. Add a main category to get started.</p>';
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
function view(id){document.querySelectorAll(".view").forEach(e=>e.classList.toggle("active",e.id===id));document.querySelectorAll("nav [data-view]").forEach(e=>e.classList.toggle("active",e.dataset.view===id));if(id==="statistics")renderStats();if(id==="categories")renderCategories();if(id==="release")renderRelease();if(id==="reader")renderReader()}
async function load(){await loadCategories();let {data,error}=await db.from("personal_notes").select("*").order("updated_at",{ascending:false});if(error)throw error;notes=data||[];renderNotes();renderStats();renderCategories();renderRelease();renderReader()}
// 筆記編輯器與筆記 CRUD。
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
 $("#fields").innerHTML='<label>Main Category<select id="field-category" name="category" required>'+mains().map(c=>'<option value="'+esc(c.name)+'" '+(main&&c.id===main.id?"selected":"")+'>'+esc(c.name)+'</option>').join("")+'</select></label><label>Subcategory<select id="field-subcategory" name="subcategory"></select></label><input type="hidden" name="title" value="'+esc(n.title||"")+'"><label class="sr-only" for="field-content">Note content</label><textarea id="field-content" name="content" rows="9" required aria-label="Note content" placeholder="Write your notes here…">'+esc(n.content||"")+'</textarea>';
 fillSubSelect(main?.id,n.subcategory||"");
 const mainLabel=$("#fields label"),subLabel=mainLabel?.nextElementSibling;if(mainLabel&&subLabel){const group=document.createElement("div");group.className="editor-categories";mainLabel.before(group);group.append(mainLabel,subLabel)}
  $("#field-content").insertAdjacentHTML("beforebegin",'<div class="editor-toolbar"><div class="editor-mode"><button type="button" class="mini active" data-editor-mode="edit">Edit</button><button type="button" class="mini" data-editor-mode="preview">Preview</button></div><div class="markdown-actions"><button type="button" class="mini" data-md-action="heading">Heading #</button><button type="button" class="mini" data-md-action="list">List -</button><button type="button" class="mini" data-md-action="bold">Bold **</button><button type="button" class="mini" data-md-action="url">URL</button></div></div>');
  $("#field-content").insertAdjacentHTML("afterend",'<div id="field-content-preview" class="markdown-preview" hidden></div>');
  $("#field-content").addEventListener("input",()=>{if(!$("#field-content-preview").hidden)setEditorMode("preview")});
 $("#field-category").onchange=()=>{const c=mains().find(x=>x.name===$("#field-category").value);fillSubSelect(c?.id,"")};
 $("#modal").hidden=false;
  syncEditorViewport();
  requestAnimationFrame(()=>$("#fields").scrollTop=0);
}
function syncEditorViewport(){
 const vv=window.visualViewport;
 const height=vv?Math.round(vv.height):window.innerHeight;
 const offset=vv?Math.round(vv.offsetTop):0;
 document.documentElement.style.setProperty("--editor-viewport-height",height+"px");
 document.documentElement.style.setProperty("--editor-viewport-offset",offset+"px");
}
function closeEditor(){
 const active=document.activeElement;
 if(active&&typeof active.blur==="function")active.blur();
 $("#modal").hidden=true;
}
window.addEventListener("resize",syncEditorViewport);
if(window.visualViewport){
 window.visualViewport.addEventListener("resize",syncEditorViewport);
 window.visualViewport.addEventListener("scroll",syncEditorViewport);
}
document.addEventListener("focusin",e=>{
 if(!e.target.matches("#field-content,#field-category,#field-subcategory"))return;
 if($("#modal").hidden)return;
 syncEditorViewport();
 requestAnimationFrame(()=>{
  const scroller=$("#fields"),field=e.target;
  if(!scroller||!field)return;
  const fieldRect=field.getBoundingClientRect(),scrollRect=scroller.getBoundingClientRect();
  const keyboardInset=window.visualViewport?Math.max(0,window.innerHeight-window.visualViewport.height-window.visualViewport.offsetTop):0;
  const safeBottom=scrollRect.bottom-12;
  if(fieldRect.bottom>safeBottom)scroller.scrollTop+=fieldRect.bottom-safeBottom+12;
  else if(fieldRect.top<scrollRect.top+8)scroller.scrollTop-=scrollRect.top+8-fieldRect.top;
 });
});
async function saveNote(e){
 e.preventDefault();let data=Object.fromEntries(new FormData(e.target));data.title=String(data.title||"").trim().slice(0,180);data.updated_at=new Date().toISOString();data.tags="";
 let q=editingId?db.from("personal_notes").update(data).eq("id",editingId):db.from("personal_notes").insert({...data,user_id:user.id});
 let {error}=await q;if(error){toast("Save failed: "+error.message);return}
 closeEditor();await load();toast("Note saved");
}
async function deleteNote(id){if(!confirm("Delete this note? This action cannot be undone."))return;let {error}=await db.from("personal_notes").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}await load();toast("Note deleted")}
// 登入、密碼重設與 12 小時 Session 管理。
async function handleLogin(e){e.preventDefault();const button=$("#login-submit"),message=$("#login-msg"),original=button?.textContent||"Sign In";if(button){button.disabled=true;button.textContent="Signing in…"}message.textContent="Connecting…";try{if(!db)throw new Error("Login service is not ready. Please refresh the page.");await login(e)}catch(error){message.textContent="Login could not start: "+(error?.message||String(error))}finally{if(button){button.disabled=false;button.textContent=original}}}
async function login(e){e.preventDefault();const username=$("#username").value.trim().toLowerCase(),password=$("#password").value;const remember=$("#remember-username")?.checked;if(remember&&username)localStorage.setItem(REMEMBER_USERNAME_KEY,username);else localStorage.removeItem(REMEMBER_USERNAME_KEY);let sessionData;
 if(username.includes("@")){const {data,error}=await db.auth.signInWithPassword({email:username,password});if(error){$("#login-msg").textContent="Login failed. Please check your username and password.";return}sessionData=data}
 else {if(!/^[a-z][a-z0-9._-]{2,31}$/.test(username)){$("#login-msg").textContent="Username must be 3–32 characters, start with a letter, and contain only letters, numbers, periods, underscores, or hyphens.";return}const {data,error}=await withTimeout(db.functions.invoke("login-with-username",{body:{username,password}}),15000,"The login service timed out. Please try again.");if(error||!data?.access_token||!data?.refresh_token){let detail=error?.message||data?.error||"The login service did not return a session.";try{if(error?.context instanceof Response){const body=await error.context.clone().json();detail=body.msg||body.message||body.error||detail}}catch{}$("#login-msg").textContent="Login failed: "+detail;return}const {data:result,error:setError}=await db.auth.setSession({access_token:data.access_token,refresh_token:data.refresh_token});if(setError||!result.session){$("#login-msg").textContent="Login failed. Please try again.";return}sessionData=result}
 localStorage.setItem(SESSION_KEY,String(Date.now()));loginUsername=username.includes("@")?"":username;if(loginUsername)localStorage.setItem(LOGIN_NAME_KEY,loginUsername);else localStorage.removeItem(LOGIN_NAME_KEY);user=sessionData.user||sessionData.session?.user;$("#password").value="";showApp();startSessionExpiry();try{await load()}catch(err){toast("Unable to load data: "+err.message)}}
function showRecovery(){$("#app").hidden=true;$("#login").hidden=false;$("#login-form").hidden=true;$("#forgot").hidden=true;$("#recovery-form").hidden=false;$("#login-msg").textContent="";$("#new-password").focus()}
async function updatePassword(e){e.preventDefault();let p=$("#new-password").value,p2=$("#confirm-password").value;if(p.length<6){$("#recovery-msg").textContent="Password must be at least 6 characters.";return}if(p!==p2){$("#recovery-msg").textContent="The passwords do not match.";return}let {error}=await db.auth.updateUser({password:p});if(error){$("#recovery-msg").textContent="Update failed: "+error.message;return}await db.auth.signOut({scope:"local"});clearLogin();$("#login-msg").textContent="Password updated. Please sign in with your new password."}
async function logout(expired=false){
  // 先確認 Supabase 登出成功；失敗時保留 Session 監控與本機狀態。
  const {error}=await db.auth.signOut({scope:"local"});
  if(error){toast("Sign-out failed: "+error.message);return}
  if(sessionTimer){clearInterval(sessionTimer);sessionTimer=null}
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(LOGIN_NAME_KEY);
  loginUsername="";
  showLogin();
  if(expired)$("#login-msg").textContent="Your 12-hour session has expired. Please sign in again.";
  else toast("Signed out successfully");
}
function startSessionExpiry(){if(sessionTimer)clearInterval(sessionTimer);sessionTimer=setInterval(()=>{const started=Number(localStorage.getItem(SESSION_KEY)||0);if(!started||Date.now()-started>=SESSION_MAX_AGE)logout(true)},30000)}
function checkSessionAge(){const started=Number(localStorage.getItem(SESSION_KEY)||0);if(!started||Date.now()-started>=SESSION_MAX_AGE){logout(true);return false}startSessionExpiry();return true}
// 分類管理；重新命名失敗時嘗試回復分類名稱，避免資料不同步。
async function addMain(){let name=prompt("Enter a new main category name:");if(!name||!name.trim())return;name=name.trim();if(mains().some(c=>c.name===name)){toast("Main category already exists");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:null,sort_order:mains().length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Main category added")}
async function addSub(parentId){let name=prompt("Enter a subcategory name:");if(!name||!name.trim())return;name=name.trim();if(subsOf(parentId).some(c=>c.name===name)){toast("Subcategory already exists");return}let {error}=await db.from("notebook_categories").insert({user_id:user.id,name,parent_id:parentId,sort_order:subsOf(parentId).length+1});if(error){toast("Add failed: "+error.message);return}await load();toast("Subcategory added")}
async function renameCategory(id){
  const category=categoryById(id);
  if(!category)return;
  let name=prompt("Enter a new category name:",category.name);
  if(!name||!name.trim()||name.trim()===category.name)return;
  name=name.trim();
  if(categories.some(item=>item.parent_id===category.parent_id&&item.name===name)){
    toast("A category with this name already exists at this level");return;
  }
  const oldName=category.name;
  const {error}=await db.from("notebook_categories").update({name}).eq("id",id);
  if(error){toast("Rename failed: "+error.message);return;}
  const parentName=mains().find(item=>item.id===category.parent_id)?.name;
  const update=category.parent_id
    ? await db.from("personal_notes").update({subcategory:name}).eq("subcategory",oldName).eq("category",parentName)
    : await db.from("personal_notes").update({category:name}).eq("category",oldName);
  if(update.error){
    // 分類與筆記分開更新；筆記更新失敗時嘗試將分類名稱回復。
    const rollback=await db.from("notebook_categories").update({name:oldName}).eq("id",id);
    await load();
    if(rollback.error)toast("Notes could not be updated, and category rollback failed: "+rollback.error.message);
    else toast("Note update failed; the category rename was reverted: "+update.error.message);
    return;
  }
  await load();
  toast("Category renamed");
}
async function deleteCategory(id){let c=categoryById(id);if(!c)return;if(!confirm(c.parent_id?"Delete this subcategory? Notes will be kept, but their subcategory will be cleared.":"Delete this main category? First delete its subcategories and move its notes to another category."))return;
 if(!c.parent_id){if(subsOf(id).length){toast("Please delete or move this main category’s subcategories first");return}if(notes.some(n=>n.category===c.name)){toast("This category still has notes. Move them to another category first");return}}
 else {let main=mains().find(m=>m.id===c.parent_id);let r=await db.from("personal_notes").update({subcategory:""}).eq("category",main?.name).eq("subcategory",c.name);if(r.error){toast("Could not update notes: "+r.error.message);return}}
 let {error}=await db.from("notebook_categories").delete().eq("id",id);if(error){toast("Delete failed: "+error.message);return}await load();toast("Category deleted")}
// 初始化 Supabase、恢復登入狀態並綁定介面事件。
async function init(){
 const remembered=localStorage.getItem(REMEMBER_USERNAME_KEY)||"";$("#username").value=remembered;$("#remember-username").checked=!!remembered;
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


document.body.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.editorMode){setEditorMode(b.dataset.editorMode)}if(b.dataset.mdAction)applyMarkdownAction(b.dataset.mdAction)});$("#editor").addEventListener("submit",saveNote);$("#close-editor").onclick=$("#cancel-editor").onclick=closeEditor;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#modal").hidden)closeEditor()});
$("#category-filter").onchange=()=>{renderFilters();renderNotes()};$("#subcategory-filter").onchange=renderNotes;
document.querySelectorAll("nav [data-view]").forEach(b=>b.onclick=()=>{view(b.dataset.view);$("#mobile-menu").classList.remove("open");$("#mobile-menu-toggle").setAttribute("aria-expanded","false")});
$("#mobile-menu-toggle").onclick=()=>{const open=$("#mobile-menu").classList.toggle("open");$("#mobile-menu-toggle").setAttribute("aria-expanded",String(open))};
const headerControls=document.querySelector(".header-right"),menuAccount=$("#menu-account-tools"),navigation=$("#app-navigation"),mobileMenu=$("#mobile-menu"),fontControls=$("#font-size-controls"),fontMenu=$("#menu-font-size-tools"),menuTools=document.querySelector(".menu-tools"),header=document.querySelector("header");const moveHeaderControls=()=>{const mobile=window.matchMedia("(max-width: 640px)").matches;if(mobile){if(navigation.parentElement!==mobileMenu)mobileMenu.insertBefore(navigation,mobileMenu.firstChild);if(menuTools.parentElement!==mobileMenu)mobileMenu.appendChild(menuTools);if(headerControls.parentElement!==menuAccount)menuAccount.appendChild(headerControls);if(fontControls.parentElement!==fontMenu)fontMenu.appendChild(fontControls)}else{if(menuTools.parentElement!==header)header.appendChild(menuTools);if(navigation.parentElement!==header)header.insertBefore(navigation,menuTools);if(fontControls.parentElement!==header)header.insertBefore(fontControls,headerControls);if(headerControls.parentElement!==header)header.appendChild(headerControls)}};moveHeaderControls();window.addEventListener("resize",moveHeaderControls);

$("#add-main").onclick=addMain;$("#export-json").onclick=()=>exportJSONFile(notes,categories,categoryById,toast);$("#export-csv").onclick=()=>exportCSVFile(notes,toast);$("#import-trigger").onclick=()=>$("#import-file").click();$("#import-file").onchange=e=>{if(e.target.files[0])importNotebookFile(e.target.files[0],{db,user,mains,subsOf,load,loadCategories,toast})};
 document.body.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;for(const [attr,fn] of [["data-edit",openEditor],["data-delete",deleteNote],["data-add-sub",addSub],["data-rename-main",renameCategory],["data-delete-main",deleteCategory]])if(b.hasAttribute(attr)){fn(b.getAttribute(attr));return}for(const [attr,fn] of [["data-rename-selected-sub",renameCategory],["data-delete-selected-sub",deleteCategory]])if(b.hasAttribute(attr)){const select=document.querySelector('[data-sub-select="'+b.getAttribute(attr)+'"]');if(!select||!select.value){toast("Please select a subcategory first.");return}fn(select.value);return}});
initAppearance();
initLanguage();
init().catch(error=>{const message=$("#login-msg");if(message)message.textContent="Notebook could not initialize: "+(error?.message||String(error));});