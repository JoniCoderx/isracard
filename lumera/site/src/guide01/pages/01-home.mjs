/* SILAVU — The Jewellery Guide: the entrance (/guide01/ and /guide01/he/). A film of the ICON ring, then the five chapters
   as an editorial index (each with what it holds and its most useful pages), a few questions people actually arrive with,
   and a quiet way to a private viewing. The chapter pages themselves are built by their own modules. */

const ORIGIN = "https://jonicoderx.github.io/isracard/guide01/";
const ORG = { "@type": "Organization", name: "SILAVU", url: "https://jonicoderx.github.io/isracard/" };
const arrow = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M14 1l5 4-5 4"/></svg>`;

const CH = [
  { id: "sizing", n: "01", path: "ring-size/", en: "Sizing", he: "מידות",
    line: { en: "Ring and bracelet sizes, measured properly at home and converted between systems, and what resizing can do.", he: "מידות טבעת וצמיד, מדידה נכונה בבית והמרה בין שיטות, ומה אפשר לעשות בשינוי מידה." },
    links: [["ring-size/", "Ring size", "מידת טבעת"], ["bracelet-size/", "Bracelet size", "מידת צמיד"], ["ring-resizing/", "Ring resizing", "שינוי מידת טבעת"]],
    img: { src: "@@/models/ring-900.jpg", set: "@@/models/ring-900.jpg 900w, @@/models/ring-1400.jpg 1400w", w: 900, h: 1125, cls: "",
      alt: { en: "A woman resting her hand against her cheek, wearing a fine diamond ring", he: "אישה מניחה את ידה על לחייה, עונדת טבעת יהלומים עדינה" } } },
  { id: "diamonds", n: "02", path: "diamonds/", en: "Diamonds", he: "יהלומים",
    line: { en: "The 4Cs without the jargon, what a carat really looks like, and a calm way to choose one stone.", he: "ארבעת ה־<bdi>C</bdi> בלי ז׳רגון, איך נראה קראט באמת, ודרך רגועה לבחור אבן אחת." },
    links: [["diamonds/4cs/", "The 4Cs", "ארבעת ה־C"], ["diamonds/carat-size/", "Carat size", "גודל בקראט"], ["diamonds/find-your-diamond/", "Find your diamond", "מצאו את היהלום שלכם"]],
    img: { src: "@@/cuts13/round-600.webp", set: "@@/cuts13/round-240.webp 240w, @@/cuts13/round-600.webp 600w", w: 600, h: 600, cls: "on-black",
      alt: { en: "A round brilliant diamond seen from above, its facets in black and white", he: "יהלום בחיתוך עגול מבריק במבט מלמעלה, הפאות שלו בשחור ולבן" } } },
  { id: "gemstones", n: "03", path: "gemstones/", en: "Gemstones", he: "אבני חן",
    line: { en: "Colour, rarity and durability of the coloured stones worth knowing, and the treatments that change how they are cared for.", he: "צבע, נדירות ועמידות של אבני החן הצבעוניות שכדאי להכיר, והטיפולים שמשנים את האופן שבו שומרים עליהן." },
    links: [["gemstones/", "The gemstone library", "ספריית אבני החן"], ["jewellery-care/#by-stone", "Caring for gemstones", "טיפול באבני חן"]],
    img: { src: "@@/img/blush-macro-900.jpg", set: "@@/img/blush-macro-640.jpg 640w, @@/img/blush-macro-900.jpg 900w", w: 900, h: 900, cls: "",
      alt: { en: "A rose-gold eternity band set all the way round with pink emerald-cut stones", he: "טבעת איטרניטי מזהב אדום, משובצת לכל היקפה באבנים ורודות בחיתוך אמרלד" } } },
  { id: "gold", n: "04", path: "gold/", en: "Gold", he: "זהב",
    line: { en: "Karats, colours and alloys, today's gold price, and what the metal in a piece is worth by weight.", he: "קראטים, גוונים וסגסוגות, מחיר הזהב היום, ומה שווה המתכת שבתכשיט לפי משקל." },
    links: [["gold/", "Karats and colours", "קראטים וגוונים"], ["gold-price/", "Gold price", "מחיר הזהב"], ["gold-calculator/", "Gold calculator", "מחשבון זהב"]],
    img: { src: "@@/img/promise-macro-900.jpg", set: "@@/img/promise-macro-640.jpg 640w, @@/img/promise-macro-900.jpg 900w", w: 900, h: 900, cls: "",
      alt: { en: "A sculpted yellow-gold ring with a single baguette diamond set into its curve", he: "טבעת מפוסלת מזהב צהוב עם יהלום באגט יחיד משובץ בקימור שלה" } } },
  { id: "care", n: "05", path: "jewellery-care/", en: "Care", he: "טיפול",
    line: { en: "Cleaning by metal and by stone, safe storage, repairs, inspections and resizing, after GIA guidance.", he: "ניקוי לפי מתכת ולפי אבן, אחסון בטוח, תיקונים, בדיקות ושינוי מידה, על פי הנחיות <bdi>GIA</bdi>." },
    links: [["jewellery-care/#finder", "Care finder", "מאתר הטיפול"], ["jewellery-care/#ritual", "The cleaning ritual", "טקס הניקוי"], ["ring-resizing/", "Ring resizing", "שינוי מידת טבעת"]],
    img: { src: "@@/noir42/05-atelier-640.webp", set: "@@/noir42/05-atelier-640.webp 640w, @@/noir42/05-atelier-1120.webp 1120w", w: 640, h: 800, cls: "",
      alt: { en: "A jeweller's bench with a loupe, tweezers and a pencil sketch of a SILAVU bracelet", he: "שולחן עבודה של צורף עם לופה, פינצטה וסקיצה בעיפרון של צמיד" } } },
];

