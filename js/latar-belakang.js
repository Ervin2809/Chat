(function(){
"use strict";
const $=id=>document.getElementById(id);
const menu=$("m-latar-bg"),dialog=$("dlg-latar-bg"),video=$("product-bg-video");
if(!menu||!dialog||!video)return;
const repos=["Ervin2809/Al","Ervin2809/Chat"];
const key="alxitter-product-background-v2";
let files=[],mode="photo",category="donghua",chosen=null;
const ext=p=>(p.split(".").pop()||"").toLowerCase();
const isPhoto=p=>["png","jpg","jpeg","webp","gif","avif"].includes(ext(p));
const isVideo=p=>["mp4","webm","mov","m4v"].includes(ext(p));
function categoryOf(p){
 const s=p.toLowerCase();
 if(/alam|nature|landscape|forest|sea/.test(s))return "alam";
 if(/anime/.test(s))return "anime";
 if(/donghua/.test(s))return "donghua";
 return "donghua";
}
function label(p){return p.split("/").pop().replace(/[-_]/g," ").replace(/\.[^.]+$/,"");}
function raw(repo,path){return "https://raw.githubusercontent.com/"+repo+"/main/"+path.split("/").map(encodeURIComponent).join("/");}
async function scan(){
 const all=[];
 await Promise.all(repos.map(async repo=>{
  try{
   const r=await fetch("https://api.github.com/repos/"+repo+"/git/trees/main?recursive=1",{headers:{Accept:"application/vnd.github+json"}});
   if(!r.ok)return;
   const j=await r.json();
   (j.tree||[]).forEach(x=>{if(x.type==="blob"&&(isPhoto(x.path)||isVideo(x.path)))all.push({repo,path:x.path,type:isVideo(x.path)?"video":"photo",category:categoryOf(x.path),url:raw(repo,x.path)});});
  }catch(_){}
 }));
 const seen=new Set();files=all.filter(x=>{const k=x.repo+"/"+x.path;if(seen.has(k))return false;seen.add(k);return true;});
 render();
}
function readSaved(){
 try{const x=JSON.parse(localStorage.getItem(key)||"null");if(x){mode=x.mode||"photo";category=x.category||"donghua";chosen=x.chosen||null;}}catch(_){}
}
function save(){try{localStorage.setItem(key,JSON.stringify({mode,category,chosen}));}catch(_){}apply();}
function apply(){
 const item=files.find(x=>x.repo+"/"+x.path===chosen);
 const active=mode==="video"&&item&&item.type==="video"||mode==="photo"&&item&&item.type==="photo";
 document.body.dataset.productBg=active?(mode==="video"?"video":"photo"):"photo";
 const pseudo=document.body;
 if(active&&mode==="photo")pseudo.style.setProperty("--product-bg-image","url('"+item.url+"')");
 else pseudo.style.removeProperty("--product-bg-image");
 if(active&&mode==="video"){
  if(video.src!==item.url){video.src=item.url;video.load();}
  video.play().catch(()=>{});
 }else{video.pause();video.removeAttribute("src");video.load();}
}
function render(){
 const host=$("bg-media-list");if(!host)return;
 host.innerHTML="";
 const list=files.filter(x=>mode==="photo"?x.type==="photo":x.type==="video"&&x.category===category);
 if(!list.length){host.textContent=mode==="photo"?"Belum ada foto di repo Al atau Chat.":"Belum ada video pada kategori ini.";return;}
 list.forEach(item=>{
  const b=document.createElement("button");b.type="button";b.className="bg-media"+(chosen===item.repo+"/"+item.path?" active":"");
  if(item.type==="photo"){const img=document.createElement("img");img.src=item.url;img.alt=label(item.path);b.append(img);}
  else{const icon=document.createElement("span");icon.textContent="▶";b.append(icon);}
  const name=document.createElement("small");name.textContent=label(item.path);b.append(name);
  b.addEventListener("click",()=>{chosen=item.repo+"/"+item.path;mode=item.type;category=item.category;save();render();const st=$("bg-status");if(st)st.textContent="Latar belakang berhasil dipilih untuk akun/perangkat ini.";});
  host.append(b);
 });
}
menu.addEventListener("click",()=>{dialog.showModal();render();});
$("bg-tutup")?.addEventListener("click",()=>dialog.close());
$("bg-foto")?.addEventListener("click",()=>{mode="photo";chosen=null;save();render();});
$("bg-video")?.addEventListener("click",()=>{mode="video";chosen=null;save();render();});
document.querySelectorAll("[data-bg-video]").forEach(b=>b.addEventListener("click",()=>{mode="video";category=b.dataset.bgVideo;chosen=null;render();}));
readSaved();scan();apply();
window.addEventListener("storage",e=>{if(e.key===key){readSaved();apply();}});
})();