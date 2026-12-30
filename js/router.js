// Router AL-STORE: URL produk unik /produk/<id>/<slug>/.
const RUTE = { katalog:"/produk", codes:"/codes", pesanan:"/pesanan", transaksi:"/transaksi", transfer:"/transfer", masuk:"/masuk", profil:"/profil", referral:"/referral", wallet:"/wallet", leaderboard:"/leaderboard", faq:"/faq", syarat:"/syarat-dan-ketentuan", garansi:"/garansi", privasi:"/privasi", broadcast:"/broadcast" };
const PRODUCT_IDS = {"abcd-panel-apkmod":"4dd582d36fcf0fbf70e96cc7","aim-hack-android-ios":"bc77d802c4ca3ff6d91bd106","alpha-regedit-ios":"710b09cc49294008f3906014","angry-mod-root":"51d8c4364e7291e2cb3e1122","br-mods-apkmod":"805bae56d33d9aca2d4e2744","br-mods-pc-panel":"228928ee116d8d9aa986d3c0","br-mods-root":"71f61074380495e87c6c257e","cheats-gpt-root":"6b031d509a2af92c68fe51d4","delta-mod-root":"4ce9af5fadde48a31598c9bd","delta-proxy-ios":"3586739cd24d36a063185b70","drip-client-apkmod":"f5321583ac4f40ef481109ab","drip-client-root":"7bc72c3d843b9de9c9e49729","drip-proxy-apkmod":"f6de5b40a2297ca4cfb9094a","drip-wire-android-ios":"a0f5a8f6593332fa96afb838","elite-haxx-root":"e4ea346fc32600cb8924fccf","fluorite-magic-ios":"5a161dd3a29f56873c9d255f","g-box-dan-e-sing-certificate":"8af18128858841f400084b62","haxx-chek-pro-root":"4081d453c8828d7f7da54a6b","haxx-cker-pro-apkmod":"00e114d3f5b371efb011296b","hex-blade-root":"17872aa85d3d328c49760fdc","hg-cheats-apkmod":"9c2a825467eed7a870badf06","hg-cheats-prime-proxy":"1d76778c02573e283fc1af34","hg-proxy-apkmod":"84f73ff27ab36b9e8b6fcc6e","hiji-didi-kernel-root":"f882465fb52c9c43fb8cba6b","lunox-aimkill-pc":"c39eb5570d08d663a9a94dc1","migul-ios-ipa-panel":"0926acc3a2875477e7acd8e1","myth-panel-android-ios":"93aec10a6e05938691703b78","pato-team-apkmod":"06ab248c3b820bd050f5148e","pato-team-regedit":"b77456e4800ac77010ab44be","phantom-mod-android-ios":"34f88295461277212b970175","prime-hook-apkmod":"18235d811c42fc2d5414db4d","rapid-core-root":"ddde4fba9100790e56b0968a","rezzx-mods-android-ios":"5b9264f00a36f93ca1555840","silent-cheats-apkmod":"62d743a811b3eb8ca44b6b8c","silent-cheats-proxy":"0b835a6a0b54f44eb1efb720","silent-cheats-root":"534795dadbc969be92c97796","spider-mod-root":"1003f11c8b202f002e7abcb8","titan-mod-root":"88ac262fd9abd393156db8bf","vexnex-ios-ipa":"d161cfba548a554664dab0a0","vintage-external-ios":"744a5793d64c6577ed0b0d9f","void-abstral-rage-pc":"fb3b20f104303a9d07f29f79","vyrtx-wire-android-ios":"b61921263e5b75c22d877f52","zenreg-external-ios":"eb1f394ca3ca0cd0b6237840","zrex-panel-apkmod":"d309ff0c89a522002dd8f1fa","zyro-panel-android-ios":"7ab4bdca8244fb66b7c3f962","zytron-pro-root":"e6e1005c3a1782704bd8878a"};;
const slug = t => String(t||"").toLowerCase().replace(/&/g,"dan").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
function slugProduk(p){ return slug(p?.[1]); }
function indexProdukBySlug(s){ return (typeof PRODUK!=="undefined" ? PRODUK.findIndex(p=>slugProduk(p)===s) : -1); }
function dariAlamat(){
  if(location.hash.length>1) return location.hash.slice(1);
  const p=location.pathname.replace(/\/+$/,"");
  for(const k in RUTE) if(RUTE[k]===p) return k;
  const m=p.match(/^\/produk\/([a-f0-9]{24})\/([^/]+)$/i);
  if(m) return PRODUCT_IDS[slug(m[2])]===m[1] ? "item-slug-"+slug(m[2]) : "not-found-product";
  const old=p.match(/^\/produk\.(\d+)(\/|$)/);
  return old ? "item-"+(+old[1]-1) : "";
}
function alamatHal(t){
  if(RUTE[t]) return RUTE[t];
  const m=/^item-(\d+)$/.exec(t);
  if(m && typeof PRODUK!=="undefined" && PRODUK[+m[1]]){
    const s=slugProduk(PRODUK[+m[1]]), id=PRODUCT_IDS[s];
    if(id) return "/produk/"+id+"/"+s.replace(/-/g,"_")+"/";
  }
  return "/";
}
function bersihkan(){
  if(!/^https?:$/.test(location.protocol) || /^item-slug-/.test(HAL)) return;
  try{history.replaceState({hal:HAL},"",alamatHal(HAL)+location.search);}catch{}
}
let HAL=dariAlamat()||(history.state&&history.state.hal)||(()=>{try{return localStorage.getItem("al-last-page-v1")||"top";}catch{return "top";}})();
bersihkan();
function simpanHalTerakhir(){
  try{if(HAL) localStorage.setItem("al-last-page-v1",HAL);}catch{}
}
addEventListener("hashchange",simpanHalTerakhir);
addEventListener("pagehide",simpanHalTerakhir);
addEventListener("beforeunload",simpanHalTerakhir);
function curHash(){return "#"+HAL;}
function setHal(t,ganti){
  HAL=t;
  try{localStorage.setItem("al-last-page-v1",t);}catch{}
  try{history[ganti?"replaceState":"pushState"]({hal:t},"",/^https?:$/.test(location.protocol)?alamatHal(t)+location.search:undefined);}catch{}
}
function goto(t,ganti){
  t=String(t).replace(/^#/,"")||"top";
  setHal(t,ganti||t===HAL);
  dispatchEvent(new Event("hashchange"));
  if(!RUTE[t]&&!/^item-/.test(t)) setTimeout(()=>t==="top"?scrollTo({top:0,behavior:"smooth"}):document.getElementById(t)?.scrollIntoView({behavior:"smooth"}),30);
}
function selesaikanRuteProduk(){
  if(!HAL.startsWith("item-slug-")) return;
  const s=HAL.slice("item-slug-".length), i=indexProdukBySlug(s);
  if(i<0){HAL="not-found-product";history.replaceState({hal:HAL},"","/produk");}
  else {HAL="item-"+i;history.replaceState({hal:HAL},"",alamatHal(HAL)+location.search);}
  dispatchEvent(new Event("hashchange"));
}
addEventListener("popstate",e=>{
  HAL=dariAlamat()||(e.state&&e.state.hal)||(()=>{try{return localStorage.getItem("al-last-page-v1")||"top";}catch{return "top";}})();
  if(HAL.startsWith("item-slug-")) selesaikanRuteProduk(); else bersihkan();
  dispatchEvent(new Event("hashchange"));
});
