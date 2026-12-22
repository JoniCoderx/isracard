sym=open('rings/symb.svg').read().replace('<svg class="symdefs"','<svg class="symdefs" style="position:absolute;width:0;height:0"')
page=r'''<title>SILAVU rings</title>
<meta name="claude:search" content="A design test of the SILAVU rings catalogue page: seven rings on light grey, a gold colour choice under each ring that changes its picture, filters by gold and stone, a large campaign picture inside the grid, and a phone layout with two columns and a bottom bar. English and Hebrew.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600&family=Jost:wght@300;400;500&display=swap">
<style>
:root{color-scheme:light;--bg:#fff;--tile:#f5f5f5;--ink:#0d0c0b;--mut:#6f6a64;--line:#e6e4e1;--ch:#a98a52;--gut:max(5.5vw,16px)}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:96px}
body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.5 Jost,Assistant,system-ui,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}
[dir=rtl] body,body[dir=rtl]{font-family:Jost,Assistant,system-ui,sans-serif}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
[hidden]{display:none!important}
:focus-visible{outline:1.5px solid var(--ink);outline-offset:3px}
.g{padding-left:max(var(--gut),env(safe-area-inset-left,0px));padding-right:max(var(--gut),env(safe-area-inset-right,0px))}
.top{background:#000;color:#f3ece0;text-align:center;font-size:14px;padding-block:9px}
.hd{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:#000;color:#f6f1e7;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:76px}
.hd nav{display:flex;gap:30px;align-items:center;font-size:15px}
.hd nav a,.hd nav button{padding-block:10px;opacity:.86;transition:opacity .2s ease}
.hd nav a:hover,.hd nav button:hover{opacity:1}
.hd .r{justify-self:end}
.lk{display:flex;align-items:center;gap:13px;direction:ltr}
.lk svg{width:28px;height:32px;fill:currentColor}
.lk span{font-weight:300;font-size:25px;letter-spacing:.24em;margin-inline-end:-.24em}
.ic{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;display:block}
.in{padding-block:52px 34px}
h1{font-weight:400;font-size:clamp(34px,4vw,50px);line-height:1.05;margin:0 0 14px}
.in p{margin:0;max-width:56ch;color:#2c2926;font-size:17px}
.cr{display:flex;gap:12px;margin-top:22px;font-size:14px;color:var(--mut)}
.cr i{width:1px;background:#c9c5bf;margin-block:4px}
.cr b{font-weight:400;color:var(--ink)}
.bar{border-block:1px solid var(--line);background:#fff;position:sticky;top:calc(76px + env(safe-area-inset-top,0px));z-index:10}
.bar>div{display:flex;align-items:center;justify-content:space-between;min-height:62px;gap:16px}
.fb{display:flex;align-items:center;gap:14px;min-height:44px;font-weight:500}
.fb em{font-style:normal;background:var(--ink);color:#fff;border-radius:99px;font-size:13px;min-width:21px;height:21px;display:grid;place-items:center;padding-inline:6px}
.ct{color:var(--mut);font-size:15px}
.gr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:44px 18px;padding-block:28px 90px;list-style:none;margin:0}
.c{text-align:center;display:flex;flex-direction:column}
.ph{position:relative;display:block;aspect-ratio:1;background:var(--tile);overflow:hidden}
.ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease}
.ph .on{opacity:0}
.ph img.go{opacity:0}
@media(hover:hover){.c:hover .on.ok{opacity:1}}
.nm{margin:17px 0 0;font-size:18px;font-weight:400;line-height:1.3}
.nm a{display:block;letter-spacing:.06em}
.ds{margin:2px 0 0;font-size:15.5px;color:#2c2926}
.mt{color:var(--mut);font-size:14px;margin:3px 0 0;min-height:1.5em}
.sw{display:flex;justify-content:center;margin-top:8px;height:44px}
.sw button{width:38px;height:44px;display:grid;place-items:center}
.sw i{width:21px;height:21px;border-radius:50%;box-shadow:0 0 0 0 var(--ink);transition:box-shadow .16s ease,transform .16s ease;position:relative}
.sw [aria-pressed=true] i{box-shadow:0 0 0 3px #fff,0 0 0 4px var(--ink)}
.sw button:active i{transform:scale(.92)}
.w{background:linear-gradient(100deg,#cfd1d3,#f6f6f6 45%,#c3c5c8)}.y{background:linear-gradient(100deg,#c8a86b,#f4dbab 45%,#c5a264)}.o{background:linear-gradient(100deg,#d09e81,#f7d5c0 45%,#cb977a)}
.pr{margin:2px 0 0;font-size:15px}
.ed{grid-column:span 2;grid-row:span 2;position:relative;overflow:hidden;background:#120d0a;min-height:100%}
.ed img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ed div{position:absolute;inset-inline:0;bottom:0;padding:120px 28px 28px;color:#fff;display:flex;justify-content:space-between;align-items:end;gap:18px;background:linear-gradient(transparent,rgba(0,0,0,.62))}
.ed h2{font-weight:300;font-size:clamp(28px,3vw,40px);line-height:1.1;margin:0}
.bt{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:8px 24px;background:#fff;color:#0d0c0b;white-space:nowrap;transition:background .2s ease,color .2s ease}
.bt.k{background:#0d0c0b;color:#fff}
@media(hover:hover){.bt:hover{background:#e9dfcc}.bt.k:hover{background:#3a332a}}
.mk .ph{background:#000;color:#f3ece0;display:grid;place-items:center;align-content:center;gap:20px;padding:20px}
.mk .ph svg{width:32%;max-width:88px;aspect-ratio:875/1000;fill:currentColor}
.mk .ph span{font-size:clamp(17px,1.5vw,21px);font-weight:300;line-height:1.35}
.no{grid-column:1/-1;text-align:center;padding-block:70px;color:var(--mut)}
.no button{color:var(--ink);text-decoration:underline;text-underline-offset:4px;min-height:44px}
.sh{position:fixed;inset:0;z-index:40;visibility:hidden;transition:visibility 0s .24s}
.sh.op{visibility:visible;transition:none}
.sh::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;transition:opacity .24s ease}
.sh.op::before{opacity:1}
.pn{position:absolute;inset-block:0;inset-inline-start:0;width:min(420px,100%);background:#fff;transform:translateX(-102%);transition:transform .24s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;padding:calc(20px + env(safe-area-inset-top,0px)) 28px calc(22px + env(safe-area-inset-bottom,0px));overflow-y:auto}
[dir=rtl] .pn{transform:translateX(102%)}
.sh.op .pn{transform:none!important}
.pn header{display:flex;justify-content:space-between;align-items:center;font-size:22px;margin-bottom:12px}
.x{width:44px;height:44px;display:grid;place-items:center;margin-inline-end:-11px}
.pn h3{font-weight:500;font-size:16px;margin:26px 0 6px}
.op1{display:flex;align-items:center;gap:14px;width:100%;min-height:46px;text-align:start;border-bottom:1px solid var(--line)}
.op1 .d{width:20px;height:20px;border-radius:50%}
.op1 .tk{margin-inline-start:auto;opacity:0}
.op1[aria-pressed=true] .tk{opacity:1}
.op1 small{color:var(--mut);font-size:14px}
.pn footer{margin-top:auto;padding-block:16px;position:sticky;bottom:calc(-22px - env(safe-area-inset-bottom,0px));background:#fff;display:grid;grid-template-columns:auto 1fr;gap:12px}
.pn footer button{min-height:48px}
.pn .ln{display:block;font-size:22px;font-weight:300;padding-block:13px;border-bottom:1px solid var(--line)}
.mb{display:none}
.nt{background:#f7f4ee;font-size:14px;color:#574d3d;text-align:center;padding-block:10px}
.ft{background:#000;color:#cfc7ba;padding-block:46px 52px;text-align:center;font-size:15px}
.ft svg{width:34px;height:39px;fill:#f3ece0;display:block;margin:0 auto 14px}
@media(max-width:1020px){.hd nav a{display:none}.hd nav.r a[data-h]{display:block}.gr{grid-template-columns:repeat(2,minmax(0,1fr))}.ed{grid-column:1/-1;grid-row:auto;aspect-ratio:16/10;min-height:0}}
@media(max-width:760px){
:root{--gut:16px}
.top{font-size:13px}
.hd{height:60px;grid-template-columns:1fr}.hd nav{display:none}.lk{justify-self:center}.lk span{font-size:22px}.lk svg{width:24px;height:28px}
.bar{top:calc(60px + env(safe-area-inset-top,0px))}.bar>div{min-height:56px}
.in{padding-block:28px 26px}.in p{font-size:16px}
.gr{grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 14px;padding-block:18px 56px}
.ed{aspect-ratio:4/5}.ed div{padding:120px 18px 18px}
.nm{font-size:16.5px;margin-top:13px}
.mt{font-size:13.5px}
.sw button{width:36px}
.mb{position:fixed;inset-inline:0;bottom:0;z-index:30;background:#fff;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);padding-bottom:env(safe-area-inset-bottom,0px)}
.mb a,.mb button{height:58px;display:grid;place-items:center;align-content:center;gap:3px;font-size:13px;line-height:1.2}
.pn{width:100%}
#fs .pn{inset-block:auto 0;max-height:88%;transform:translateY(102%);border-radius:16px 16px 0 0;padding-top:14px}
.ft{padding-bottom:110px}
}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important}}
</style>
SYMB
<div class="nt g" data-t="note"></div>
<header class="hd g">
 <nav><button data-open="ms" data-t="menu"></button><a data-h="build" data-t="design"></a><a data-h="about" data-t="about"></a></nav>
 <a class="lk" data-h="home" aria-label="SILAVU"><svg viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg><span>SILAVU</span></a>
 <nav class="r"><a href="https://wa.me/972534308866" target="_blank" rel="noopener">WhatsApp</a><a data-h="view" data-t="book"></a><button class="lg" id="lg1"></button></nav>
</header>
<main>
<section class="in g"><h1 data-t="h1"></h1><p data-t="lead"></p><div class="cr"><a data-h="home">SILAVU</a><i></i><a data-h="all" data-t="jew"></a><i></i><b data-t="h1"></b></div></section>
<div class="bar g"><div><button class="fb" id="fb" data-open="fs"><span data-t="filter"></span><svg class="ic" viewBox="0 0 24 24"><path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg><em hidden></em></button><span class="ct" id="ct" aria-live="polite"></span></div></div>
<ul class="gr g" id="gr"></ul>
</main>
<footer class="ft g"><svg viewBox="0 0 875 1000" aria-hidden="true"><use href="#symb"/></svg><span data-t="foot"></span></footer>
<nav class="mb"><button data-open="ms"><svg class="ic" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg><span data-t="menu"></span></button><button data-open="fs"><svg class="ic" viewBox="0 0 24 24"><path d="M3 7h10M17 7h4M3 17h4M11 17h10"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg><span data-t="filter"></span></button><a href="https://wa.me/972534308866" target="_blank" rel="noopener"><svg class="ic" viewBox="0 0 24 24"><path d="M4 20l1.2-4A8 8 0 1 1 8.300 19z"/><path d="M9 9.500c.3 2.600 2.600 4.900 5.300 5.200"/></svg><span>WhatsApp</span></a><a data-h="view"><svg class="ic" viewBox="0 0 24 24"><rect x="4" y="5.500" width="16" height="14.500" rx="1.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/></svg><span data-t="viewing"></span></a></nav>
<div class="sh" id="fs" role="dialog" aria-modal="true" aria-labelledby="fst"><div class="pn"><header><span id="fst" data-t="filter"></span><button class="x" data-close><svg class="ic" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header><div id="fl"></div><footer><button id="clr" style="padding-inline:18px;text-decoration:underline;text-underline-offset:4px" data-t="clear"></button><button class="bt k" data-close id="sho"></button></footer></div></div>
<div class="sh" id="ms" role="dialog" aria-modal="true" aria-labelledby="mst"><div class="pn"><header><span id="mst" data-t="menu"></span><button class="x" data-close><svg class="ic" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></header><a class="ln" data-h="all" data-t="jew"></a><a class="ln" data-h="build" data-t="design"></a><a class="ln" data-h="guide" data-t="guide"></a><a class="ln" data-h="about" data-t="about"></a><a class="ln" data-h="view" data-t="book"></a><button class="ln lg" style="text-align:start;width:100%"></button></div></div>
<script>
{
const T={
en:{note:"Design test. All seven rings, each in three golds.",menu:"Menu",design:"Design yours",about:"About",guide:"The Jewelry Guide",book:"Book a private viewing",viewing:"Viewing",h1:"Rings",lead:"The SILAVU signature, engagement rings and diamond bands, in 18K white, yellow and rose gold. Each one is made to order.",jew:"Jewelry",filter:"Filter",clear:"Clear",foot:"SILAVU · Dubai · Tel Aviv",por:"Price on request",gold:"Gold",stone:"Stone",ct:n=>n+(n==1?" ring":" rings"),show:n=>"Show "+n,ed:"MUSE, in rose gold",disc:"Discover",mk:"Or one made only for you",mkn:"A ring of your own",mkm:"Private viewing",mkb:"Book a viewing",none:"No ring matches this choice yet.",w:"White gold",y:"Yellow gold",o:"Rose gold",lang:"עברית"},
he:{note:"טסט עיצוב. כל שבע הטבעות, כל אחת בשלושה צבעים.",menu:"תפריט",design:"עצבו בעצמכם",about:"אודות",guide:"מדריך התכשיטים",book:"פגישה פרטית",viewing:"פגישה",h1:"טבעות",lead:"חתימת SILAVU, טבעות אירוסין וטבעות יהלומים, בזהב לבן, צהוב ורוז 18K. כל טבעת נוצרת לפי הזמנה.",jew:"תכשיטים",filter:"סינון",clear:"ניקוי",foot:"SILAVU · דובאי · תל אביב",por:"המחיר לפי בקשה",gold:"זהב",stone:"אבן",ct:n=>n==1?"טבעת אחת":n+" טבעות",show:n=>"הצגת "+(n==1?"טבעת אחת":n+" טבעות"),ed:"MUSE, בזהב רוז",disc:"לגלות",mk:"או אחת שנוצרת רק בשבילכם",mkn:"טבעת משלכם",mkm:"פגישה פרטית",mkb:"לתיאום פגישה",none:"אין עדיין טבעת שמתאימה לבחירה הזו.",w:"זהב לבן",y:"זהב צהוב",o:"זהב רוז",lang:"English"}};
const S={oval:["Oval","אובל"],pear:["Pear","טיפה"],marquise:["Marquise","מרקיזה"],round:["Round","עגול"],baguette:["Baguette","באגט"],sapphire:["Pink sapphire","ספיר ורוד"]};
/* id, slug, metals (first is shown first), stone, name of the piece in each language */
const R=[
["vow","vow-oval-diamond-ring","wyo","oval","Oval diamond ring","טבעת יהלום אובל"],
["duet","duet-pear-diamond-ring","wyo","pear","Two pear diamonds","שני יהלומי טיפה"],
["icon","icon-diamond-ring","wyo","round","Diamond knot ring","טבעת הקשר ביהלומים"],
["muse","muse-marquise-diamond-ring","wyo","marquise","Marquise diamond ring","טבעת יהלום מרקיזה"],
["promise","promise-baguette-engagement-ring","wyo","baguette","Baguette diamond ring","טבעת יהלום באגט"],
["arc","arc-diamond-ring","wyo","round","Curved diamond ring","טבעת יהלומים מעוגלת"],
["blush","blush-pink-sapphire-eternity-ring","wyo","sapphire","Pink sapphire ring","טבעת ספירים ורודים"]];
const full=id=>["duet","vow","muse","arc","promise","blush","icon"].includes(id),mac=(id,m)=>"i/"+id+"-"+(m=="o"?"r":m)+"g-"+"worn"+"-1254.webp";
const file=(id,m)=>"i/"+id+"-"+(m=="o"?"r":m)+".webp";
const pick={},F={gold:new Set,stone:new Set};let L="en";
try{const v=localStorage.getItem("rings-lang")||navigator.language.slice(0,2);if(v=="he")L="he"}catch(e){}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const base=()=>"https://jonicoderx.github.io/isracard/test73/"+(L=="he"?"he/":"");
const H={home:()=>base(),all:()=>base()+"jewellery/",build:()=>base()+"#build",about:()=>base()+"about/",guide:()=>"https://jonicoderx.github.io/isracard/guide73/"+(L=="he"?"he/":""),view:()=>base()+"?for=viewing#concierge"};
const metal=r=>{const p=pick[r[0]];if(p)return p;for(const m of r[2])if(F.gold.has(m))return m;return r[2][0]};
const list=()=>R.filter(r=>(!F.gold.size||[...r[2]].some(m=>F.gold.has(m)))&&(!F.stone.size||F.stone.has(r[3])));
function card(r){const t=T[L],m=metal(r),nm=r[0].toUpperCase(),u=full(r[0])?r[0]+".html#"+m:base()+"jewellery/"+r[1]+"/",d=r[L=="he"?5:4];
return `<li class="c" data-id="${r[0]}"><a class="ph" href="${u}" tabindex="-1" aria-hidden="true"><img class="a" src="${file(r[0],m)}" alt="" width="900" height="900"><img class="on${full(r[0])||m==r[2][0]?" ok":""}" src="${full(r[0])?mac(r[0],m):"i/"+r[0]+"-on.webp"}" alt="" loading="lazy" width="900" height="900"></a><h2 class="nm"><a href="${u}">${nm}</a></h2><p class="ds">${d}</p><p class="mt">${t[m]}</p><div class="sw" role="group" aria-label="${t.gold}">${[...r[2]].map(k=>`<button data-m="${k}" aria-pressed="${k==m}" aria-label="${nm}, ${t[k]}" title="${t[k]}"><i class="${k}"></i></button>`).join("")}</div><p class="pr">${t.por}</p></li>`}
function grid(){const t=T[L],l=list(),on=F.gold.size+F.stone.size;
const ed=`<li class="ed"><img src="i/hero.webp" alt="" width="1254" height="1254"><div><h2>${t.ed}</h2><a class="bt" href="muse.html#o">${t.disc}</a></div></li>`;
const mk=`<li class="c mk"><a class="ph" href="${H.view()}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 875 1000"><use href="#symb"/></svg><span>${t.mk}</span></a><h2 class="nm">${t.mkn}</h2><p class="mt">${t.mkm}</p><p style="margin:14px 0 0"><a class="bt k" href="${H.view()}">${t.mkb}</a></p></li>`;
const c=l.map(card);if(!on)c.splice(2,0,ed);
$("#gr").innerHTML=l.length?c.join("")+(on?"":mk):`<li class="no"><p>${t.none}</p><button data-clear>${t.clear}</button></li>`;
$("#ct").textContent=t.ct(l.length);$("#sho").textContent=t.show(l.length);
const e=$("#fb em");e.hidden=!on;e.textContent=on}
function filt(){const t=T[L],cnt=(k,v)=>R.filter(r=>k=="gold"?r[2].includes(v):r[3]==v).length;
const o=(k,v,n)=>`<button class="op1" data-k="${k}" data-v="${v}" aria-pressed="${F[k].has(v)}">${k=="gold"?`<span class="d ${v}"></span>`:""}<span>${n}</span><small>${cnt(k,v)}</small><svg class="ic tk" viewBox="0 0 24 24"><path d="M5 12.500l4.200 4.200L19 7"/></svg></button>`;
$("#fl").innerHTML=`<h3>${t.gold}</h3>${["w","y","o"].map(v=>o("gold",v,t[v])).join("")}<h3>${t.stone}</h3>${Object.keys(S).map(v=>o("stone",v,S[v][L=="he"?1:0])).join("")}`}
function lang(){const t=T[L];document.documentElement.lang=L;document.documentElement.dir=L=="he"?"rtl":"ltr";
$$("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);$$("[data-h]").forEach(e=>e.href=H[e.dataset.h]());$$(".lg").forEach(e=>e.textContent=t.lang);$$("[data-close].x").forEach(e=>e.setAttribute("aria-label",L=="he"?"סגירה":"Close"));grid();filt()}
/* a colour is loaded before it is shown, then the two pictures cross-fade */
function swap(li,r,m){pick[r[0]]=m;const ph=li.querySelector(".ph"),old=ph.querySelector(".a"),im=new Image;im.width=im.height=900;im.alt="";im.className="a go";im.src=file(r[0],m);
li.querySelectorAll("[data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m));li.querySelector(".mt").textContent=T[L][m];if(full(r[0]))li.querySelectorAll("a").forEach(a=>a.href=r[0]+".html#"+m);
const on=ph.querySelector(".on");if(full(r[0]))on.src=mac(r[0],m);else on.classList.toggle("ok",m==r[2][0]);
im.decode().catch(()=>{}).then(()=>{if(pick[r[0]]!=m)return;old.after(im);im.offsetWidth;im.classList.remove("go");setTimeout(()=>ph.querySelectorAll(".a").forEach(x=>x!=im&&x.remove()),320)})}
let back;
const open=id=>{back=document.activeElement;const s=$("#"+id);s.classList.add("op");document.body.style.overflow="hidden";s.querySelector(".x").focus({preventScroll:true})};
const close=()=>{$$(".sh.op").forEach(s=>s.classList.remove("op"));document.body.style.overflow="";back&&back.focus({preventScroll:true})};
const clear=()=>{F.gold.clear();F.stone.clear();for(const k in pick)delete pick[k];grid();filt()};
document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let b;
if(b=q("[data-m]")){const li=b.closest(".c"),r=R.find(r=>r[0]==li.dataset.id);if(b.getAttribute("aria-pressed")!="true")swap(li,r,b.dataset.m)}
else if(b=q("[data-k]")){const s=F[b.dataset.k],v=b.dataset.v;s.has(v)?s.delete(v):s.add(v);for(const k in pick)delete pick[k];b.setAttribute("aria-pressed",s.has(v));grid()}
else if(b=q("[data-open]"))open(b.dataset.open);
else if(q("#clr")||q("[data-clear]"))clear();
else if(q(".lg")){L=L=="he"?"en":"he";try{localStorage.setItem("rings-lang",L)}catch(e){}close();lang()}
else if(q("[data-close]")||e.target.classList.contains("sh"))close()});
document.addEventListener("keydown",e=>{const s=$(".sh.op");if(!s)return;if(e.key=="Escape")close();
if(e.key=="Tab"){const f=[...s.querySelectorAll("a,button")],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
lang();
}
</script>'''.replace('SYMB',sym)
open('rings/page/index.html','w').write(page)
css=page[page.index('<style>')+7:page.index('</style>')]
hd=page[page.index('<header class="hd g">'):page.index('<main>')].replace('<button data-open="ms" data-t="menu"></button>','<a href="index.html" data-t="h1"></a>')
duet='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>SILAVU DUET</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;500;600&family=Jost:wght@300;400;500&display=swap"><style>'''+css+'''
.pg{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr);gap:clamp(28px,4.5vw,72px);padding-block:26px 90px;align-items:start}
.gal{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.sl{position:relative;aspect-ratio:1;background:var(--tile);overflow:hidden}.sl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .28s ease}.sl img.go{opacity:0}
.sl:first-child:nth-last-child(odd){grid-column:1/-1}
.nf{position:sticky;top:calc(100px + env(safe-area-inset-top,0px))}
.nf h1{letter-spacing:.06em;margin:18px 0 6px}.nf .d1{font-size:19px;margin:0;color:#2c2926}
.nf .cr{margin-top:0}
.gd{margin-top:34px;padding-top:22px;border-top:1px solid var(--line)}.gd p{margin:0 0 12px}.gd p b{font-weight:500}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.g3 button{border:1px solid var(--line);padding:12px 6px 10px;font-size:14.5px;display:grid;justify-items:center;gap:8px;transition:border-color .16s ease}
.g3 button[aria-pressed=true]{border-color:var(--ink)}.g3 i{width:24px;height:24px;border-radius:50%}
.sp{margin:26px 0 0;display:grid}.sp div{display:flex;justify-content:space-between;gap:16px;padding-block:12px;border-bottom:1px solid var(--line)}.sp dt{color:var(--mut)}.sp dd{margin:0;text-align:end}
.act{display:grid;gap:10px;margin-top:26px}.act .bt{min-height:54px}.bt.l{border:1px solid var(--ink)}
.dots{display:none}
@media(max-width:860px){.pg{grid-template-columns:minmax(0,1fr);gap:18px;padding:0 0 100px}.gal{display:flex;gap:0;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.gal::-webkit-scrollbar{display:none}.sl{flex:0 0 100%;scroll-snap-align:start}.nf{position:static;padding-inline:16px}.dots{display:flex;justify-content:center;gap:2px;margin-top:4px}.dots button{width:26px;height:30px;display:grid;place-items:center}.dots i{width:6px;height:6px;border-radius:50%;background:#cfcbc5;transition:background .16s ease}.dots .cur i{background:var(--ink)}.gd{margin-top:20px}}
</style></head><body>'''+sym+hd+'''<main class="pg g"><div><div class="gal" id="gal" tabindex="0"></div><div class="dots" id="dots"></div></div>
<div class="nf"><div class="cr"><a data-h="home">SILAVU</a><i></i><a href="index.html" data-t="h1"></a><i></i><b>DUET</b></div><h1>DUET</h1><p class="d1" data-t="nm"></p>
<div class="gd"><p><b data-t="gold"></b> · <span id="gn" aria-live="polite"></span></p><div class="g3" id="g3"></div></div>
<dl class="sp"><div><dt data-t="sk"></dt><dd data-t="sv"></dd></div><div><dt data-t="mk"></dt><dd data-t="mv"></dd></div><div><dt data-t="pk"></dt><dd data-t="pv"></dd></div></dl>
<div class="act"><a class="bt k" id="wa" target="_blank" rel="noopener" data-t="ask"></a><a class="bt l" data-h="view" data-t="book"></a></div></div></main>
<script>{
const T={en:{h1:"Rings",design:"Design yours",about:"About",book:"Book a private viewing",nm:"Two pear diamonds, tip to tip",gold:"Gold",w:"White gold",y:"Yellow gold",r:"Rose gold",sk:"Stones",sv:"Two pear-shaped diamonds",mk:"Metal",mv:"18K gold",pk:"Price",pv:"On request",ask:"Ask about DUET",lang:"עברית",v:["three-quarter view","worn on the hand","from above","close up","side view"],m:g=>"Hello SILAVU, I'm interested in DUET in "+g.toLowerCase()+"."},
he:{h1:"טבעות",design:"עצבו בעצמכם",about:"אודות",book:"פגישה פרטית",nm:"שני יהלומי טיפה, קצה מול קצה",gold:"זהב",w:"זהב לבן",y:"זהב צהוב",r:"זהב רוז",sk:"אבנים",sv:"שני יהלומי טיפה",mk:"מתכת",mv:"זהב 18K",pk:"מחיר",pv:"לפי בקשה",ask:"שאלה על DUET",lang:"English",v:["שלושה רבעים","ענודה על היד","מלמעלה","תקריב","מהצד"],m:g=>"שלום SILAVU, אשמח לשמוע על DUET ב"+g+"."}};
const V=["34","worn","top","macro","side"],$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L="en",G={w:"w",y:"y",o:"r",r:"r"}[location.hash.slice(1)]||"w";try{const v=localStorage.getItem("rings-lang")||navigator.language.slice(0,2);if(v=="he")L="he"}catch(e){}
const f=(g,v)=>"i/duet-"+g+"g-"+v+"-1254.webp";
const base=()=>"https://jonicoderx.github.io/isracard/test73/"+(L=="he"?"he/":""),H={home:()=>base(),build:()=>base()+"#build",about:()=>base()+"about/",view:()=>base()+"?for=viewing#concierge"};
const gal=$("#gal");
gal.innerHTML=V.map((v,i)=>'<div class="sl"><img src="'+f(G,v)+'" width="1254" height="1254"'+(i>1?' loading="lazy"':'')+'></div>').join("");
$("#dots").innerHTML=V.map((v,i)=>'<button data-i="'+i+'"><i></i></button>').join("");
$("#g3").innerHTML=["w","y","r"].map(k=>'<button data-m="'+k+'"><i class="'+(k=="r"?"o":k)+'"></i><span data-t="'+k+'"></span></button>').join("");
const at=()=>{const c=gal.getBoundingClientRect(),n=$$(".sl").findIndex(s=>Math.abs(s.getBoundingClientRect().left-c.left)<c.width/2);$$("#dots button").forEach((b,i)=>{b.classList.toggle("cur",i==n);b.setAttribute("aria-label",T[L].v[i])})};
const words=()=>{const t=T[L];$("#gn").textContent=t[G];$$("#g3 button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==G));$$(".sl img:last-child").forEach((x,i)=>x.alt="SILAVU DUET, "+t[G]+", "+t.v[i]);$("#wa").href="https://wa.me/972534308866?text="+encodeURIComponent(t.m(t[G]))};
const lang=()=>{const t=T[L];document.documentElement.lang=L;document.documentElement.dir=L=="he"?"rtl":"ltr";$$("[data-t]").forEach(e=>e.textContent=t[e.dataset.t]);$$("[data-h]").forEach(e=>e.href=H[e.dataset.h]());$$(".lg").forEach(e=>e.textContent=t.lang);words();at()};
/* the whole gallery changes gold together, and the reader stays on the same view */
let turn=0;const gold=async g=>{G=g;const me=++turn;words();history.replaceState(null,"","#"+(g=="r"?"o":g));
const n=V.map(v=>{const i=new Image;i.width=i.height=1254;i.className="go";i.src=f(g,v);return i});await Promise.all(n.map(i=>i.decode().catch(()=>{})));if(me!=turn)return;
$$(".sl").forEach((s,k)=>s.append(n[k]));gal.offsetWidth;n.forEach(i=>i.classList.remove("go"));words();setTimeout(()=>me==turn&&$$(".sl").forEach((s,k)=>[...s.children].forEach(x=>x!=n[k]&&x.remove())),320)};
document.addEventListener("click",e=>{const q=s=>e.target.closest(s);let b;if(b=q("[data-m]")){if(b.dataset.m!=G)gold(b.dataset.m)}else if(b=q("[data-i]"))$$(".sl")[b.dataset.i].scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"});else if(q(".lg")){L=L=="he"?"en":"he";try{localStorage.setItem("rings-lang",L)}catch(e){}lang()}});
gal.addEventListener("scroll",at,{passive:true});lang();
addEventListener("load",()=>setTimeout(()=>["w","y","r"].forEach(g=>g!=G&&V.forEach(v=>{new Image().src=f(g,v)})),600));
}</script></body></html>'''
open('rings/page/duet.html','w').write(duet)
vow=duet.replace('DUET','VOW').replace('i/duet-','i/vow-').replace('Two pear diamonds, tip to tip','Oval diamond engagement ring').replace('Two pear-shaped diamonds','One oval diamond').replace('שני יהלומי טיפה, קצה מול קצה','טבעת אירוסין עם יהלום אובל').replace('sv:"שני יהלומי טיפה"','sv:"יהלום אובל אחד"')
assert vow.count('"worn"')==1 and 'pear' not in vow and 'טיפה' not in vow
open('rings/page/vow.html','w').write(vow)

