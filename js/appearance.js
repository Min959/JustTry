/** 外觀設定：四種主題、四種文字色與字級控制。 */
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
 const savedTextColor=localStorage.getItem("notebook_text_color");if(savedTextColor)applyTextColor(savedTextColor,false);
}
const NOTEBOOK_TEXT_COLORS={white:"#F5F5F5",blue:"#A8C7E8",mint:"#B7D7C0",cream:"#E8DCC8"};
function applyTextColor(key,save=true){
 const color=NOTEBOOK_TEXT_COLORS[key];if(!color)return;
 document.documentElement.style.setProperty("--text",color);
 document.documentElement.style.setProperty("--reader-text",color);
 document.documentElement.style.setProperty("--note-editor-text",color);
 if(save)localStorage.setItem("notebook_text_color",key);
 document.querySelectorAll("[data-text-color]").forEach(b=>b.classList.toggle("selected",b.dataset.textColor===key));
}

/** 初始化外觀控制：字級、主題色與內文文字色。 */
export function initAppearance(){
  const FONT_SIZES={medium:1,large:1.2,xxlarge:1.35};
  function applyFontSize(size){
    const key=FONT_SIZES[size]?size:"medium";
    document.documentElement.style.setProperty("--font-scale",FONT_SIZES[key]);
    localStorage.setItem("notebook_font_size",key);
    document.querySelectorAll("[data-font-size]").forEach(b=>b.classList.toggle("selected",b.dataset.fontSize===key));
  }
  document.querySelectorAll("[data-font-size]").forEach(b=>b.addEventListener("click",()=>applyFontSize(b.dataset.fontSize)));
  applyFontSize(localStorage.getItem("notebook_font_size")||"medium");
  document.querySelectorAll("[data-palette]").forEach(b=>b.addEventListener("click",()=>applyNotebookPalette(b.dataset.palette)));
  document.querySelectorAll("[data-text-color]").forEach(b=>b.addEventListener("click",()=>applyTextColor(b.dataset.textColor)));
  applyNotebookPalette(localStorage.getItem("notebook_palette")||"neutral");
  const saved=localStorage.getItem("notebook_text_color");
  applyTextColor(NOTEBOOK_TEXT_COLORS[saved]?saved:"white",false);
}