const QS = [
  ["ring-size/", "What is my ring size, and how do I measure it at home?", "מה מידת הטבעת שלי, ואיך מודדים אותה בבית?"],
  ["diamonds/carat-size/", "How big does a one-carat diamond actually look?", "כמה גדול נראה יהלום של קראט אחד באמת?"],
  ["diamonds/4cs/", "Which of the 4Cs matters most for the money?", "איזה מארבעת ה־C הכי משפיע על המחיר?"],
  ["gold-price/", "What is gold worth today, by karat?", "כמה שווה זהב היום, לפי קראט?"],
  ["jewellery-care/#finder", "Can I clean an emerald, a pearl or an opal at home?", "אפשר לנקות אמרלד, פנינה או אופל בבית?"],
  ["ring-resizing/", "Can my ring be made smaller or larger?", "אפשר להקטין או להגדיל את הטבעת שלי?"],
];

function body(lang) {
  const he = lang === "he", P = he ? "he/" : "", t = (en, h) => (he ? h : en), L = (o) => (he ? o.he : o.en);
  const idx = CH.map((c, i) => `
      <li class="hx-i" data-ch="${c.id}" style="--o:${[0, 14, 5, 20, 9][i]}%">
        <a class="hx-a" href="@/${P}${c.path}"><span class="hx-n g-num">${c.n}</span><span class="hx-t" data-t="${L(c)}">${L(c)}</span></a>
        <p class="hx-d">${L(c.line)}</p>
        <ul class="hx-l">${c.links.map((l) => `<li><a href="@/${P}${l[0]}">${he ? l[2].replace("C", "<bdi>C</bdi>") : l[1]}</a></li>`).join("")}</ul>
        <figure class="hx-m ${c.img.cls}"><img src="${c.img.src}" srcset="${c.img.set}" sizes="62vw" width="${c.img.w}" height="${c.img.h}" alt="${L(c.img.alt)}" loading="lazy" decoding="async"></figure>
      </li>`).join("");
  const plate = CH.map((c, i) => `<img class="hx-p ${c.img.cls}${i ? "" : " on"}" data-ch="${c.id}" src="${c.img.src}" srcset="${c.img.set}" sizes="(min-width: 900px) 34vw, 1px" width="${c.img.w}" height="${c.img.h}" alt="" loading="${i ? "lazy" : "eager"}" decoding="async">`).join("");

  return `<link rel="stylesheet" href="@/assets/home.css">
<div class="hm">
<section class="hm-hero" aria-labelledby="hm-h">
  <figure class="hm-film">
    <video class="hm-v" muted loop playsinline preload="none" poster="@@/img/icon-film-poster.jpg" width="1080" height="1080" data-src="@@/v/icon-film.mp4" data-src-sm="@@/v/icon-film-720.mp4" aria-label="${t("The SILAVU ICON ring on black: out of the dark, over a black mirror, on black satin", "טבעת SILAVU ICON על שחור: מתוך החושך, מעל מראה שחורה, על סאטן שחור")}"></video>
    <figcaption><span>SILAVU ICON</span><button type="button" class="hm-pp" aria-pressed="false" hidden>${t("Pause film", "השהיית הסרט")}</button></figcaption>
  </figure>
  <div class="hm-t">
    <p class="g-k">${t("SILAVU · The Jewellery Guide", "<bdi>SILAVU</bdi> · מדריך התכשיטים")}</p>
    <h1 class="g-h1" id="hm-h">${t("A private atelier, a digital museum and a gemmology library.", "אטלייה פרטי, מוזיאון דיגיטלי וספריית גמולוגיה.")}</h1>
    <p class="g-lede">${t("Five chapters on what fine jewellery is made of and how to live with it: sizes measured properly, diamonds and coloured stones explained plainly, gold by karat and by price, and care that keeps a piece for a lifetime. Every page answers first, then goes as deep as you like.", "חמישה פרקים על ממה עשויים תכשיטים יקרים ואיך לחיות איתם: מידות שנמדדות נכון, יהלומים ואבני חן בהסבר פשוט, זהב לפי קראט ולפי מחיר, וטיפול ששומר על תכשיט לכל החיים. כל עמוד עונה קודם, ואחר כך מעמיק כמה שתרצו.")}</p>
    <div class="g-acts"><a class="g-btn solid" href="#chapters">${t("The chapters", "הפרקים")} ${arrow}</a><a class="g-btn" href="@/${P}diamonds/find-your-diamond/">${t("Find Your Diamond", "מצאו את היהלום שלכם")} ${arrow}</a></div>
  </div>
</section>

<section class="hm-idx" id="chapters" aria-labelledby="hx-h">
  <div class="g-wrap hx">
    <h2 class="g-k hx-k" id="hx-h">${t("The chapters", "הפרקים")}</h2>
    <ol class="hx-list" role="list">${idx}
    </ol>
    <div class="hx-plate" aria-hidden="true">${plate}</div>
  </div>
</section>

<section class="g-sec hm-q" aria-labelledby="hq-h">
  <div class="g-wrap hq">
    <div class="hq-h"><p class="g-k">${t("Begin with a question", "מתחילים בשאלה")}</p><h2 class="g-h2" id="hq-h">${t("What people come here to know.", "מה באים לכאן לדעת.")}</h2></div>
    <ul class="hq-list" role="list">${QS.map((q) => `<li><a href="@/${P}${q[0]}"><span>${he ? q[2].replace("C", "<bdi>C</bdi>") : q[1]}</span>${arrow}</a></li>`).join("")}</ul>
  </div>
</section>

<section class="hm-end" aria-labelledby="he-h">
  <div class="g-wrap he-in">
    <figure class="he-f"><img src="@@/noir42/08-gift-1120.webp" srcset="@@/noir42/08-gift-640.webp 640w, @@/noir42/08-gift-1120.webp 1120w" sizes="(min-width: 900px) 42vw, 100vw" width="1120" height="1400" alt="${t("A black SILAVU box handed across a candlelit table", "קופסת SILAVU שחורה מוגשת מעבר לשולחן לאור נרות")}" loading="lazy" decoding="async"></figure>
    <div class="he-t">
      <p class="g-k">${t("By appointment", "בתיאום מראש")}</p>
      <h2 class="g-h2" id="he-h">${t("When the reading is done, the pieces are better seen in person.", "כשהקריאה מסתיימת, את התכשיטים עדיף לראות מקרוב.")}</h2>
      <p class="g-prose">${t("SILAVU receives by appointment in Dubai and Tel Aviv. For a question this guide cannot answer about a particular piece, a specialist can.", "<bdi>SILAVU</bdi> מקבלת בתיאום מראש בדובאי ובתל אביב. לשאלה על תכשיט מסוים שהמדריך לא עונה עליה, מומחה יכול לעזור.")}</p>
      <div class="g-acts"><a class="g-btn solid" href="@@/test59/#concierge">${t("Book a Private Viewing", "קביעת פגישה פרטית")} ${arrow}</a><a class="g-btn" href="@@/test59/#collection">${t("Discover the Collection", "גלו את הקולקציה")} ${arrow}</a></div>
    </div>
  </div>
</section>
</div>`;
}

