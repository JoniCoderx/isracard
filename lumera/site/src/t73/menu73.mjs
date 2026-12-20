/* test73's menus, the same on the home and every inner page (EN/HE):
   - each preview shows what its link opens (builder render, the guide's Satin artwork, several pieces, worn necklace,
     editorial tennis and engagement photographs);
   - every guide link opens guide73 in the page's language (the phone menu pointed at guide02/);
   - "Design your bracelet" closes the panel before the jump to #build; reopening the panel shows MOMENT again. */
const HE_LABELS = {"Language": "שפה", "English": "אנגלית", "Main": "ראשי", "To the collections": "לקולקציות", "The SILAVU emblem in white gold. Drag to turn it.": "סמל SILAVU בזהב לבן. גררו כדי לסובב.", "SILAVU MOMENT, the signature bracelet, worn": "SILAVU MOMENT, צמיד החתימה, ענוד", "SILAVU ICON, the signature ring, worn": "SILAVU ICON, טבעת החתימה, ענודה", "SILAVU SOUL, the signature pendant, worn": "SILAVU SOUL, תליון החתימה, ענוד", "The house's jewellery, by kind": "התכשיטים של הבית, לפי סוג", "Your bracelet in 3D. Drag to turn it, pinch or scroll to come closer.": "הצמיד שלכם בתלת־ממד. גררו כדי לסובב, צבטו או גללו כדי להתקרב.", "Zoom out": "הקטנה", "Zoom in": "הגדלה", "Spin it": "סיבוב", "Full screen": "מסך מלא", "Design": "עיצוב", "Remove this stone from the rhythm": "הסרת האבן מהרצף", "SILAVU, the campaign": "SILAVU, הקמפיין", "Dubai at sunset: a SILAVU bag carried along the water": "דובאי בשקיעה: שקית SILAVU לאורך המים", "MOMENT, the signature bracelet, on black": "MOMENT, צמיד החתימה, על רקע שחור", "The SILAVU signature drawn in desert sand": "חתימת SILAVU מצוירת בחול המדבר", "London in the rain: a SILAVU bag at a hotel door": "לונדון בגשם: שקית SILAVU בפתח מלון", "ICON, the signature ring, on black": "ICON, טבעת החתימה, על רקע שחור", "The atelier: the ICON ring drawn on paper, a loupe beside it": "הסטודיו: טבעת ICON משורטטת על נייר, זכוכית מגדלת לצידה", "Collections": "קולקציות", "Menu": "תפריט", "Breadcrumb": "מיקום", "Show": "הצגה", "The Signature": "החתימה", "The vision": "החזון", "SILAVU in brief": "SILAVU בקצרה", "Footer": "כותרת תחתונה", "SILAVU, back to the top": "SILAVU, חזרה למעלה", "Explore": "גלו", "Client care": "שירות לקוחות", "Copy the email address": "העתקת כתובת האימייל", "Instagram, coming soon": "Instagram, בקרוב", "Facebook, coming soon": "Facebook, בקרוב", "TikTok, coming soon": "TikTok, בקרוב", "WhatsApp, coming soon": "WhatsApp, בקרוב", "SILAVU on Pinterest": "SILAVU ב־Pinterest", "Language: עברית": "שפה: עברית", "Enlarge": "הגדלה", "Design your bracelet 03": "עצבו את הצמיד שלכם 03"};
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
  if (h.includes('id="n69"') && !h.includes("m73js")) h = h.replace("</body>", `<script id="m73js">(function(){var h=document.documentElement,p=document.getElementById("n69");if(!p)return;var t=document.querySelector(".n69t"),first=p.querySelector(".n69g a"),was=h.classList.contains("n69open");
new MutationObserver(function(){var o=h.classList.contains("n69open");if(o&&!was&&first){var r=function(){var m=first.getAttribute("data-img");[].forEach.call(p.querySelectorAll(".n69pic img.on"),function(i){if(m&&i.getAttribute("src")!==m)i.setAttribute("src",m)});first.dispatchEvent(new FocusEvent("focus"));var c=p.querySelector(".n69pic figcaption span"),n=first.querySelector(".n69n");if(c&&n&&c.textContent!==n.textContent)c.textContent=n.textContent};r();setTimeout(r,120);setTimeout(r,400)}was=o}).observe(h,{attributes:true,attributeFilter:["class"]});
p.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="#build"]');if(!a)return;h.classList.remove("n69open");if(t)t.setAttribute("aria-expanded","false")},true);
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||h.getAttribute("data-lang")!=="he")return;var u=a.getAttribute("href");if(/guide73\\/$/.test(u))a.setAttribute("href",u.replace(/guide73\\/$/,"guide73/he/"))},true);})();</script>\n</body>`);
  return h;
}
