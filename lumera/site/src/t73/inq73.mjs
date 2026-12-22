/* test73: what the concierge receives (the house, 21 Dec 2026, "inquiry integrity").
   Every way into the inquiry says what it is: a product inquiry or a private viewing, of which product (name, reference,
   collection, the product's page), a bracelet design with its configuration, VOW, or a general inquiry with the place
   it was sent from. Nothing is guessed: a field is only filled from what the reader chose or where they clicked.
   The form itself (its delivery, validation, honeypot and automatic reply) is not changed: the labels of the composed
   message are read from here, and the outgoing request gains the context fields just before it leaves. */
import { PIECES } from "../content/load.mjs";
import { SLUG } from "../t69/routes69.mjs";

const MAP = Object.fromEntries(PIECES.filter((p) => p.id && !p.exceptional && SLUG[p.id]).map((p) => [p.id, {
  p: p.plain || String(p.name.en).replace(/<[^>]+>/g, ""), ph: p.plainHe || "", r: p.ref || (p.specs || []).map((x) => x[1].en).find((v) => /^SLV/.test(v)) || "", c: p.word || "", u: SLUG[p.id] }]));
/* the rings added in test73 (rings73.mjs): no reference or collection was supplied, so none is sent */
import { RINGS73 } from "./rings73.mjs";
for (const r of RINGS73) MAP[r.id] = { p: r.full.en, ph: r.full.he, r: "", c: "", u: r.slug };
const J = (v) => JSON.stringify(v).replace(/</g, "\\u003c");

/* in the head, after the older script that reads ?piece=: the entry's intent is kept, a product named in the address is
   the selection (an inquiry, or a private viewing of it), and an entry that names no product drops a product left from
   an earlier visit */
export const inqHead = () => `<script id="inq73h">(function(){try{var q=new URLSearchParams(location.search),f=q.get("for"),id=q.get("piece"),P=${J(MAP)},S=sessionStorage,
ref="";try{var r=document.referrer?new URL(document.referrer):null;if(r&&r.origin===location.origin&&r.pathname!==location.pathname)ref=r.pathname}catch(e){}
var nav=(performance.getEntriesByType&&performance.getEntriesByType("navigation")[0]||{}).type||"navigate",old=null;try{old=JSON.parse(S.getItem("silavu-sel")||"null")}catch(e){}
if(f&&id&&P[id]){S.removeItem("silavu-langnav");S.setItem("silavu-sel",JSON.stringify({k:"piece",a:f==="viewing"?"viewing":"reserve",p:P[id].p,ph:P[id].ph,r:P[id].r}));S.setItem("silavu-ctx73",JSON.stringify({i:f==="viewing"?"viewing":"piece",id:id,u:ref,o:ref?["Page "+ref,"העמוד "+ref]:null}))}
else if(S.getItem("silavu-langnav")){S.removeItem("silavu-langnav")}
else if(nav!=="reload"&&nav!=="back_forward"&&(f||(ref&&/#(concierge|enquire)/.test(location.hash)))){if(old&&old.k==="piece")S.removeItem("silavu-sel");S.setItem("silavu-ctx73",JSON.stringify({i:f==="viewing"?"viewing":f==="bespoke"?"bespoke":"general",o:ref?["Page "+ref,"העמוד "+ref]:null}))}
}catch(e){}})();</script>`;

