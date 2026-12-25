/* the menu (25 Dec 2026), one for the phone and the desk. The owner asked for clear, classic, clean, orderly and special:
   the jewel itself, worn, is the way in; under it a few large words. On a desk, pointing at a collection turns the four photographs
   into the four pieces of that collection. The page's own header stays where it is and its button becomes the way out.
   Behaviour: public/p74/menu75.js */
import fs from "node:fs";
import { createHash } from "node:crypto";
const I = { en: 0, he: 1, ar: 2 };
const T = { menu: ["Menu", "תפריט", "القائمة"], close: ["Close the menu", "סגירת התפריט", "إغلاق القائمة"], jew: ["Jewelry", "תכשיטים", "المجوهرات"], all: ["All jewelry", "כל התכשיטים", "كل المجوهرات"], col: ["Collections", "קולקציות", "المجموعات"], des: ["Design yours", "עצבו בעצמכם", "صمّموا بأنفسكم"], gui: ["The guide", "המדריך", "الدليل"], abo: ["About", "אודות", "عن الدار"], house: ["The house", "הבית", "الدار"], lang: ["Language", "שפה", "اللغة"] };
const CAT = [["rings", "tria", ["Rings", "טבעות", "خواتم"]], ["bracelets", "dbangle", ["Bracelets", "צמידים", "أساور"]], ["earrings", "tear", ["Earrings", "עגילים", "أقراط"]], ["necklaces", "dneck", ["Necklaces", "שרשראות", "قلادات"]], ["engagement", "vow", ["Engagement", "אירוסין", "الخطوبة"]], ["tennis", "cadence", ["Tennis", "טניס", "تنس"]]];
const GUI = [["gold", ["What is my gold worth?", "כמה שווה הזהב שלי?", "كم يساوي ذهبي؟"]], ["ring-size", ["Ring size", "מידת טבעת", "مقاس الخاتم"]], ["bracelet-size", ["Bracelet size", "מידת צמיד", "مقاس السوار"]], ["diamonds", ["Diamonds", "יהלומים", "الألماس"]], ["gemstones", ["Gemstones", "אבני חן", "الأحجار الكريمة"]], ["jewellery-care", ["Cleaning and care", "ניקוי וטיפול", "التنظيف والعناية"]]];
/* a collection's ring, bracelet, earrings and necklace: picture and page */
const SET = { icon: [["icon", "icon-diamond-ring"], ["moment", "icon-gold-bracelet"], ["aura", "icon-diamond-earrings"], ["soul", "icon-diamond-necklace"]], duet: [["duet", "duet-pear-diamond-ring"], ["dbangle", "duet-diamond-bracelet"], ["dear", "duet-diamond-earrings"], ["dneck", "duet-diamond-necklace"]], ...Object.fromEntries([["tria", "t"], ["sillage", "l"], ["eclipse", "e"]].map(([k, p]) => [k, [[k, k + "-diamond-ring"], [p === "e" ? "ebrac" : p + "bangle", k + "-diamond-bracelet"], [p + "ear", k + "-diamond-earrings"], [p + "neck", k + "-diamond-necklace"]]])) };
const AR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const V = createHash("md5").update(["css", "js"].map(k => fs.readFileSync(new URL(`../../public/p74/menu75.${k}`, import.meta.url))).join("")).digest("hex").slice(0, 8);
/* a whole element, from its opening tag to its own closing one */
const cutEl = (x, re) => { const m = re.exec(x); if (!m) return x; const tag = m[0].match(/^<(\w+)/)[1], r = new RegExp(`<(/?)${tag}\\b`, "g"); r.lastIndex = m.index; let n = 0, q; while ((q = r.exec(x))) { n += q[1] ? -1 : 1; if (!n) return x.slice(0, m.index) + x.slice(x.indexOf(">", q.index) + 1); } throw new Error("menu75: an open <" + tag + ">"); };

