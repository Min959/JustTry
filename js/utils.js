/** 共用工具：安全 HTML 跳脫、Markdown 呈現與逾時控制。 */
export function esc(v=""){return String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
export function renderMarkdown(value=""){const source=String(value||"");if(window.marked&&window.DOMPurify)return window.DOMPurify.sanitize(window.marked.parse(source,{breaks:true,gfm:true}));return esc(source).split(String.fromCharCode(10)).join("<br>");}

/** 對非同步操作設定逾時，並在操作完成後清除計時器。 */
export async function withTimeout(promise,ms,message){
  let timer;
  try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error(message)),ms);})]);}
  finally{clearTimeout(timer);}
}