muse=duet.replace('DUET','MUSE').replace('i/duet-','i/muse-').replace('Two pear diamonds, tip to tip','Marquise diamond ring').replace('Two pear-shaped diamonds','One marquise and four round diamonds').replace('שני יהלומי טיפה, קצה מול קצה','טבעת יהלום מרקיזה').replace('sv:"שני יהלומי טיפה"','sv:"יהלום מרקיזה וארבעה יהלומים עגולים"')
assert muse.count('"worn"')==1 and 'pear' not in muse and 'טיפה' not in muse
open('rings/page/muse.html','w').write(muse)

arc=muse.replace('MUSE','ARC').replace('i/muse-','i/arc-').replace('Marquise diamond ring','Curved diamond ring').replace('One marquise and four round diamonds','Nine round diamonds').replace('טבעת יהלום מרקיזה','טבעת יהלומים מעוגלת').replace('יהלום מרקיזה וארבעה יהלומים עגולים','תשעה יהלומים עגולים')
assert 'arquise' not in arc and 'מרקיזה' not in arc and arc.count('Nine')==1 and arc.count('תשעה')==1
open('rings/page/arc.html','w').write(arc)

prom=muse.replace('MUSE','PROMISE').replace('i/muse-','i/promise-').replace('Marquise diamond ring','Baguette diamond ring').replace('One marquise and four round diamonds','One baguette diamond').replace('טבעת יהלום מרקיזה','טבעת יהלום באגט').replace('יהלום מרקיזה וארבעה יהלומים עגולים','יהלום באגט אחד')
assert 'arquise' not in prom and 'מרקיזה' not in prom
open('rings/page/promise.html','w').write(prom)