export function menu75(x, { COLS, sym }) {
  if (!/id="menuBtn"/.test(x)) return x;
  const l = (x.match(/<html[^>]*?\blang="(\w\w)/) || [])[1] || "en", n = I[l], t = k => T[k][n], L = l === "en" ? "" : l + "/", need = (m, w) => { if (!m) throw new Error("menu75: " + w); return m; };
  /* how the page writes its way to the root: a home page stands on <base>, the others climb */
  const home = /<base /.test(x), up = home ? "" : need(x.match(/href="((?:\.\.\/)+)test74\/(?:he\/|ar\/)?jewellery\//), "the way up")[1];
  const shop = `${up}test74/${L}jewellery/`, H = `${up}test75/${L}`, G = `${up}test74/${L}guide/`, sec = h => home ? "#" + h : `${H}#${h}`;
  const book = need(x.match(/<a class="btn[^"]*\bhbook\b[^"]*"[^>]*>([^<]+)<\/a>/), "book")[1], soc = [...new Map([...x.matchAll(/<a data-soc="(\w+)"[^>]*>[\s\S]*?<\/a>/g)].map(m => [m[1], m[0]])).values()].join("");
  const bk = need(x.match(/<a class="btn[^"]*\bhbook\b[^"]*" href="([^"]*)"/), "book's way")[1];
  const pic = (k, s = "") => `<img ${s || "src"}="${up}p74/mn/${k}.webp" width="520" height="520" alt="" decoding="async"${s ? "" : ' loading="lazy"'}>`;
  const group = (id, name, li) => `<div class="mg-n75"><h2><button type="button" aria-expanded="false" aria-controls="${id}"><span>${name}</span><i>${PL}</i></button></h2><div class="mw-n75" id="${id}"><ul>${li}</ul></div></div>`;
  const row = (h, name) => `<a class="mr-n75" href="${h}"><span>${name}</span>${AR}</a>`;
  const html = `<div class="mn75" id="mn75" dir="${l === "en" ? "ltr" : "rtl"}" hidden><div class="mv-n75"></div><nav class="ms-n75" aria-label="${t("menu")}"><i class="ln-n75" aria-hidden="true"></i><ul class="mp-n75">${CAT.map(([k, p, nm], i) => `<li><a href="${shop}?c=${k}" data-p="${p}"${i < 4 ? ` data-s='${JSON.stringify(Object.fromEntries(Object.entries(SET).map(([c, a]) => [c, a[i]])))}'` : ""}><span class="mi-n75">${pic(p, "data-src")}</span><b>${nm[n]}</b></a></li>`).join("")}</ul>
<div class="mc-n75">${group("mg-c", t("col"), COLS.map(([k, nm]) => `<li><a href="${shop}?collection=${k}" data-k="${k}">${sym(k)}<b dir="ltr">${nm}</b></a></li>`).join(""))}${group("mg-g", t("gui"), GUI.map(([k, nm]) => `<li><a href="${G}${k}/">${nm[n]}</a></li>`).join(""))}<div class="mh-n75"><h2 class="mo-n75">${t("house")}</h2>${row(shop, t("all"))}${row(sec("build"), t("des"))}${row(`${up}test74/${L}about/`, t("abo"))}</div></div>
<div class="mf-n75"><a class="mb-n75" href="${bk}"><span>${book}</span></a><div class="ml-n75" role="group" aria-label="${t("lang")}">${[["en", "English"], ["he", "עברית"], ["ar", "العربية"]].map(([k, nm]) => `<a href="#" lang="${k}" hreflang="${k}" data-l75="${k}"${k === l ? ' aria-current="true"' : ""}>${nm}</a>`).join("")}</div><div class="mk-n75">${soc}</div></div></nav></div>`;
  x = cutEl(cutEl(x, /<div[^>]*\bid="n69"[^>]*>/), /<div class="n69veil"[^>]*>/);
  x = x.replace(/<nav id="topnav"[^>]*>[\s\S]*?<\/nav>/, () => `<nav id="topnav" class="t75n" dir="${l === "en" ? "ltr" : "rtl"}"><button type="button" class="tr75" aria-expanded="false" aria-controls="mn75">${t("jew")}<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.500 1.500L6 6l4.500-4.500"/></svg></button><a href="${sec("build")}">${t("des")}</a><a href="${G}">${t("gui")}</a><a href="${up}test74/${L}about/">${t("abo")}</a></nav>`);
  return x.replace(/<\/head>/, () => `<link rel="stylesheet" href="${up}p74/menu75.css?v=${V}"></head>`).replace(/<\/body>/, () => `${html}<script src="${up}p74/menu75.js?v=${V}" data-close="${t("close")}" defer></script></body>`); }
