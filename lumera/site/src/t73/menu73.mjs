/* test73's menus, the same on the home and every inner page (EN/HE):
   - each preview shows what its link opens (builder render, the guide's Satin artwork, several pieces, worn necklace,
     editorial tennis and engagement photographs);
   - every guide link opens guide73 in the page's language (the phone menu pointed at guide02/);
   - "Design your bracelet" closes the panel before the jump to #build; reopening the panel shows MOMENT again. */
const HE_LABELS = {"Close": "סגירה", "Previous": "הקודם", "Next": "הבא", "Film": "סרטון", "Enlarged": "תצוגה מוגדלת", "SILAVU MOMENT Bracelet": "צמיד SILAVU MOMENT", "SILAVU ICON Ring": "טבעת SILAVU ICON", "SILAVU SOUL Necklace": "שרשרת SILAVU SOUL", "SILAVU AURA Earrings": "עגילי SILAVU AURA", "SILAVU PROMISE Ring": "טבעת SILAVU PROMISE", "SILAVU BLUSH Ring": "טבעת SILAVU BLUSH", "SILAVU CADENCE Bracelet": "צמיד SILAVU CADENCE", "Language": "שפה", "English": "אנגלית", "Main": "ראשי", "To the collections": "לקולקציות", "The SILAVU emblem in white gold. Drag to turn it.": "סמל SILAVU בזהב לבן. גררו כדי לסובב.", "SILAVU MOMENT, the signature bracelet, worn": "SILAVU MOMENT, צמיד החתימה, ענוד", "SILAVU ICON, the signature ring, worn": "SILAVU ICON, טבעת החתימה, ענודה", "SILAVU SOUL, the signature pendant, worn": "SILAVU SOUL, תליון החתימה, ענוד", "The house's jewellery, by kind": "התכשיטים של הבית, לפי סוג", "Your bracelet in 3D. Drag to turn it, pinch or scroll to come closer.": "הצמיד שלכם בתלת־ממד. גררו כדי לסובב, צבטו או גללו כדי להתקרב.", "Zoom out": "הקטנה", "Zoom in": "הגדלה", "Spin it": "סיבוב", "Full screen": "מסך מלא", "Design": "עיצוב", "Remove this stone from the rhythm": "הסרת האבן מהרצף", "SILAVU, the campaign": "SILAVU, הקמפיין", "Dubai at sunset: a SILAVU bag carried along the water": "דובאי בשקיעה: שקית SILAVU לאורך המים", "MOMENT, the signature bracelet, on black": "MOMENT, צמיד החתימה, על רקע שחור", "The SILAVU signature drawn in desert sand": "חתימת SILAVU מצוירת בחול המדבר", "London in the rain: a SILAVU bag at a hotel door": "לונדון בגשם: שקית SILAVU בפתח מלון", "ICON, the signature ring, on black": "ICON, טבעת החתימה, על רקע שחור", "The atelier: the ICON ring drawn on paper, a loupe beside it": "הסטודיו: טבעת ICON משורטטת על נייר, זכוכית מגדלת לצידה", "Collections": "קולקציות", "Menu": "תפריט", "Breadcrumb": "מיקום", "Show": "הצגה", "The Signature": "החתימה", "The vision": "החזון", "SILAVU in brief": "SILAVU בקצרה", "Footer": "כותרת תחתונה", "SILAVU, back to the top": "SILAVU, חזרה למעלה", "Explore": "גלו", "Client care": "שירות לקוחות", "Copy the email address": "העתקת כתובת האימייל", "Instagram, coming soon": "Instagram, בקרוב", "Facebook, coming soon": "Facebook, בקרוב", "TikTok, coming soon": "TikTok, בקרוב", "WhatsApp, coming soon": "WhatsApp, בקרוב", "SILAVU on Pinterest": "SILAVU ב־Pinterest", "Language: עברית": "שפה: עברית", "Enlarge": "הגדלה", "Design your bracelet 03": "עצבו את הצמיד שלכם 03"};
export function menu73(h, he) {
  /* Hebrew pages: their labels for assistive technology in Hebrew (attributes only, never CSS selectors) */
  if (he) h = h.replace(/ (aria-label|alt|title)="([^"]+)"/g, (m, a, v) => HE_LABELS[v] ? ` ${a}="${HE_LABELS[v]}"` : m);
  /* and those that scripts set at runtime */
  if (he && !h.includes("he73js")) h = h.replace("</body>", `<script id="he73js">(function(){var D=${JSON.stringify(HE_LABELS)},busy=0;function fix(e){if(e.nodeType!==1)return;["aria-label","alt","title"].forEach(function(a){var v=e.getAttribute(a);if(v&&D[v])e.setAttribute(a,D[v])});var x=e.getAttribute("data-aria-he");if(x&&e.getAttribute("aria-label")&&!/[\u0590-\u05ff]/.test(e.getAttribute("aria-label")))e.setAttribute("aria-label",x)}
function all(r){fix(r);[].forEach.call(r.querySelectorAll("[aria-label],[alt],[title],[data-aria-he]"),fix)}all(document.documentElement);
new MutationObserver(function(ms){if(busy)return;busy=1;ms.forEach(function(m){if(m.type==="attributes")fix(m.target);else[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1)all(n)})});busy=0}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-label","alt","title"]});})();</script>\n</body>`);
  const g = he ? "guide73/he/" : "guide73/";
  /* guide links: CSS selectors and hrefs alike, so the phone menu's styling follows */
  h = h.split("guide02/").join(g);
  if (he) h = h.replace(/guide73\/(?=["'#?])/g, "guide73/he/");
  const R = [
    [/(href="[^"]*#build" data-img=")([^"]*?)img\/knot-macro-900\.jpg"/g, "$2img/m73-build-900.jpg\""],
    [/(href="[^"]*guide73\/(?:he\/)?" data-img=")([^"]*?)img\/ring-macro-900\.jpg"/g, "$2guide73/satin/diamonds.svg\""],
    [/(\?c=necklaces" data-img=")([^"]*?)img\/necklace-front-900\.jpg"/g, "$2models/necklace-900.jpg\""],
    [/(\?c=tennis" data-img=")([^"]*?)img\/cadence-side-900\.jpg"/g, "$2img/tennis-1200.jpg\""],
    [/(\?c=engagement" data-img=")([^"]*?)img\/promise-front-900\.jpg"/g, "$2img/promise-front-900.jpg\""],
    [/(jewellery\/" data-img=")([^"]*?)models\/necklace-900\.jpg(" class="all")/g, "$2img/m73-all-900.jpg$3"],
  ];
  for (const [re, by] of R) h = h.replace(re, "$1" + by);
  /* the phone menu's "Jewellery" list (owner, 20 Dec: the pill chips looked crowded): a calm two-column list in the
     language of the rows beneath it; the guide keeps its one row below ("The Guide"), not a second link here */
  if (h.includes('id="n69mp"') && !h.includes("m73mm")) {
    h = h.replace(/(<div class="n69mp" id="n69mp">[\s\S]*?)<a href="[^"]*guide73\/(?:he\/)?"[^>]*>[^<]*<\/a>([\s\S]*?<\/div><\/div>)/, "$1$2");
    h = h.replace("</head>", `<style id="m73mm">@media (max-width:899px){
html body #menu .n69mp{padding:4px 0 18px!important}
html body #menu .n69mk{margin:18px 0 4px!important;font-size:.6rem!important;letter-spacing:.3em!important;color:#cdb68a!important}
html[data-ns] body #menu .n69mk{letter-spacing:0!important;font-size:.78rem!important}
html body #menu .n69ml{display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:28px!important;row-gap:0!important}
html body #menu .n69ml a{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px;min-height:48px!important;height:auto!important;padding:0!important;margin:0!important;border:0!important;border-bottom:1px solid rgba(244,239,230,.1)!important;border-radius:0!important;background:none!important;box-shadow:none!important;width:auto!important;color:#f3ede2!important;font:400 .74rem/1.25 Jost,sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase!important;white-space:normal!important;text-align:start!important}
html[data-ns] body #menu .n69ml a{letter-spacing:0!important;font-size:.98rem!important;text-transform:none!important}
html body #menu .n69ml a::after{flex:none;margin:0!important;opacity:.7}
html body #menu .n69ml a.all{grid-column:1 / -1;color:#e5d3ad!important;border-bottom:0!important;margin-top:6px!important}
html body #menu .n69ml a:active{transform:none!important;opacity:.7}
html body #menu .n69ml a[href*="guide73"]{display:none!important}
html body #menu .n69mp .n69ml:last-child{grid-template-columns:1fr!important}
html body #menu .n69ml a:focus-visible{outline:1px solid #e9cf98;outline-offset:3px}}</style></head>`);
  }
  /* the reading-progress line (owner, 20 Dec: "laggy, not smooth"): it followed the main script's scroll handler, late
     during momentum scrolling; where the browser can, the line is driven by the scroll itself (drawn every frame by the
     browser), elsewhere by a light per-frame update of its own. Same line, same colours. */
  if (h.includes('id="pbar"') && !h.includes("pb73")) h = h.replace("</body>", `<style id="pb73">@supports (animation-timeline: scroll()){html body #pbar{animation:pb73 linear both;animation-timeline:scroll(root block)}@keyframes pb73{from{transform:scaleX(0)}to{transform:scaleX(1)}}}</style>
<script>(function(){if(window.CSS&&CSS.supports&&CSS.supports("animation-timeline: scroll()"))return;var b=document.getElementById("pbar");if(!b)return;var raf=0,last="";function f(){raf=0;var d=document.documentElement,m=Math.max(1,d.scrollHeight-innerHeight),v=Math.min(1,Math.max(0,scrollY/m)).toFixed(4);if(v!==last){last=v;b.style.transform="scaleX("+v+")";b.__f=(+v).toFixed(3)}}addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(f)},{passive:true});f()})();</script>
</body>`);
  if (h.includes('id="n69"') && !h.includes("m73js")) h = h.replace("</body>", `<script id="m73js">(function(){var h=document.documentElement,p=document.getElementById("n69");if(!p)return;var t=document.querySelector(".n69t"),first=p.querySelector(".n69g a"),was=h.classList.contains("n69open");
new MutationObserver(function(){var o=h.classList.contains("n69open");if(o&&!was&&first){var r=function(){var m=first.getAttribute("data-img");[].forEach.call(p.querySelectorAll(".n69pic img.on"),function(i){if(m&&i.getAttribute("src")!==m)i.setAttribute("src",m)});first.dispatchEvent(new FocusEvent("focus"));var c=p.querySelector(".n69pic figcaption span"),n=first.querySelector(".n69n");if(c&&n&&c.textContent!==n.textContent)c.textContent=n.textContent};r();setTimeout(r,120);setTimeout(r,400)}was=o}).observe(h,{attributes:true,attributeFilter:["class"]});
p.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="#build"]');if(!a)return;h.classList.remove("n69open");if(t)t.setAttribute("aria-expanded","false")},true);
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||h.getAttribute("data-lang")!=="he")return;var u=a.getAttribute("href");if(/guide73\\/$/.test(u))a.setAttribute("href",u.replace(/guide73\\/$/,"guide73/he/"))},true);})();</script>\n</body>`);
  /* Final polish (owner, 20 Dec):
     - the panel opened at a fixed 60px while the home header is 76px tall, so its top line touched the "private viewing"
       button; it now opens at the header's real bottom edge, measured when it opens and on resize;
     - restrained panel: 92% black over a 20px blur where the browser has it (opaque where it has not), 16px bottom
       corners, 13px on the preview photograph, a slower cross-fade between previews;
     - videos under the open panel are paused and resumed, so the blur never has to be redrawn every frame;
     - phone menu: the footer's own social icons as one quiet row under the button, when the screen is tall enough. */
  if (h.includes('id="n69"') && !h.includes("pol73")) h = h.replace("</body>", `<style id="pol73">html body :where(h2,h3,h4,figcaption,dd,.ppnote):not(:where(#hero *)){text-wrap:balance}
html body :where(p:not(.ppnote),li):not(:where(#hero *)){text-wrap:pretty}
@media (min-width:900px){
html body .n69{background:#000;border-radius:0 0 16px 16px;border-bottom:0;box-shadow:none}
@supports ((-webkit-backdrop-filter:blur(1px)) or (backdrop-filter:blur(1px))){html body .n69{background:rgba(0,0,0,.92);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px)}}
html body .n69pic{border-radius:13px}
html body .n69pic img{transition:opacity .55s cubic-bezier(.4,0,.2,1),transform .9s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){html body .n69pic img{transition:opacity .2s linear;transform:none}}}
@media (max-width:899px){
html body #menu .m73soc{display:none;list-style:none;margin:20px 0 2px;padding:0;justify-content:center;align-items:center;gap:26px}
html body #menu .m73soc a{display:grid;place-items:center;width:44px;height:44px;margin:-13px;color:rgba(244,239,230,.62);transition:color .15s ease}
html body #menu .m73soc a.soon{color:rgba(244,239,230,.3)}
html body #menu .m73soc a:active{color:#e5d3ad}
html body #menu .m73soc a:focus-visible{outline:1px solid #e9cf98;outline-offset:-8px;border-radius:50%}
html body #menu .m73soc svg{width:18px;height:18px;fill:currentColor}}
@media (max-width:899px) and (min-height:700px){html body #menu .m73soc{display:flex}}</style>
<script id="pol73js">(function(){var h=document.documentElement,p=document.getElementById("n69"),hd=document.querySelector("header");
function edge(){if(!hd||innerWidth<900)return;var b=Math.round(hd.getBoundingClientRect().bottom);if(b>40&&b<200)h.style.setProperty("--hh",b+"px")}
var held=[],on=0;function under(v){var r=v.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
function stop(v){if(held.indexOf(v)<0)held.push(v);try{v.pause()}catch(e){}}
document.addEventListener("play",function(e){if(on&&e.target&&e.target.tagName==="VIDEO"&&under(e.target))stop(e.target)},true);
function hold(o){on=o?1:0;if(o){[].forEach.call(document.querySelectorAll("video"),function(v){if(!v.paused&&under(v))stop(v)})}
else{held.forEach(function(v){try{var q=v.play();if(q&&q.catch)q.catch(function(){})}catch(e){}});held=[]}}
if(p){var was=h.classList.contains("n69open");edge();addEventListener("resize",edge,{passive:true});
new MutationObserver(function(){var o=h.classList.contains("n69open");if(o===was)return;was=o;if(o)edge();hold(o)}).observe(h,{attributes:true,attributeFilter:["class"]})}
function soc(){var f=document.querySelector(".f13soc"),c=document.querySelector("#menu .m14cta");if(!f||!c)return false;
if(!c.querySelector(".m73soc")){var u=f.cloneNode(true);u.className="m73soc";u.removeAttribute("id");[].forEach.call(u.querySelectorAll("a.soon"),function(a){a.addEventListener("click",function(e){e.preventDefault()})});c.appendChild(u)}return true}
if(!soc()){var n=0,iv=setInterval(function(){if(soc()||++n>40)clearInterval(iv)},250);var mb=document.getElementById("menuBtn");if(mb)mb.addEventListener("click",function(){setTimeout(soc,0);setTimeout(soc,300)})}})();</script>
</body>`);
  return h;
}