bl=muse.replace('MUSE','BLUSH').replace('i/muse-','i/blush-').replace('Marquise diamond ring','Pink sapphire ring').replace('One marquise and four round diamonds','Pink sapphires and diamonds').replace('טבעת יהלום מרקיזה','טבעת ספירים ורודים').replace('יהלום מרקיזה וארבעה יהלומים עגולים','ספירים ורודים ויהלומים')
assert 'arquise' not in bl and 'מרקיזה' not in bl
open('rings/page/blush.html','w').write(bl)

ic=muse.replace('MUSE','ICON').replace('i/muse-','i/icon-').replace('Marquise diamond ring','Diamond knot ring').replace('One marquise and four round diamonds','Round diamonds').replace('טבעת יהלום מרקיזה','טבעת הקשר ביהלומים').replace('יהלום מרקיזה וארבעה יהלומים עגולים','יהלומים עגולים')
ic=ic.replace('V=["34","worn","top","macro","side"]','V=["34","worn","top","macro","side","signed"]')
import re
ic,n=re.subn(r'v:\["three-quarter view"([^\]]*)\]',r'v:["three-quarter view"\1,"the SILAVU engraving"]',ic);ic,k=re.subn(r'v:\["שלושה רבעים"([^\]]*)\]',r'v:["שלושה רבעים"\1,"חריטת SILAVU"]',ic)
assert n==k==1 and ic.count('"signed"')==1 and 'arquise' not in ic and 'מרקיזה' not in ic
open('rings/page/icon.html','w').write(ic)