function ld(lang) {
  const he = lang === "he", P = he ? "he/" : "", url = ORIGIN + P, L = (o) => (he ? o.he : o.en);
  const name = he ? "מדריך התכשיטים של SILAVU" : "The SILAVU Jewellery Guide";
  return [
    { "@context": "https://schema.org", "@type": "WebSite", "@id": ORIGIN + "#guide", name, url, inLanguage: lang, publisher: ORG },
    { "@context": "https://schema.org", "@type": "CollectionPage", name, url, inLanguage: lang, isPartOf: { "@id": ORIGIN + "#guide" }, publisher: ORG,
      description: he ? "מדריך בחמישה פרקים: מידות, יהלומים, אבני חן, זהב וטיפול בתכשיטים." : "A guide in five chapters: sizing, diamonds, gemstones, gold and jewellery care.",
      mainEntity: { "@type": "ItemList", numberOfItems: CH.length, itemListElement: CH.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: L(c), url: url + c.path })) } },
  ];
}

// The Hebrew entrance points back to the English one as "./": the frame treats an empty "alt" as "no alternate", and
// "./" resolves to the guide root both as a link (../ + ./) and as a URL (dot segments are removed when parsed).
export default [
  { path: "", lang: "en", alt: "he/", chapter: null, mod: "home",
    title: "Jewellery Guide: Sizing, Diamonds, Gold & Care | SILAVU",
    description: "SILAVU's jewellery guide in five chapters: ring and bracelet sizing, diamonds and the 4Cs, gemstones, gold karats and prices, and caring for fine jewellery.",
    crumbs: [], og: "@@/img/icon-film-poster.jpg", schema: ld("en"), body: body("en") },
  { path: "he/", lang: "he", alt: "./", chapter: null, mod: "home",
    title: "מדריך התכשיטים: מידות, יהלומים, זהב וטיפול | SILAVU",
    description: "מדריך התכשיטים של SILAVU בחמישה פרקים: מידות טבעת וצמיד, יהלומים וארבעת ה־C, אבני חן, קראטים ומחירי זהב, וטיפול נכון בתכשיטים יקרים לאורך שנים.",
    crumbs: [], og: "@@/img/icon-film-poster.jpg", schema: ld("he"), body: body("he") },
];
