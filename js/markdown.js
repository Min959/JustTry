/** Markdown 編輯器模式與工具列操作。 */
import { renderMarkdown } from "./utils.js?v=1";
const $=selector=>document.querySelector(selector);
export function setEditorMode(mode){const input=$("#field-content"),preview=$("#field-content-preview");if(!input||!preview)return;const edit=mode==="edit";input.hidden=!edit;preview.hidden=edit;preview.innerHTML=renderMarkdown(input.value);document.querySelectorAll("[data-editor-mode]").forEach(b=>b.classList.toggle("active",b.dataset.editorMode===mode));}

export function applyMarkdownAction(action){const el=$("#field-content");if(!el)return;const s=el.selectionStart,e=el.selectionEnd,v=el.value,chosen=v.slice(s,e);let next=v,x=s,y=e;if(action==="url"){const label=chosen||"Link",snippet="["+label+"](http://xxxxx)";next=v.slice(0,s)+snippet+v.slice(e);x=s+1;y=s+1+label.length}else if(action==="heading"){const line=v.lastIndexOf("\n",s-1)+1;next=v.slice(0,line)+"# "+v.slice(line);x=s+2;y=e+2}else if(action==="bold"){next=v.slice(0,s)+"**"+chosen+"**"+v.slice(e);x=s+2;y=e+2}else if(action==="list"){if(s===e){const bullet="  - ";next=v.slice(0,s)+bullet+v.slice(e);x=y=s+bullet.length}else{const line=v.lastIndexOf("\n",s-1)+1,idx=v.indexOf("\n",e),stop=idx<0?v.length:idx,block=v.slice(line,stop),changed=block.split("\n").map(t=>t.trim()?"  - "+t:t).join("\n");next=v.slice(0,line)+changed+v.slice(stop);x=line;y=line+changed.length}}el.value=next;el.focus();el.setSelectionRange(x,y);el.dispatchEvent(new Event("input",{bubbles:true}))}


