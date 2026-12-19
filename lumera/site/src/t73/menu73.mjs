/* test73's menus, the same on the home and every inner page (EN/HE):
   - each preview shows what its link opens (builder render, the guide's Satin artwork, several pieces, worn necklace,
     editorial tennis and engagement photographs);
   - every guide link opens guide73 in the page's language (the phone menu pointed at guide02/);
   - "Design your bracelet" closes the panel before the jump to #build; reopening the panel shows MOMENT again. */
export function menu73(h, he) {
  const g = he ? "guide73/he/" : "guide73/";
  /* guide links: CSS selectors and hrefs alike, so the phone menu's styling follows */
  h = h.split("guide02/").join(g);
  if (he) h = h.replace(/guide73\/(?=["'#?])/g, "guide73/he/");
  const R = [
    [/(href="[^"]*#build" data-img=")([^"]*?)img\/knot-macro-900\.jpg"/g, "$2img/m73-build-900.jpg\""],
    [/(href="[^"]*guide73\/(?:he\/)?" data-img=")([^"]*?)img\/ring-macro-900\.jpg"/g, "$2guide73/satin/diamonds.svg\""],
    [/(\?c=necklaces" data-img=")([^"]*?)img\/necklace-front-900\.jpg"/g, "$2models/necklace-900.jpg\""],
    [/(\?c=tennis" data-img=")([^"]*?)img\/cadence-side-900\.jpg"/g, "$2img/tennis-1200.jpg\""],
    [/(\?c=engagement" data-img=")([^"]*?)img\/promise-front-900\.jpg"/g, "$2models/ring-900.jpg\""],
    [/(jewellery\/" data-img=")([^"]*?)models\/necklace-900\.jpg(" class="all")/g, "$2img/m73-all-900.jpg$3"],
  ];
  for (const [re, by] of R) h = h.replace(re, "$1" + by);
  if (h.includes('id="n69"') && !h.includes("m73js")) h = h.replace("</body>", `<script id="m73js">(function(){var h=document.documentElement,p=document.getElementById("n69");if(!p)return;var t=document.querySelector(".n69t"),first=p.querySelector(".n69g a"),was=h.classList.contains("n69open");
new MutationObserver(function(){var o=h.classList.contains("n69open");if(o&&!was&&first){var r=function(){var m=first.getAttribute("data-img");[].forEach.call(p.querySelectorAll(".n69pic img.on"),function(i){if(m&&i.getAttribute("src")!==m)i.setAttribute("src",m)});first.dispatchEvent(new FocusEvent("focus"));var c=p.querySelector(".n69pic figcaption span"),n=first.querySelector(".n69n");if(c&&n&&c.textContent!==n.textContent)c.textContent=n.textContent};r();setTimeout(r,120);setTimeout(r,400)}was=o}).observe(h,{attributes:true,attributeFilter:["class"]});
p.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="#build"]');if(!a)return;h.classList.remove("n69open");if(t)t.setAttribute("aria-expanded","false")},true);
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||h.getAttribute("data-lang")!=="he")return;var u=a.getAttribute("href");if(/guide73\\/$/.test(u))a.setAttribute("href",u.replace(/guide73\\/$/,"guide73/he/"))},true);})();</script>\n</body>`);
  return h;
}