/* (a reload or a step back keeps what was chosen: the address has already dropped the piece by then) */
/* product pages: "Book a private viewing" keeps the product it was pressed on */
export function inqLinks(x) {
  const m = x.match(/\?for=piece&(?:amp;)?piece=([a-z0-9-]+)/); if (!m || !MAP[m[1]]) return x;
  return x.replace(/\?for=viewing#concierge/g, `?for=viewing&amp;piece=${m[1]}#concierge`);
}
/* every inner page: the navigation's "Inquire" is a general inquiry, not a private viewing (its address said viewing) */
export function inqNav(x) {
  return x.replace(/<a [^>]*href="[^"]*\?for=viewing[^"]*#concierge"[^>]*>[\s\S]*?<\/a>/g, (m) => /data-en="[EI]nquire"|>\s*[EI]nquire\s*</.test(m) && !/viewing|פגישה/i.test(m.replace(/href="[^"]*"/, ""))
    ? m.replace(/\?for=viewing(?:&amp;piece=[a-z0-9-]+)?#concierge/, "?for=general#concierge") : m);
}
export const inqNavJs = (x) => x.replace(/\?for=viewing#concierge", "([EI]nquire)"/g, '?for=general#concierge", "$1"');

/* the form's own script (minified): the three places where the composed message takes its words */
export function inqS1(s) {
  const once = (re, to, what) => { const n = (s.match(new RegExp(re.source, "g")) || []).length; if (n !== 1) throw new Error("test73: inquiry script: " + what + " (" + n + ")"); s = s.replace(re, to); };
  once(/(\w+)\?"Looking for: "\+\1:""/, '$1?(window.__inq73?window.__inq73.look($1):"Looking for: "+$1):""', "looking for");
  once(/(\w+\(\w+\[0\],\w+\[1\]\))\+": "\+/, '(window.__inq73?window.__inq73.label($1):$1)+": "+', "selection label");
  once(/"Email"!==(\w+)\?"Reply by "\+\1:""/, '$&,window.__inq73?window.__inq73.extra():""', "extra lines");
  return s;
}

export const inqBody = () => `<script id="inq73js">(function(){
var M=${J(MAP)},S=sessionStorage,he=function(){return document.documentElement.getAttribute("data-lang")==="he"},T=function(a){return a?(he()?a[1]:(window.__dict73&&window.__dict73[a[0]])||a[0]):""};
function get(k){try{return JSON.parse(S.getItem(k)||"null")}catch(e){return null}}
function ctx(){return get("silavu-ctx73")||{}}function setCtx(c){try{S.setItem("silavu-ctx73",JSON.stringify(c))}catch(e){}paint()}
var root=location.origin+location.pathname.replace(/(test73\\/)(he\\/|ar\\/)?.*$/,"$1$2"),home=root;
function shown(){var b=document.getElementById("csel");return !!b&&!b.hidden}
function sel(){var t=document.getElementById("cselTxt");if(shown()&&t&&/^VOW/.test(t.textContent))return{k:"vow"};var s=get("silavu-sel");return s&&shown()?s:null}
function idOf(s){for(var k in M)if((s.r&&M[k].r===s.r)||M[k].p===s.p)return k;return""}
var DH=/(?:I would like to talk about this design:|אשמח לדבר על העיצוב הזה:)/;
function design(){var m=document.getElementById("fMsg");return !!m&&DH.test(m.value)}
function conf(){var d=(window.__d21&&window.__d21.D)||(window.__d21f&&window.__d21f.D);if(!d||!d.pattern)return"";var w=d.wristExact||(d.wristSet?d.wrist:0);
return["Shape: "+d.pattern.map(function(x){return x.cut+(x.size&&x.size!=="M"?" ("+x.size+")":"")}).join(" + "),"Stone size: "+(+d.base).toFixed(1)+" mm",d.grad?"Graduated: "+d.grad+"%":"","Metal: "+d.metal,w?"Wrist: "+w+" cm"+(d.wristExact?" (measured)":""):"Wrist: not given"].filter(Boolean).join(" · ")}
function info(){var c=ctx(),s=sel(),v=c.i==="viewing",o={intent:"",product:"",reference:"",collection:"",configuration:"",product_url:"",origin:c.o?c.o[0]:""};
if(s&&s.k==="vow"){o.intent=v?"Private viewing of a product":"Product inquiry";o.product="VOW";o.collection="Bridal";o.product_url=home+"#pan54"}
else if(s&&s.k==="piece"){var id=idOf(s);o.intent=v?"Private viewing of a product":"Product inquiry";o.product=s.p||"";o.reference=s.r||"";if(id){o.collection=M[id].c;if(gold())o.configuration="Gold: "+gold()[0]+(bare()?" · "+bare()[0]:"");o.product_url=root+"jewellery/"+M[id].u+"/"}}
else if(design()){o.intent=v?"Private viewing · bracelet design":"Bracelet design inquiry";o.product="Tennis bracelet, designed in the builder";o.configuration=conf();o.product_url=home+"#build"}
else if(s&&s.k==="bespoke"||c.i==="bespoke")o.intent="Bespoke commission";
else o.intent=v?"Private viewing request":"General inquiry";
return o}
/* the gold chosen on the ring's own page (gold73.mjs) */
var GOLD={w:["White gold","זהב לבן"],y:["Yellow gold","זהב צהוב"],r:["Rose gold","זהב ורוד"]};
function gold(){var s=sel(),g=get("silavu-gold73");return s&&s.k==="piece"&&g&&GOLD[g.g]&&g.id===idOf(s)?GOLD[g.g]:null}
/* ICON chosen without diamonds, on its own page */
function bare(){var g=get("silavu-gold73");return gold()&&g.s==="p"?["Version: Without diamonds","דגם: בלי יהלומים"]:null}
var LAB={inq:["Inquiry about","פנייה לגבי"],view:["Private viewing of","פגישה פרטית לגבי"],bInq:["Inquiry","פנייה"],bView:["Private viewing","פגישה פרטית"]};
function prod(){var s=sel();return s&&(s.k==="piece"||s.k==="vow")}
window.__inq73={info:info,
label:function(d){return prod()?T(ctx().i==="viewing"?LAB.view:LAB.inq):d},
look:function(t){if(!he())return"Looking for: "+t;var c=document.querySelector("#cform .want .chip.on");return"מחפשים: "+((c&&c.getAttribute("data-he"))||t)},
extra:function(){var n=info(),a=[],gd=gold();if(gd)a.push(T(["Gold: ","זהב: "])+T(gd));if(bare())a.push(T(bare()));if(n.collection)a.push(T(["Collection: ","קולקציה: "])+n.collection);if(n.product_url)a.push(T(["Product page: ","עמוד התכשיט: "])+n.product_url);
var o=ctx().o;if(o&&!n.product)a.push(T(["Sent from: ","נשלח מתוך: "])+T(o));return a.join("\\n")}};
/* the selection box says the same as the message */
function paint(){var a=document.getElementById("cselAct");if(!a||!prod())return;var t=T(ctx().i==="viewing"?LAB.bView:LAB.bInq);if(a.textContent!==t)a.textContent=t}
var box=document.getElementById("csel");if(box)new MutationObserver(paint).observe(box,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden"]});
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["data-lang"]});paint();
/* where an inquiry was started from, in the page's own words */
function where(a){if(a.id==="fab")return["Floating button","הכפתור הצף"];if(a.closest("#menu,.m14,.n69panel"))return["Menu","התפריט"];if(a.closest("#header,header"))return["Header","כותרת האתר"];if(a.closest("#end,footer"))return["Footer","תחתית האתר"];
var s=a.closest("section[id]");if(!s)return null;var en=s.getAttribute("data-title-en")||s.getAttribute("aria-label")||s.id,h=s.getAttribute("data-title-he")||s.getAttribute("data-aria-he")||en;return[en+" section","המקטע "+h]}
document.addEventListener("click",function(e){if(!e.target.closest)return;
if(e.target.closest("#d21-enq")){var x=document.getElementById("cselClear");if(x)x.click();setCtx({i:"design",o:["Design yours section","המקטע עצבו בעצמכם"]});return}
if(e.target.closest("#cselClear")){var c0=ctx();setTimeout(function(){setCtx({i:c0.i==="viewing"?"viewing":"general",o:c0.o||null})},0);return}
var a=e.target.closest('a[href$="#concierge"]');if(!a||a.closest("#enquire"))return;
if(a.matches(".vow73go")){setCtx({i:"piece",o:["VOW section","המקטע VOW"]});return}
if(a.id==="pmRes"||a.id==="pmReq"){setCtx({i:a.id==="pmReq"?"viewing":"piece",o:["Home, piece window","דף הבית, חלון התכשיט"]});return}
if(a.id==="tsend")return;
if(/^https?:|\\//.test(a.getAttribute("href").replace(/#concierge$/,"")))return;
var t=(a.getAttribute("data-en")||a.textContent||"");setCtx({i:/viewing/i.test(t)?"viewing":(ctx().i==="viewing"&&!/viewing/i.test(t)?"general":ctx().i||"general"),o:where(a)})},true);
/* the outgoing request: the same words, as fields the concierge can sort by */
var F=window.fetch;if(F)window.fetch=function(u,o){try{if(o&&typeof o.body==="string"&&o.body.charAt(0)==="{"){var d=JSON.parse(o.body);if(d&&"contact" in d&&"want" in d&&"name" in d){var n=info(),r={},k;
/* the house's own endpoint reads fixed fields (and takes "product" for a catalogue key): nothing is added to it. The context
   travels in the fields it already stores: the selection line, the reference, and the page the inquiry is about */
if("idem" in d){var parts=[n.intent,d.selection||n.product,n.collection?"Collection: "+n.collection:"",n.configuration,n.product_url,n.origin?"Sent from: "+n.origin:""].filter(Boolean);d.selection=parts.join(" · ").slice(0,1900);
if(n.reference&&!d.ref)d.ref=n.reference;if(n.product_url&&!/#/.test(n.product_url)){try{d.page=new URL(n.product_url).pathname}catch(e){}}return F.call(this,u,Object.assign({},o,{body:JSON.stringify(d)}))}
["name","city","contact"].forEach(function(k){if(k in d)r[k]=d[k]});r.intent=n.intent;["product","reference","collection","configuration"].forEach(function(k){if(n[k])r[k]=n[k]});
for(k in d)if(!(k in r)&&k!=="page"&&k!=="text"&&k.charAt(0)!=="_")r[k]=d[k];if(n.origin)r.origin=n.origin;if(n.product_url)r.product_url=n.product_url;if("page" in d)r.page=d.page;if("text" in d)r.text=d.text;
for(k in d)if(k.charAt(0)==="_")r[k]=d[k];if("_subject" in r)r._subject="SILAVU inquiry · "+(d.name||"")+" · "+n.intent+(n.product?" · "+n.product+(n.reference?" ("+n.reference+")":""):"");
o=Object.assign({},o,{body:JSON.stringify(r)})}}}catch(e){}return F.call(this,u,o)};
})();</script>`;
