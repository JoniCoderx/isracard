/* SILAVU guide, chapter 02 — the diamond tools: The 4Cs, Carat Visualizer, Diamond Comparison, Natural vs Lab-Grown,
   Diamond Certificates, Find Your Diamond. English and Hebrew. Interactive parts: public/guide01/js/dtools*.js. */
const ORIGIN = "https://jonicoderx.github.io/isracard/guide01/";
const ORG = { "@type": "Organization", name: "SILAVU" };
const SHAPES = ["round", "oval", "emerald", "radiant", "cushion", "princess", "pear", "marquise", "asscher", "heart", "baguette", "trillion"];
const SLUG = (k) => (k === "emerald" ? "emerald-cut" : k);
const NAMES = {
  round: ["Round Brilliant", "בריליאנט עגול"], oval: ["Oval", "אובל"], emerald: ["Emerald Cut", "אמרלד"], radiant: ["Radiant", "רדיאנט"],
  cushion: ["Cushion", "קושן"], princess: ["Princess", "פרינסס"], pear: ["Pear", "טיפה"], marquise: ["Marquise", "מרקיזה"],
  asscher: ["Asscher", "אשר"], heart: ["Heart", "לב"], baguette: ["Baguette", "באגט"], trillion: ["Trillion", "טריליאן"]
};
const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const ARROW = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M14 1l5 4-5 4"/></svg>`;

const TOOLS = [
  ["4cs", "diamonds/4cs/", "The 4Cs", "ארבעת ה-C"],
  ["carat-size", "diamonds/carat-size/", "Carat Visualizer", "המחשת קראט"],
  ["compare", "diamonds/compare/", "Compare Shapes", "השוואת צורות"],
  ["lab-vs-natural", "diamonds/lab-vs-natural/", "Natural vs Lab-Grown", "טבעי מול מעבדה"],
  ["certificates", "diamonds/certificates/", "Certificates", "תעודות"],
  ["find-your-diamond", "diamonds/find-your-diamond/", "Find Your Diamond", "מצאו את היהלום שלכם"]
];
function toolNav(cur, he) {
  const pre = he ? "he/" : "";
  return `<nav class="dt-tools g-wrap" aria-label="${he ? "כלי היהלומים" : "Diamond tools"}"><span class="dt-tools-k">${he ? "כלי היהלומים" : "Diamond tools"}</span><ul>${TOOLS.map(([id, p, en, h]) =>
    `<li><a href="@/${pre}${p}"${id === cur ? ' aria-current="page"' : ""}>${he ? h : en}</a></li>`).join("")}</ul></nav>`;
}
function shapeLinks(he, list = SHAPES) {
  const pre = he ? "he/" : "";
  return list.map((k) => `<a href="@/${pre}diamonds/${SLUG(k)}/">${NAMES[k][he ? 1 : 0]}</a>`).join(he ? ", " : ", ");
}
function faq(items) {
  return `<div class="g-faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`;
}
function faqLD(items, lang) {
  return { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) };
}
function article(p, headline, extra = {}) {
  return { "@context": "https://schema.org", "@type": "Article", headline, description: p.description, inLanguage: p.lang === "he" ? "he" : "en-GB",
    mainEntityOfPage: ORIGIN + p.path, publisher: ORG, author: ORG, isPartOf: { "@type": "WebSite", name: "SILAVU — The Jewellery Guide", url: ORIGIN }, ...extra };
}
function closing(he, extra = "") {
  return `<section class="dt-close g-wrap"><div class="g-next"><p class="g-k">${he ? "הצעד הבא" : "When you are ready"}</p>
  <h2 class="g-h2">${he ? "יהלום נבחר בעיניים, לא בטבלה." : "A diamond is chosen with the eyes, not the spreadsheet."}</h2>
  <p class="g-lede">${he ? "הכלים כאן נותנים שפה ופרופורציה. ההחלטה עצמה נעשית מול אבנים אמיתיות, באור אמיתי, עם מי שיודע להראות את ההבדלים." : "These tools give you the vocabulary and the proportions. The decision itself is made in front of real stones, in real light, with someone who can show you the differences."}</p>
  <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">${he ? "קביעת פגישה פרטית" : "Book a private viewing"} ${ARROW}</a>${extra}</div></div></section>`;
}
const css = `<link rel="stylesheet" href="@/assets/dtools.css">`;
const SRC = {
  gia4c: ["GIA — the 4Cs of diamond quality", "https://4cs.gia.edu/"],
  giacut: ["GIA — diamond cut", "https://www.gia.edu/diamond-quality-factor"],
  gialab: ["GIA — identifying laboratory-grown diamonds", "https://www.gia.edu/identifying-lab-grown-diamonds"],
  giaproc: ["GIA — HPHT and CVD growth processes", "https://www.gia.edu/hpht-and-cvd-diamond-growth-processes"],
  gialgd: ["GIA — quality assessment for laboratory-grown diamonds (2025)", "https://www.gia.edu/gia-news-press/updated-laboratory-grown-diamond-services-to-launch-october-1"],
  giarc: ["GIA Report Check", "https://www.gia.edu/report-check-landing"],
  igi: ["IGI — International Gemological Institute", "https://www.igi.org/"],
  igiv: ["IGI — Verify Your Report", "https://www.igi.org/verify-your-report/"],
  ftc: ["US FTC — Jewelry Guides and advertising guidance", "https://www.ftc.gov/business-guidance/resources/loupe-advertising-diamond-gemstones-pearls"],
  iso: ["ISO/IEC 7810 — ID-1 card size (85.60 × 53.98 mm)", "https://www.iso.org/standard/70483.html"]
};
function sources(he, keys) {
  return `<aside class="dt-src g-wrap" aria-label="${he ? "מקורות" : "Sources"}"><p class="g-k">${he ? "איך אנחנו יודעים" : "How we know"}</p>
  <p class="g-small">${he ? "נכתב על ידי <bdi>SILAVU</bdi>, בית תכשיטים (דובאי · תל אביב), לצורכי מידע. העובדות נבדקו מול המקורות הראשוניים שלהלן; נבדק לאחרונה בדצמבר 2026." : "Written by SILAVU, a jewellery house (Dubai · Tel Aviv), to inform. Facts were checked against the primary sources below; last reviewed December 2026."}</p>
  <ul>${keys.map((k) => `<li><a href="${SRC[k][1]}" target="_blank" rel="noopener"><bdi>${SRC[k][0]}</bdi></a></li>`).join("")}</ul></aside>`;
}

/* ================================================================= 1. THE 4Cs ================================================================ */
const GRADES_C = "DEFGHIJKLMNOPQRSTUVWXYZ".split("");
function colourBand(c, he) {
  const i = GRADES_C.indexOf(c);
  if (i < 3) return he ? "חסר צבע" : "Colourless"; if (i < 7) return he ? "כמעט חסר צבע" : "Near colourless"; if (i < 10) return he ? "גוון קלוש" : "Faint";
  if (i < 15) return he ? "גוון קל מאוד" : "Very light"; return he ? "גוון קל" : "Light";
}
const CLAR = [
  ["FL", "Flawless", "ללא פגם", "No inclusions and no blemishes visible to a skilled grader at 10×.", "אין פנימיות ואין פגמים חיצוניים הנראים לגרדר מיומן בהגדלה של 10×."],
  ["IF", "Internally Flawless", "ללא פגם פנימי", "No inclusions at 10×; only insignificant surface blemishes.", "אין פנימיות בהגדלה של 10×; לכל היותר פגמי פני שטח זניחים."],
  ["VVS1", "Very, Very Slightly Included 1", "VVS1", "Minute inclusions, extremely difficult to see at 10×.", "פנימיות זעירות, קשות מאוד לאיתור גם בהגדלה."],
  ["VVS2", "Very, Very Slightly Included 2", "VVS2", "Minute inclusions, very difficult to see at 10×.", "פנימיות זעירות, קשות לאיתור בהגדלה."],
  ["VS1", "Very Slightly Included 1", "VS1", "Minor inclusions, difficult to see at 10×.", "פנימיות קטנות שקשה לראות בהגדלה."],
  ["VS2", "Very Slightly Included 2", "VS2", "Minor inclusions, somewhat easy to see at 10×; usually not visible to the eye.", "פנימיות קטנות שנמצאות בהגדלה בלי מאמץ רב; לרוב אינן נראות לעין."],
  ["SI1", "Slightly Included 1", "SI1", "Noticeable inclusions at 10×; sometimes visible to a careful eye, depending on shape and size.", "פנימיות בולטות בהגדלה; לעיתים נראות לעין קפדנית, תלוי בצורה ובגודל."],
  ["SI2", "Slightly Included 2", "SI2", "Noticeable, easy to see at 10×; more often visible face-up.", "פנימיות בולטות שקל לראות בהגדלה; נראות לעין לעיתים קרובות יותר."],
  ["I1", "Included 1", "I1", "Obvious at 10×; may affect transparency and brilliance.", "פנימיות ברורות בהגדלה, שעשויות לפגוע בשקיפות ובברק."],
  ["I2", "Included 2", "I2", "Obvious inclusions that affect transparency and brilliance.", "פנימיות ברורות הפוגעות בשקיפות ובברק."],
  ["I3", "Included 3", "I3", "Obvious inclusions that can also affect durability.", "פנימיות ברורות שעלולות לפגוע גם בעמידות האבן."]
];
function body4cs(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  const chips = GRADES_C.map((c, i) => `<button type="button" class="dt-cchip" data-c="${i}" aria-pressed="${c === "G" ? "true" : "false"}"><span class="dt-cimg"><img src="@@/cuts13/round-240.webp" alt="" width="240" height="240" decoding="async" style="--t:${(i / 22).toFixed(3)}"></span><b>${c}</b></button>`).join("");
  return `${css}
<article class="dt dt-4cs" data-dt="4cs">
<header class="dt-hero g-wrap">
  <p class="g-k">${L("Diamonds · The 4Cs", "יהלומים · ארבעת ה-C")}</p>
  <h1 class="g-h1">${L("The 4Cs, seen rather than recited", "ארבעת ה-<bdi>C</bdi>, לראות ולא רק לשנן")}</h1>
  <p class="g-lede dt-answer">${L(
    "The 4Cs are <strong>cut, colour, clarity and carat weight</strong> — the shared language, devised and standardised by the Gemological Institute of America (GIA), that every major laboratory uses to describe a polished diamond. Cut decides how the stone handles light. Colour measures the absence of tint on a D-to-Z scale. Clarity records inclusions and blemishes from Flawless to I3 at 10× magnification. Carat is simply weight: one carat is 0.2 g. Cut affects beauty most; a common value-minded balance is an excellent cut with G–H colour and an eye-clean VS2–SI1.",
    "ארבעת ה-<bdi>C</bdi> הם <strong>ליטוש (<bdi>Cut</bdi>), צבע (<bdi>Colour</bdi>), ניקיון (<bdi>Clarity</bdi>) ומשקל בקראט (<bdi>Carat</bdi>)</strong> — השפה המשותפת שפיתח וקבע המכון הגמולוגי של אמריקה (<bdi>GIA</bdi>), ושכל המעבדות הגדולות משתמשות בה לתיאור יהלום מלוטש. הליטוש קובע איך האבן מטפלת באור. הצבע מודד עד כמה האבן נקייה מגוון, בסולם <bdi>D</bdi> עד <bdi>Z</bdi>. הניקיון מתעד פנימיות ופגמים, מ-<bdi>Flawless</bdi> ועד <bdi>I3</bdi>, בהגדלה של 10×. והקראט הוא פשוט משקל: קראט אחד שווה 0.2 גרם. הליטוש משפיע הכי הרבה על היופי; איזון משתלם נפוץ הוא ליטוש מצוין, צבע <bdi>G</bdi>–<bdi>H</bdi> וניקיון <bdi>VS2</bdi>–<bdi>SI1</bdi> שנקי לעין.")}</p>
  <ol class="dt-4idx">
    <li><a href="#cut"><b>${L("Cut", "ליטוש")}</b><span>${L("Light, measured", "האור, במדידה")}</span></a></li>
    <li><a href="#colour"><b>${L("Colour", "צבע")}</b><span>D → Z</span></a></li>
    <li><a href="#clarity"><b>${L("Clarity", "ניקיון")}</b><span>FL → I3</span></a></li>
    <li><a href="#carat"><b>${L("Carat", "קראט")}</b><span>${L("1 ct = 0.2 g", "1 קראט = 0.2 גרם")}</span></a></li>
  </ol>
</header>
${toolNav("4cs", he)}

<section class="g-sec dt-cut" id="cut" aria-labelledby="h-cut">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
    <p class="g-k">${L("I · Cut", "I · ליטוש")}</p>
    <h2 class="g-h2" id="h-cut">${L("Cut is the only C a person decides", "הליטוש הוא ה-<bdi>C</bdi> היחיד שאדם מחליט עליו")}</h2>
    <div class="g-prose">
      <p>${L("Colour, clarity and much of the weight are given by nature or by the growth process. Cut — the angles, proportions and finish a cutter chooses — decides how much of the light entering the stone comes back to your eye as <strong>brightness</strong> (white light), <strong>fire</strong> (flashes of spectral colour) and <strong>scintillation</strong> (the sparkle and pattern of light and dark as the stone or you move).",
        "צבע, ניקיון ורוב המשקל נקבעים בטבע או בתהליך הגידול. הליטוש — הזוויות, הפרופורציות והגימור שבוחר המלטש — קובע כמה מהאור שנכנס לאבן חוזר אל העין כ<strong>ברק</strong> (אור לבן), כ<strong>אש</strong> (הבזקי צבעי קשת) וכ<strong>נצנוץ</strong> (משחק האור והצל כשהאבן או המתבונן זזים).")}</p>
      <p>${L("The physics is precise. Diamond has a refractive index of about 2.42, so light striking an inner facet at more than about <strong>24.4°</strong> from the perpendicular — the critical angle — cannot escape and is totally reflected. A well-cut pavilion is angled so light entering the top meets the lower facets beyond that angle twice and is sent back up. Too shallow, and much of it slips out at low angles or through the bottom; too deep, and it strikes the second facet too steeply and leaks out of the side of the pavilion.",
        "הפיזיקה כאן מדויקת. מקדם השבירה של יהלום הוא כ-2.42, ולכן אור הפוגע בפאה פנימית בזווית של יותר מ-<strong>24.4°</strong> מהאנך — הזווית הקריטית — אינו יכול לצאת ומוחזר כולו. פביליון (החלק התחתון) מלוטש היטב מוטה כך שאור שנכנס מלמעלה פוגע בפאות התחתונות מעבר לזווית הזו פעמיים, ונשלח חזרה למעלה. רדוד מדי — וחלק גדול ממנו בורח בזוויות נמוכות או דרך התחתית; עמוק מדי — והוא פוגע בפאה השנייה בזווית תלולה מדי ודולף מצד הפביליון.")}</p>
    </div>
  </div>
  <figure class="dt-ray" data-ray>
    <div class="dt-ray-stage"><svg class="dt-ray-svg" viewBox="-1.3 -1.25 2.6 2.15" role="img" aria-label="${L("Cross-section of a round brilliant with traced light rays", "חתך של בריליאנט עגול עם קרני אור במעקב")}"></svg></div>
    <div class="dt-ctl">
      <label for="ray-pa"><span>${L("Pavilion angle", "זווית הפביליון")}</span><output id="ray-pa-o" class="g-num">40.8°</output></label>
      <input type="range" id="ray-pa" min="34" max="50" step="0.25" value="40.75">
      <label for="ray-tl"><span>${L("Light direction", "כיוון האור")}</span><output id="ray-tl-o" class="g-num">0°</output></label>
      <input type="range" id="ray-tl" min="-15" max="15" step="1" value="0">
    </div>
    <p class="dt-ray-out" aria-live="polite" id="ray-out">${L("Move the pavilion angle to see how the stone returns or loses light.", "הזיזו את זווית הפביליון כדי לראות איך האבן מחזירה או מאבדת אור.")}</p>
    <figcaption class="g-small">${L("A two-dimensional model, calculated live with Snell's law (n = 2.417, critical angle 24.4°), crown angle 34.5°, table 57%. Gold rays leave through the top within 30° of vertical, towards a viewer; grey rays leave elsewhere. It ignores partial reflection, dispersion and the third dimension, so treat the percentage as an illustration, not a grade.",
      "מודל דו-ממדי, מחושב בזמן אמת לפי חוק סנל (<bdi>n = 2.417</bdi>, זווית קריטית 24.4°), זווית כתר 34.5°, שולחן 57%. קרניים בזהב יוצאות מלמעלה בטווח של 30° מהאנך, לכיוון המתבונן; קרניים באפור יוצאות למקום אחר. המודל מתעלם מהחזרה חלקית, מנפיצה ומהממד השלישי — האחוז הוא המחשה, לא דירוג.")}</figcaption>
  </figure>
 </div>
 <div class="g-wrap dt-after">
  <h3 class="g-h3">${L("How cut is graded", "איך מדרגים ליטוש")}</h3>
  <div class="g-prose"><p>${L("For standard round brilliants in the D-to-Z range, GIA issues an overall cut grade on a five-step scale. It weighs the stone's predicted brightness, fire and scintillation together with its weight relative to its diameter, durability (a very thin girdle, for instance), polish and symmetry. No single number makes a grade: a pavilion angle that is ideal with one crown angle can be mediocre with another. For fancy shapes GIA does not give an overall cut grade; the report lists polish and symmetry, and the rest is judged by eye.",
    "עבור בריליאנטים עגולים סטנדרטיים בטווח <bdi>D</bdi>–<bdi>Z</bdi>, <bdi>GIA</bdi> מעניק דירוג ליטוש כולל בסולם של חמש דרגות. הדירוג שוקל את הברק, האש והנצנוץ הצפויים יחד עם המשקל ביחס לקוטר, העמידות (למשל חגורה דקה מדי), הליטוש והסימטריה. אין מספר בודד שקובע דירוג: זווית פביליון מצוינת עם זווית כתר אחת עשויה להיות בינונית עם אחרת. לצורות פנסי <bdi>GIA</bdi> אינו נותן דירוג ליטוש כולל; התעודה מציינת ליטוש וסימטריה, וכל השאר נשפט בעין.")}</p></div>
  <div class="g-table-wrap"><table class="g-table">
    <thead><tr><th>${L("GIA cut grade", "דירוג ליטוש GIA")}</th><th>${L("In plain words", "במילים פשוטות")}</th></tr></thead>
    <tbody>
      <tr><td>Excellent</td><td>${L("Balanced proportions; bright, even, lively face-up pattern.", "פרופורציות מאוזנות; תבנית בהירה, אחידה ומלאת חיים.")}</td></tr>
      <tr><td>Very Good</td><td>${L("Close to Excellent; small compromises few people notice unaided.", "קרוב למצוין; פשרות קטנות שמעטים מבחינים בהן בעין.")}</td></tr>
      <tr><td>Good</td><td>${L("Noticeably less bright; often cut to save weight.", "פחות בהיר באופן מורגש; לעיתים קרובות מלוטש לשמירת משקל.")}</td></tr>
      <tr><td>Fair</td><td>${L("Dark or watery areas; light visibly leaks.", "אזורים כהים או \"מימיים\"; דליפת אור נראית לעין.")}</td></tr>
      <tr><td>Poor</td><td>${L("Dull, with obvious light loss.", "עמום, עם אובדן אור ברור.")}</td></tr>
    </tbody></table></div>
  <p class="g-small">${L("Proportions seen often in top-graded rounds (approximate, for orientation only): pavilion angle about 40.6–41°, crown angle about 33.5–35.5°, table about 54–58%, total depth about 59–62.5%.", "פרופורציות שנפוצות בבריליאנטים בדירוג הגבוה (משוער, להתמצאות בלבד): זווית פביליון כ-40.6°–41°, זווית כתר כ-33.5°–35.5°, שולחן כ-54%–58%, עומק כולל כ-59%–62.5%.")}</p>
 </div>
</section>

<section class="g-sec dt-colour" id="colour" aria-labelledby="h-col">
 <div class="g-wrap">
  <p class="g-k">${L("II · Colour", "II · צבע")}</p>
  <h2 class="g-h2" id="h-col">${L("Colour is measured by what is missing", "צבע נמדד במה שחסר")}</h2>
  <div class="g-prose"><p>${L("In the normal range, the finest diamonds have no colour at all. The D-to-Z scale grades how much faint yellow or brown body colour a stone shows, from D (none) to Z (light yellow or brown). Graders judge it with the stone <strong>face-down on a white tray</strong>, under standardised daylight-equivalent light, against master stones of known grade — because face-up, the stone's own sparkle hides its tint. Beyond Z, and in vivid blues, pinks or yellows, diamonds are graded on a separate fancy-colour system.",
    "בטווח הרגיל, היהלומים המשובחים ביותר חסרי צבע לחלוטין. סולם <bdi>D</bdi>–<bdi>Z</bdi> מדרג כמה גוון צהבהב או חום קלוש יש לאבן, מ-<bdi>D</bdi> (ללא גוון) ועד <bdi>Z</bdi> (צהוב או חום בהיר). הגרדרים בוחנים את האבן <strong>כשהיא הפוכה על מגש לבן</strong>, באור סטנדרטי דמוי אור יום, מול אבני השוואה בדירוג ידוע — כי כשהיא מונחת על פניה, הנצנוץ של האבן מסתיר את הגוון. מעבר ל-<bdi>Z</bdi>, ובגוונים עזים של כחול, ורוד או צהוב, יהלומים מדורגים בשיטה נפרדת של צבעי פנסי.")}</p></div>
  <div class="dt-colour-tool" data-colour>
    <div class="dt-cstage" data-bg="dark">
      <img class="dt-cbig" src="@@/cuts13/round-600.webp" alt="${L("Round brilliant diamond tinted to illustrate colour grade G", "יהלום בריליאנט עגול בגוון הממחיש דרגת צבע G")}" width="600" height="600" decoding="async" style="--t:${(3 / 22).toFixed(3)}">
      <div class="dt-cread" aria-live="polite"><b class="dt-cg">G</b><span class="dt-cb">${L("Near colourless", "כמעט חסר צבע")}</span></div>
      <button type="button" class="dt-cbg" aria-pressed="false">${L("View on white", "הצגה על רקע לבן")}</button>
    </div>
    <div class="dt-cscale" role="group" aria-label="${L("Colour grades D to Z", "דרגות צבע D עד Z")}">${chips}</div>
    <div class="dt-cbands" aria-hidden="true"><span style="--n:3">${L("Colourless", "חסר צבע")}</span><span style="--n:4">${L("Near colourless", "כמעט חסר צבע")}</span><span style="--n:3">${L("Faint", "קלוש")}</span><span style="--n:5">${L("Very light", "קל מאוד")}</span><span style="--n:8">${L("Light", "קל")}</span></div>
    <p class="g-small dt-honest">${L("An honest limit: no screen can show a true colour grade. Displays differ in white point and brightness, and the difference between neighbouring grades is subtle enough that trained graders need master stones and controlled light to call it. The tints here are exaggerated and only show the direction of the scale.",
      "גבול כן: אף מסך אינו יכול להציג דרגת צבע אמיתית. מסכים שונים זה מזה בנקודת הלבן ובבהירות, וההבדל בין דרגות סמוכות עדין עד כדי כך שגם גרדרים מיומנים זקוקים לאבני השוואה ולתאורה מבוקרת. הגוונים כאן מוגזמים, והם מראים רק את כיוון הסולם.")}</p>
  </div>
  <div class="dt-cols3">
    <div><h3 class="g-h3">${L("Where the eye stops noticing", "איפה העין מפסיקה להבחין")}</h3><p>${L("Most people cannot tell neighbouring grades apart face-up, especially once a stone is mounted. Colour shows more in large stones, in step cuts with open tables, and at the points of pears, marquises and hearts.", "רוב האנשים אינם מבחינים בין דרגות סמוכות כשהאבן על פניה, במיוחד אחרי שיבוץ. הצבע בולט יותר באבנים גדולות, בליטושי מדרגות עם שולחן פתוח ובחודים של טיפה, מרקיזה ולב.")}</p></div>
    <div><h3 class="g-h3">${L("The metal changes the picture", "המתכת משנה את התמונה")}</h3><p>${L("White gold and platinum frame a stone in cool light and make tint easier to see; yellow and rose gold warm everything around the diamond, so a near-colourless or faint grade can look entirely at home.", "זהב לבן ופלטינה ממסגרים את האבן באור קריר ומקלים על זיהוי גוון; זהב צהוב ואדום מחממים את כל מה שסביב היהלום, כך שדרגה כמעט חסרת צבע או קלושה יכולה להיראות טבעית לגמרי.")}</p></div>
    <div><h3 class="g-h3">${L("Fluorescence is separate", "פלואורסצנציה היא עניין נפרד")}</h3><p>${L("Many diamonds glow, usually blue, under ultraviolet light. Reports list it (None to Very Strong) but it is not part of the colour grade. In most stones it has no visible effect in normal light.", "יהלומים רבים זוהרים, לרוב בכחול, באור אולטרה-סגול. התעודות מציינות זאת (מ-<bdi>None</bdi> ועד <bdi>Very Strong</bdi>), אבל זה אינו חלק מדרגת הצבע. ברוב האבנים אין לכך השפעה נראית באור רגיל.")}</p></div>
  </div>
 </div>
</section>

<section class="g-sec dt-clarity" id="clarity" aria-labelledby="h-cla">
 <div class="g-wrap dt-cla">
  <div class="dt-copy">
    <p class="g-k">${L("III · Clarity", "III · ניקיון")}</p>
    <h2 class="g-h2" id="h-cla">${L("Clarity is a stone's fingerprint", "הניקיון הוא טביעת האצבע של האבן")}</h2>
    <div class="g-prose">
      <p>${L("Almost every diamond carries traces of how it formed: <strong>inclusions</strong> inside (crystals of other minerals, tiny fractures called feathers, clusters of pinpoints called clouds) and <strong>blemishes</strong> on the surface. Clarity grades judge their size, number, position, nature and relief as seen by a trained grader at 10× magnification — not what you see with the naked eye.",
        "כמעט כל יהלום נושא עקבות של היווצרותו: <strong>פנימיות</strong> בתוך האבן (גבישים של מינרלים אחרים, סדקים זעירים שנקראים \"נוצות\", צבירי נקודות שנקראים \"עננים\") ו<strong>פגמים</strong> על פני השטח. דרגת הניקיון שופטת את גודלם, מספרם, מיקומם, אופיים ובולטותם כפי שגרדר מיומן רואה אותם בהגדלה של 10× — לא את מה שרואים בעין בלתי מזוינת.")}</p>
      <p>${L("Choose a grade and move the loupe over the stone. The inclusions shown are representative types placed by hand to illustrate each grade — every real diamond's plot is unique.",
        "בחרו דרגה והזיזו את הזכוכית המגדלת על פני האבן. הפנימיות המוצגות הן סוגים מייצגים שמוקמו ביד כדי להמחיש כל דרגה — מפת הפנימיות של כל יהלום אמיתי היא ייחודית.")}</p>
    </div>
  </div>
  <div class="dt-cla-ctl">
    <div class="dt-clist" role="group" aria-label="${L("Clarity grades", "דרגות ניקיון")}">${CLAR.map((c, i) => `<button type="button" data-g="${i}" aria-pressed="${i === 5 ? "true" : "false"}"><bdi>${c[0]}</bdi></button>`).join("")}</div>
    <p class="dt-cdesc" aria-live="polite"><b><bdi>${CLAR[5][0]}</bdi></b> — ${he ? CLAR[5][4] : CLAR[5][3]}</p>
    <ul class="dt-ilegend"></ul>
  </div>
  <figure class="dt-loupe-fig" data-clarity>
    <div class="dt-lstage">
      <div class="dt-lscene"><img src="@@/cuts13/round-600.webp" alt="${L("Round diamond with representative inclusions for the selected clarity grade", "יהלום עגול עם פנימיות מייצגות לדרגת הניקיון שנבחרה")}" width="600" height="600" decoding="async"><svg class="dt-inc" viewBox="0 0 100 100" aria-hidden="true"></svg></div>
    </div>
    <figcaption class="g-small">${L("Drag the loupe, tap the stone, or focus the loupe and use the arrow keys.", "גררו את הזכוכית המגדלת, הקישו על האבן, או מקדו את הזכוכית והשתמשו במקשי החצים.")}</figcaption>
  </figure>
 </div>
 <div class="g-wrap dt-after">
  <div class="g-table-wrap"><table class="g-table dt-ctable">
    <thead><tr><th>${L("Grade", "דרגה")}</th><th class="nm">${L("Name", "שם")}</th><th>${L("At 10× magnification", "בהגדלה של 10×")}</th></tr></thead>
    <tbody>${CLAR.map((c) => `<tr><td><bdi>${c[0]}</bdi></td><td class="nm">${he ? `<bdi>${c[1]}</bdi>` : c[1]}</td><td class="wrap">${he ? c[4] : c[3]}</td></tr>`).join("")}</tbody></table></div>
  <p class="g-small">${L("“Eye-clean” is not a grade: whether inclusions are visible without magnification depends on their position, colour and the shape. Brilliant cuts (round, oval, cushion, radiant) disguise inclusions far better than step cuts (emerald, Asscher, baguette), whose open, mirror-like facets show what is inside.",
    "\"נקי לעין\" אינו דרגה: האם פנימיות נראות בלי הגדלה תלוי במיקומן, בצבען ובצורת האבן. ליטושי בריליאנט (עגול, אובל, קושן, רדיאנט) מסווים פנימיות הרבה יותר טוב מליטושי מדרגות (אמרלד, אשר, באגט), שפאותיהם הפתוחות, דמויות המראה, חושפות את מה שבפנים.")}</p>
 </div>
</section>

<section class="g-sec dt-carat" id="carat" aria-labelledby="h-car">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
    <p class="g-k">${L("IV · Carat", "IV · קראט")}</p>
    <h2 class="g-h2" id="h-car">${L("Carat is weight, not size", "קראט הוא משקל, לא גודל")}</h2>
    <div class="g-prose">
      <p>${L("One metric carat is exactly <strong>200 milligrams (0.2 g)</strong>, divided into 100 points: a 0.75 ct stone is a “seventy-five pointer”. Because size grows with the cube root of weight, doubling the weight does not double what you see. A well-cut 1 ct round measures about 6.4–6.5 mm across; a 2 ct round only about 8.1–8.2 mm.",
        "קראט מטרי אחד שווה בדיוק <strong>200 מיליגרם (0.2 גרם)</strong>, והוא מחולק ל-100 נקודות: אבן של 0.75 קראט היא \"שבעים וחמש נקודות\". מכיוון שהגודל גדל לפי שורש שלישי של המשקל, הכפלת המשקל אינה מכפילה את מה שרואים. בריליאנט עגול מלוטש היטב של קראט אחד הוא בקוטר של כ-6.4–6.5 מ\"מ; של שני קראט — רק כ-8.1–8.2 מ\"מ.")}</p>
    </div>
    <div class="dt-ctl dt-carat-ctl">
      <label for="ct-w"><span>${L("Weight", "משקל")}</span><output id="ct-w-o" class="g-num">1.00 ct</output></label>
      <input type="range" id="ct-w" min="0.25" max="5" step="0.05" value="1">
    </div>
    <dl class="dt-facts g-num" aria-live="polite">
      <div><dt>${L("Grams", "גרמים")}</dt><dd data-o="g">0.200 g</dd></div>
      <div><dt>${L("Points", "נקודות")}</dt><dd data-o="pt">100</dd></div>
      <div><dt>${L("Round, approx. diameter", "קוטר משוער, עגול")}</dt><dd data-o="mm">6.5 mm</dd></div>
      <div><dt>${L("Face-up area vs 1 ct", "שטח פנים ביחס ל-1 קראט")}</dt><dd data-o="ar">100%</dd></div>
    </dl>
    <p class="g-small">${L("Diameters are approximate and depend on proportions. See every shape, true to scale, in the", "הקטרים משוערים ותלויים בפרופורציות. כל הצורות, בקנה מידה אמיתי, ב")} <a href="@/${pre}diamonds/carat-size/">${L("Carat Visualizer", "המחשת הקראט")}</a>.</p>
  </div>
  <figure class="dt-cview" data-caratmini>
    <svg viewBox="-7 -7 14 14" role="img" aria-label="${L("Outline of the selected weight compared with a one-carat round", "קו המתאר של המשקל שנבחר בהשוואה לבריליאנט של קראט אחד")}"><circle class="cur" r="3.25"/><circle class="ref" r="3.25"/><text class="lbl cl" x="0" y="4.6" text-anchor="middle">1.00 ct</text></svg>
    <figcaption class="g-small">${L("Dashed: 1 ct round (≈ 6.5 mm). Solid: the weight you choose.", "קו מקווקו: עגול של קראט אחד (≈ 6.5 מ\"מ). קו מלא: המשקל שבחרתם.")}</figcaption>
  </figure>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-bal">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
    <h2 class="g-h2" id="h-bal">${L("Balancing the four", "איזון בין הארבעה")}</h2>
    <div class="g-prose">
      <p>${L("The Cs are not equal in what you see. A beautifully cut stone a grade or two lower in colour and clarity usually looks livelier than a top-colour, top-clarity stone that is poorly cut. Prices also rise steeply at round-number weights such as 1.00 and 2.00 ct, so a stone just below them can look the same for less.",
        "ה-<bdi>C</bdi>-ים אינם שווים במה שרואים. אבן מלוטשת להפליא, נמוכה בדרגה או שתיים בצבע ובניקיון, נראית בדרך כלל חיה יותר מאבן בצבע ובניקיון העליונים שמלוטשת גרוע. המחירים גם קופצים בחדות במשקלים עגולים כמו 1.00 ו-2.00 קראט, כך שאבן מעט מתחתם יכולה להיראות זהה במחיר נמוך יותר.")}</p>
      <p>${L("Shape changes the balance too: compare them in the", "גם הצורה משנה את האיזון: השוו ביניהן ב")} <a href="@/${pre}diamonds/compare/">${L("Diamond Comparison", "השוואת היהלומים")}</a>, ${L("read what a grading report records in", "קראו מה תעודת דירוג מתעדת ב")} <a href="@/${pre}diamonds/certificates/">${L("Diamond Certificates", "תעודות יהלומים")}</a>, ${L("or let five questions narrow it down in", "או תנו לחמש שאלות לצמצם את הבחירה ב")} <a href="@/${pre}diamonds/find-your-diamond/">${L("Find Your Diamond", "מצאו את היהלום שלכם")}</a>.</p>
      <p>${L("Each shape has its own page: ", "לכל צורה עמוד משלה: ")}${shapeLinks(he)}.</p>
    </div>
    <div class="g-table-wrap"><table class="g-table dt-wraptbl"><caption class="g-small">${L("Where to be stricter, by shape — general guidance, not a rule", "איפה להקפיד יותר, לפי צורה — הנחיה כללית, לא כלל")}</caption>
      <thead><tr><th>${L("Shapes", "צורות")}</th><th>${L("Clarity", "ניקיון")}</th><th>${L("Colour", "צבע")}</th></tr></thead>
      <tbody>
        <tr><td>${L("Round, oval, cushion, radiant", "עגול, אובל, קושן, רדיאנט")}</td><td>${L("Most forgiving: inclusions hide in the sparkle", "הכי סלחניות: פנימיות נבלעות בנצנוץ")}</td><td>${L("Hide faint tint well", "מסתירות גוון קלוש היטב")}</td></tr>
        <tr><td>${L("Emerald, Asscher, baguette", "אמרלד, אשר, באגט")}</td><td>${L("Strictest: open step facets reveal the interior", "הכי תובעניות: פאות המדרגות הפתוחות חושפות את הפנים")}</td><td>${L("Show tint more clearly", "מציגות גוון בבירור רב יותר")}</td></tr>
        <tr><td>${L("Pear, marquise, heart, princess, trillion", "טיפה, מרקיזה, לב, פרינסס, טריליאן")}</td><td>${L("Avoid inclusions near the points", "הימנעו מפנימיות ליד החודים")}</td><td>${L("Tint gathers at the tips", "הגוון מתרכז בקצוות")}</td></tr>
      </tbody></table></div>
  </div>
  <div>
    <h2 class="g-h2 dt-faqh">${L("Questions", "שאלות")}</h2>
    ${faq(FAQ_4CS(he))}
  </div>
 </div>
</section>
${sources(he, ["gia4c", "giacut", "gialgd"])}
${closing(he, `<a class="g-btn" href="@/${pre}diamonds/find-your-diamond/">${L("Find your diamond", "מצאו את היהלום שלכם")}</a>`)}
</article>`;
}
const FAQ_4CS = (he) => he ? [
  ["איזה מארבעת ה-C הכי חשוב?", "לרוב — הליטוש, כי הוא קובע כמה אור האבן מחזירה. ליטוש מצוין גורם לדרגות צבע וניקיון בינוניות להיראות טוב, וליטוש חלש מעמעם גם אבן בדרגות גבוהות."],
  ["האם אפשר לראות הבדל בין דרגות צבע סמוכות?", "כמעט אף פעם לא כשהאבן על פניה ובמיוחד לא אחרי שיבוץ. גרדרים משווים אבן הפוכה על רקע לבן מול אבני השוואה, באור מבוקר."],
  ["האם יהלום בדרגת VS2 נקי לעין?", "לעיתים קרובות כן בליטושי בריליאנט בגדלים בינוניים, אבל אין לכך ערובה: זה תלוי במיקום הפנימיות ובצורה. בליטושי מדרגות פנימיות בולטות יותר."],
  ["האם יותר קראטים פירושם יהלום שנראה גדול יותר?", "לא בהכרח. שני יהלומים באותו משקל יכולים להיראות שונים בגודלם לפי הצורה והפרופורציות; אבן עמוקה מדי \"מסתירה\" משקל בתחתיתה."],
  ["האם יהלומי מעבדה מדורגים לפי אותם ארבעה C?", "ב-<bdi>IGI</bdi> ובמעבדות רבות — כן. <bdi>GIA</bdi> עבר מאוקטובר 2025 להערכה של <bdi>Premium</bdi> או <bdi>Standard</bdi> לאבני מעבדה, במקום דרגות צבע וניקיון פרטניות. פרטים בעמוד תעודות היהלומים."],
  ["מה זה ה-C החמישי?", "אין C חמישי רשמי. בענף משתמשים בביטוי לעיתים עבור התעודה (<bdi>Certificate</bdi>) או עבור שיקולים כמו מקור — אבל הסולמות המוכרים הם ארבעה."],
  ["האם פלואורסצנציה היא חלק מארבעת ה-C?", "לא. היא מצוינת בנפרד בתעודה. ברוב האבנים אין לה השפעה נראית באור רגיל, ובמקרים נדירים של פלואורסצנציה חזקה מאוד האבן עשויה להיראות מעט עכורה."]
] : [
  ["Which of the 4Cs matters most?", "Usually cut, because it decides how much light the stone returns. Excellent cut makes middling colour and clarity look good; poor cut dulls even a top-grade stone."],
  ["Can you see the difference between neighbouring colour grades?", "Almost never face-up, and even less once a stone is set. Graders compare a stone face-down on white against master stones in controlled light."],
  ["Is a VS2 diamond eye-clean?", "Often, in brilliant cuts of moderate size, but not always: it depends on where the inclusions sit and on the shape. In step cuts inclusions are easier to see."],
  ["Does a higher carat weight mean a bigger-looking diamond?", "Not necessarily. Two stones of the same weight can look different in size because of shape and proportions; a stone cut too deep hides weight underneath."],
  ["Are lab-grown diamonds graded on the same 4Cs?", "At IGI and many other laboratories, yes. Since October 2025 GIA instead describes lab-grown stones as “Premium” or “Standard” rather than giving individual colour and clarity grades. See Diamond Certificates for detail."],
  ["What is the “fifth C”?", "There is no official fifth C. The phrase is used loosely for the certificate, or for considerations such as origin — but the recognised grading scales are four."],
  ["Is fluorescence one of the 4Cs?", "No. It is reported separately. In most stones it has no visible effect in normal light; in rare cases of very strong fluorescence a stone can look slightly hazy."]
];

/* ============================================================ 2. CARAT VISUALIZER ============================================================ */
function bodyCarat(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  const chips = SHAPES.map((k, i) => `<button type="button" class="dt-schip" data-s="${k}" aria-pressed="${i === 0 ? "true" : "false"}"><span class="dt-sico" data-ico="${k}"></span><span>${NAMES[k][he ? 1 : 0]}</span></button>`).join("");
  const rows = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5];
  const tbl = rows.map((c) => { const s = Math.cbrt(c); return `<tr${c === 1 ? ' class="on"' : ""}><td>${c.toFixed(2)}</td><td>${(6.5 * s).toFixed(1)}</td><td>${(7.7 * s).toFixed(1)} × ${(5.7 * s).toFixed(1)}</td><td>${(5.5 * s).toFixed(1)}</td><td>${(7.0 * s).toFixed(1)} × ${(5.0 * s).toFixed(1)}</td></tr>`; }).join("");
  return `${css}
<article class="dt dt-caratpage" data-dt="carat">
<header class="dt-hero g-wrap">
  <p class="g-k">${L("Diamonds · Carat Visualizer", "יהלומים · המחשת קראט")}</p>
  <h1 class="g-h1">${L("How big is a carat, really?", "כמה גדול באמת קראט?")}</h1>
  <p class="g-lede dt-answer">${L("A well-proportioned 1 carat round brilliant measures about <strong>6.4–6.5 mm</strong> across. Size grows with the cube root of weight, so 2 ct is roughly 8.2 mm and 5 ct roughly 11.1 mm. Below, every shape from 0.25 to 5 ct — true to scale on your screen once you calibrate it with a bank card.",
    "בריליאנט עגול בפרופורציות טובות במשקל קראט אחד הוא בקוטר של כ-<strong>6.4–6.5 מ\"מ</strong>. הגודל גדל לפי שורש שלישי של המשקל, כך ש-2 קראט הם כ-8.2 מ\"מ ו-5 קראט כ-11.1 מ\"מ. כאן תמצאו כל צורה מ-0.25 ועד 5 קראט — בגודל אמיתי על המסך, אחרי כיול מהיר בעזרת כרטיס אשראי.")}</p>
</header>
${toolNav("carat-size", he)}

<section class="dt-viz g-wrap" data-carat aria-label="${L("Carat visualizer", "המחשת קראט")}">
  <div class="dt-viz-box">
    <div class="dt-viz-read" aria-live="polite"><b class="g-num" data-o="ct">1.00 ct</b><span data-o="name">${NAMES.round[he ? 1 : 0]}</span><span class="g-num" data-o="mm">≈ 6.5 × 6.5 mm</span><span class="g-num" data-o="area"></span></div>
  <div class="dt-viz-stage">
    <svg class="dt-viz-svg" role="img" aria-label="${L("The selected diamond drawn to scale", "היהלום שנבחר משורטט בקנה מידה")}"></svg>
  </div>
    <p class="dt-viz-cal g-small" data-o="cal">${L("Approximate scale — calibrate for true size.", "קנה מידה משוער — כיילו לקבלת גודל אמיתי.")}</p>
  </div>
  <div class="dt-viz-ctl">
    <div class="dt-schips" role="group" aria-label="${L("Shape", "צורה")}">${chips}</div>
    <div class="dt-ctl">
      <label for="cv-ct"><span>${L("Carat weight", "משקל בקראט")}</span><output id="cv-ct-o" class="g-num">1.00 ct</output></label>
      <input type="range" id="cv-ct" min="0.25" max="5" step="0.05" value="1">
    </div>
    <div class="dt-toggles">
      <button type="button" class="dt-tog" data-view="finger" aria-pressed="true">${L("On a hand", "על היד")}</button>
      <button type="button" class="dt-tog" data-view="row" aria-pressed="false">${L("0.25–5 ct line-up", "שורה 0.25–5 קראט")}</button>
      <button type="button" class="dt-tog" data-cal aria-expanded="false" aria-controls="dt-calp">${L("Calibrate screen", "כיול המסך")}</button>
    </div>
    <div class="dt-calp" id="dt-calp" hidden>
      <p>${L("Hold any bank or ID card (85.60 × 53.98 mm, the ISO ID-1 size) flat against the screen and adjust until the outline matches its edges exactly.", "הצמידו כרטיס אשראי או תעודה (85.60 × 53.98 מ\"מ, גודל <bdi>ISO ID-1</bdi>) למסך, וכוונו עד שהמסגרת תתאים בדיוק לקצוות שלו.")}</p>
      <div class="dt-card" aria-hidden="true"><span></span></div>
      <div class="dt-calrow"><button type="button" class="dt-step" data-d="-1" aria-label="${L("Smaller", "קטן יותר")}">−</button><input type="range" id="cv-cal" min="2" max="12" step="0.01" aria-label="${L("Card outline width", "רוחב מסגרת הכרטיס")}"><button type="button" class="dt-step" data-d="1" aria-label="${L("Larger", "גדול יותר")}">+</button></div>
      <div class="dt-calrow"><button type="button" class="g-btn solid dt-calsave">${L("Save calibration", "שמירת הכיול")}</button><button type="button" class="g-btn dt-calreset">${L("Reset", "איפוס")}</button></div>
      <p class="g-small">${L("Saved only in this browser. The Size Studio's calibration is used automatically if you made one there.", "נשמר רק בדפדפן הזה. אם כיילתם כבר בסטודיו המידות, הכיול משם נטען אוטומטית.")}</p>
    </div>
  </div>
</section>

<section class="g-sec" aria-labelledby="h-spread">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-spread">${L("The same weight, different presence", "אותו משקל, נוכחות אחרת")}</h2>
  <div class="dt-split dt-split-top">
   <div class="g-prose">
    <p>${L("What you see from above is the <strong>face-up area</strong>, sometimes called spread. Weight hides in depth: a stone cut deep carries carats in its pavilion that never show, while a slightly shallower stone of the same weight looks wider (if cut too shallow, it loses brilliance — see the ray diagram in", "מה שרואים מלמעלה הוא <strong>שטח הפנים</strong>, שנקרא לפעמים \"פריסה\". משקל מתחבא בעומק: אבן מלוטשת עמוק נושאת קראטים בפביליון שלעולם אינם נראים, ואילו אבן מעט רדודה יותר באותו משקל נראית רחבה יותר (אבל רדודה מדי — מאבדת ברק; ראו את תרשים הקרניים ב")} <a href="@/${pre}diamonds/4cs/#cut">${L("The 4Cs", "ארבעת ה-C")}</a>).</p>
    <p>${L("Elongated shapes — oval, marquise, pear — spread their weight along a length, so they read larger and slim the finger. Squares and deep step cuts such as the princess, cushion and Asscher concentrate weight and look smaller per carat, though often more substantial in the hand.", "צורות מוארכות — אובל, מרקיזה, טיפה — פורסות את המשקל לאורך, ולכן נראות גדולות יותר ומאריכות את האצבע. צורות מרובעות וליטושי מדרגות עמוקים כמו פרינסס, קושן ואשר מרכזים את המשקל ונראים קטנים יותר לכל קראט, אם כי לעיתים קרובות מוצקים יותר על היד.")}</p>
   </div>
   <div class="g-table-wrap dt-spreadtbl"><table class="g-table"><caption class="g-small">${L("At the weight you choose above; approximate.", "במשקל שבחרתם למעלה; משוער.")}</caption>
    <thead><tr><th>${L("Shape", "צורה")}</th><th>${L("L × W (mm)", "אורך × רוחב (מ\"מ)")}</th><th>${L("Face-up mm²", "שטח פנים, מ\"מ²")}</th><th>${L("vs round", "ביחס לעגול")}</th></tr></thead>
    <tbody data-spread></tbody></table></div>
  </div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-chart">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-chart">${L("Carat to millimetres, the popular shapes", "מקראט למילימטרים, הצורות הפופולריות")}</h2>
  <div class="g-table-wrap"><table class="g-table">
    <thead><tr><th>${L("Carat", "קראט")}</th><th>${L("Round ⌀ mm", "עגול ⌀ מ\"מ")}</th><th>${L("Oval mm", "אובל מ\"מ")}</th><th>${L("Princess mm", "פרינסס מ\"מ")}</th><th>${L("Emerald mm", "אמרלד מ\"מ")}</th></tr></thead>
    <tbody>${tbl}</tbody></table></div>
  <div class="g-prose"><p class="g-small">${L("How these figures are made: one-carat reference sizes from widely used trade size charts, checked against the standard weight-estimation formulas gemmologists use (for a round, carat ≈ diameter² × depth × 0.0061). Other weights are scaled by the cube root of weight. Real stones differ with their depth, girdle and crown: two 1 ct rounds can differ by 0.3 mm or more, and oval or emerald ratios vary widely. Always rely on the measurements on a stone's grading report.",
    "איך חושבו המספרים: מידות ייחוס לקראט אחד מטבלאות מידות מקובלות בענף, שנבדקו מול נוסחאות הערכת המשקל שבהן משתמשים גמולוגים (לעגול: קראט ≈ קוטר² × עומק × 0.0061). משקלים אחרים חושבו לפי שורש שלישי של המשקל. אבנים אמיתיות שונות זו מזו בעומק, בחגורה ובכתר: שני עגולים של קראט אחד יכולים להיבדל ב-0.3 מ\"מ ויותר, ויחסי האורך-רוחב של אובל ואמרלד משתנים מאוד. תמיד הסתמכו על המידות שבתעודת הדירוג של האבן.")}</p></div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-cfaq">
 <div class="g-wrap dt-split">
  <div class="dt-copy"><h2 class="g-h2" id="h-cfaq">${L("Questions", "שאלות")}</h2>
   <p class="g-prose">${L("Explore a shape in depth: ", "העמיקו בצורה: ")}${shapeLinks(he)}. ${L("Put two side by side in the", "העמידו שתיים זו לצד זו ב")} <a href="@/${pre}diamonds/compare/">${L("Diamond Comparison", "השוואת היהלומים")}</a>. ${L("Not sure of your finger size? See the", "לא בטוחים במידת האצבע? ראו את")} <a href="@/${pre}ring-size/">${L("ring size guide", "מדריך מידות הטבעת")}</a>.</p></div>
  ${faq(FAQ_CARAT(he))}
 </div>
</section>
${sources(he, ["gia4c", "iso"])}
${closing(he, `<a class="g-btn" href="@/${pre}diamonds/compare/">${L("Compare two shapes", "השוואת שתי צורות")}</a>`)}
</article>`;
}
const FAQ_CARAT = (he) => he ? [
  ["מה הגודל של יהלום של קראט אחד?", "בבריליאנט עגול בפרופורציות טובות — כ-6.4–6.5 מ\"מ בקוטר. אובל של קראט אחד הוא בערך 7.7 × 5.7 מ\"מ, ופרינסס כ-5.5 מ\"מ לכל צלע. אלה ערכים משוערים שתלויים בפרופורציות."],
  ["למה יהלום של 2 קראט לא נראה גדול פי שניים?", "כי המשקל מתחלק בשלושה ממדים. פי שניים במשקל הם רק כ-26% יותר בקוטר וכ-59% יותר בשטח הפנים."],
  ["אילו צורות נראות הכי גדולות לכל קראט?", "בדרך כלל צורות מוארכות ושטוחות יחסית: מרקיזה, אובל, טיפה ואמרלד. פרינסס, קושן ואשר נראים קטנים יותר באותו משקל, כי חלק גדול מהמשקל נמצא בעומק."],
  ["האם יהלום של 0.90 קראט הוא קנייה חכמה?", "לעיתים קרובות כן: המחירים נוטים לקפוץ במשקלים עגולים כמו 1.00 קראט, ואילו 0.90 קראט קטן רק בכ-3.5% בקוטר (כ-6.3 מ\"מ לעומת 6.5 מ\"מ בעגול) — הבדל שקשה מאוד לראות."],
  ["האם גודל האצבע משנה איך היהלום נראה?", "כן. אותה אבן נראית גדולה יותר על אצבע דקה. בתצוגה \"על היד\" אפשר לבחור רוחב אצבע; את מידת הטבעת שלכם תמצאו במדריך מידות הטבעת."],
  ["האם הגודל על המסך מדויק?", "רק אחרי כיול. בלי כיול הדף מניח צפיפות פיקסלים סטנדרטית, שאינה תואמת את רוב המסכים. כיול עם כרטיס אשראי מדויק בדרך כלל לחלקיק מילימטר."]
] : [
  ["How big is a 1 carat diamond?", "A well-proportioned round brilliant is about 6.4–6.5 mm across. A 1 ct oval is roughly 7.7 × 5.7 mm and a princess about 5.5 mm a side. These are approximate and depend on proportions."],
  ["Why doesn't a 2 carat diamond look twice as big?", "Because weight is spread through three dimensions. Twice the weight is only about 26% more diameter and about 59% more face-up area."],
  ["Which shapes look biggest per carat?", "Generally elongated, relatively shallow shapes: marquise, oval, pear and emerald. Princess, cushion and Asscher look smaller at the same weight because more of it sits in their depth."],
  ["Is 0.90 ct a smart buy?", "Often, yes: prices tend to step up at round weights such as 1.00 ct, while 0.90 ct is only about 3.5% smaller in diameter (about 6.3 mm against 6.5 mm for a round) — a difference that is very hard to see."],
  ["Does finger size change how big a diamond looks?", "Yes. The same stone looks larger on a slender finger. In the “On a hand” view you can choose a finger width; find your own size in the ring size guide."],
  ["Is the size on my screen accurate?", "Only after calibration. Without it the page assumes a standard pixel density that most screens do not have. Calibrating with a bank card is usually accurate to a fraction of a millimetre."]
];

/* ============================================================ 3. COMPARE ============================================================ */
function bodyCompare(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  const opts = (sel) => SHAPES.map((k) => `<option value="${k}"${k === sel ? " selected" : ""}>${NAMES[k][he ? 1 : 0]}</option>`).join("");
  const pane = (id, sel, lab) => `<div class="dt-pane" data-pane="${id}">
      <div class="dt-pane-stage"><canvas class="dt-cmp-cv" aria-hidden="true"></canvas><svg class="dt-cmp-svg" viewBox="-1 -1 2 2" role="img" aria-label=""></svg></div>
      <label class="dt-sel"><span>${lab}</span><select data-sel="${id}">${opts(sel)}</select></label>
      <p class="dt-pane-dim g-num" data-dim="${id}"></p>
    </div>`;
  return `${css}
<article class="dt dt-cmp" data-dt="compare">
<header class="dt-hero g-wrap">
  <p class="g-k">${L("Diamonds · Comparison", "יהלומים · השוואה")}</p>
  <h1 class="g-h1">${L("Two shapes, one light", "שתי צורות, אור אחד")}</h1>
  <p class="g-lede dt-answer">${L("Shape changes more than outline. At the same carat weight, an oval shows about 4% more surface than a round and a cushion about 15% less; brilliant cuts sparkle and forgive inclusions, step cuts show clarity and calm. Turn two shapes together below — same weight, same light, true relative size.",
    "הצורה משנה יותר מקו המתאר. באותו משקל, אובל מציג כ-4% יותר שטח מעגול וקושן כ-15% פחות; ליטושי בריליאנט מנצנצים וסולחים לפנימיות, ליטושי מדרגות חושפים את הניקיון ומשרים שקט. סובבו כאן שתי צורות יחד — אותו משקל, אותו אור, גודל יחסי אמיתי.")}</p>
</header>
${toolNav("compare", he)}
<section class="dt-cmp-tool g-wrap" data-compare aria-label="${L("Side-by-side diamond comparison", "השוואת יהלומים זה לצד זה")}">
  <div class="dt-panes">${pane("a", "round", L("Left", "ימין"))}${pane("b", "oval", L("Right", "שמאל"))}</div>
  <div class="dt-cmp-ctl">
    <div class="dt-ctl"><label for="cmp-ct"><span>${L("Both at", "שתיהן במשקל")}</span><output id="cmp-ct-o" class="g-num">1.00 ct</output></label><input type="range" id="cmp-ct" min="0.25" max="5" step="0.05" value="1"></div>
    <div class="dt-ctl"><label for="cmp-rot"><span>${L("Rotation", "סיבוב")}</span><output id="cmp-rot-o" class="g-num">0°</output></label><input type="range" id="cmp-rot" min="-180" max="180" step="1" value="0"></div>
    <div class="dt-ctl"><label for="cmp-lt"><span>${L("Light", "אור")}</span><output id="cmp-lt-o" class="g-num">45°</output></label><input type="range" id="cmp-lt" min="0" max="360" step="1" value="45"></div>
    <p class="g-small dt-cmp-note" data-note>${L("Drag either stone sideways to turn both. Sizes are relative to each other at the chosen weight.", "גררו אחת האבנים הצידה כדי לסובב את שתיהן. הגדלים יחסיים זה לזה במשקל שנבחר.")}</p>
  </div>
  <div class="g-table-wrap dt-cmp-tbl"><table class="g-table">
    <thead><tr><th></th><th data-h="a">${NAMES.round[he ? 1 : 0]}</th><th data-h="b">${NAMES.oval[he ? 1 : 0]}</th></tr></thead>
    <tbody data-facts aria-live="polite"></tbody></table></div>
</section>

<section class="g-sec" aria-labelledby="h-read">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-read">${L("Reading the differences", "לקרוא את ההבדלים")}</h2>
  <div class="dt-cols3">
    <div><h3 class="g-h3">${L("Brilliant, step or mixed", "בריליאנט, מדרגות או משולב")}</h3><p>${L("Brilliant cuts (round, oval, pear, marquise, heart, cushion, princess, trillion) use triangular and kite-shaped facets that break light into many small flashes. Step cuts (emerald, Asscher, baguette) use long parallel facets like a staircase: fewer, broader flashes and a clear view into the stone. The radiant mixes the two: a step-cut outline with a brilliant facet pattern.", "ליטושי בריליאנט (עגול, אובל, טיפה, מרקיזה, לב, קושן, פרינסס, טריליאן) משתמשים בפאות משולשות ודמויות עפיפון, שמפרקות את האור להבזקים קטנים רבים. ליטושי מדרגות (אמרלד, אשר, באגט) משתמשים בפאות ארוכות ומקבילות כמו מדרגות: הבזקים מעטים ורחבים יותר ומבט צלול אל תוך האבן. הרדיאנט משלב בין השניים: קו מתאר של מדרגות עם תבנית פאות של בריליאנט.")}</p></div>
    <div><h3 class="g-h3">${L("Length-to-width ratio", "יחס אורך לרוחב")}</h3><p>${L("For elongated shapes the ratio sets the character: an oval at 1.35 reads classic, at 1.5 slender. A marquise around 1.9–2.1, a pear around 1.45–1.75 and an emerald cut around 1.3–1.5 are common. There is no correct ratio, only the one you prefer.", "בצורות מוארכות היחס קובע את האופי: אובל ביחס 1.35 נראה קלאסי, ב-1.5 — דק ומוארך. מרקיזה בסביבות 1.9–2.1, טיפה בסביבות 1.45–1.75 ואמרלד בסביבות 1.3–1.5 הם יחסים נפוצים. אין יחס נכון — יש את זה שאתם אוהבים.")}</p></div>
    <div><h3 class="g-h3">${L("Points and corners", "חודים ופינות")}</h3><p>${L("Sharp points (pear, marquise, heart, princess, trillion) are the most exposed part of a stone and are usually protected with a V-prong or bezel. Corners also gather colour: a faint tint shows first at the tips.", "חודים חדים (טיפה, מרקיזה, לב, פרינסס, טריליאן) הם החלק החשוף ביותר באבן, ולכן מוגנים לרוב בתפס בצורת <bdi>V</bdi> או במסגרת. הפינות גם \"אוספות\" צבע: גוון קלוש מופיע ראשון בקצוות.")}</p></div>
  </div>
  <p class="g-prose">${L("Every shape in depth: ", "כל צורה לעומק: ")}${shapeLinks(he)}.</p>
 </div>
</section>
<section class="g-sec" aria-labelledby="h-pairs">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-pairs">${L("The pairings people ask about most", "ההשוואות שהכי מתעניינים בהן")}</h2>
  <dl class="dt-pairs">${PAIRS.map(([a, b, en, h]) => `<div><dt><a href="@/${pre}diamonds/compare/?a=${a}&amp;b=${b}">${NAMES[a][he ? 1 : 0]} ${he ? "מול" : "vs"} ${NAMES[b][he ? 1 : 0]}</a></dt><dd>${he ? h : en}</dd></div>`).join("")}</dl>
  <p class="g-small">${L("Face-up percentages compare the approximate one-carat sizes used throughout these tools; individual stones vary.", "אחוזי שטח הפנים משווים בין מידות הייחוס המשוערות לקראט אחד שבהן משתמשים כל הכלים כאן; כל אבן שונה.")}</p>
 </div>
</section>
<section class="g-sec" aria-labelledby="h-mfaq"><div class="g-wrap dt-split"><div class="dt-copy"><h2 class="g-h2" id="h-mfaq">${L("Questions", "שאלות")}</h2><p class="g-prose">${L("See any shape true to scale in the", "ראו כל צורה בקנה מידה אמיתי ב")} <a href="@/${pre}diamonds/carat-size/">${L("Carat Visualizer", "המחשת הקראט")}</a>.</p></div>${faq(FAQ_CMP(he))}</div></section>
${sources(he, ["gia4c", "giacut"])}
${closing(he, `<a class="g-btn" href="@/${pre}diamonds/find-your-diamond/">${L("Find your diamond", "מצאו את היהלום שלכם")}</a>`)}
</article>`;
}
const PAIRS = [
  ["oval", "round", "The round returns the most light and is the classic; the oval shows about 4% more surface at the same weight, lengthens the finger and usually costs less per carat. Ovals can show a bow-tie — a dark band across the centre — so judge each stone by eye.",
    "העגול מחזיר הכי הרבה אור והוא הקלאסי; האובל מציג כ-4% יותר שטח באותו משקל, מאריך את האצבע ולרוב זול יותר לקראט. באובל עלולה להופיע \"עניבה\" — פס כהה לרוחב המרכז — ולכן כדאי לשפוט כל אבן בעיניים."],
  ["oval", "pear", "Both elongate and spread well. The oval is softer and has no point to protect; the pear is more romantic and directional, and its tip needs a V-prong.",
    "שתיהן מאריכות ופורסות היטב. האובל רך יותר ואין לו חוד שצריך להגן עליו; הטיפה רומנטית ובעלת כיוון, והחוד שלה זקוק לתפס בצורת V."],
  ["emerald", "radiant", "The same cut-corner rectangle with a different soul: the emerald's long step facets give calm flashes and demand clean clarity; the radiant's brilliant facets sparkle hard and forgive more.",
    "אותו מלבן עם פינות קטומות ונשמה אחרת: פאות המדרגות הארוכות של האמרלד יוצרות הבזקים שקטים ודורשות ניקיון גבוה; פאות הבריליאנט של הרדיאנט מנצנצות בעוצמה וסולחות יותר."],
  ["cushion", "oval", "The cushion is soft, romantic and vintage, but compact: about 15% less surface than a round of the same weight. The oval looks markedly larger and more modern.",
    "הקושן רך, רומנטי ווינטג', אבל קומפקטי: כ-15% פחות שטח מעגול באותו משקל. האובל נראה גדול יותר באופן ניכר ומודרני יותר."],
  ["princess", "cushion", "Both are square-ish and carry weight in depth. The princess is crisp and modern with exposed corners; the cushion's rounded corners are gentler and more durable.",
    "שתיהן כמעט מרובעות ונושאות משקל בעומק. הפרינסס חדה ומודרנית עם פינות חשופות; הפינות המעוגלות של הקושן עדינות ועמידות יותר."]
];
const FAQ_CMP = (he) => he ? [
  ["איזו צורה מנצנצת הכי הרבה?", "הבריליאנט העגול תוכנן להחזר אור מרבי ונחשב למבריק ביותר. רדיאנט, אובל וקושן מנצנצים מאוד גם הם; ליטושי מדרגות כמו אמרלד ואשר מציגים הבזקים רחבים ושקטים יותר."],
  ["איזו צורה מסתירה הכי טוב גוון ופנימיות?", "ליטושי בריליאנט ומשולבים — רדיאנט, קושן, אובל ועגול — מסווים פנימיות וגוון קלוש טוב יותר מליטושי מדרגות, שבהם השולחן הפתוח חושף את פנים האבן."],
  ["איזו צורה העמידה ביותר בשימוש יומיומי?", "צורות ללא חודים — עגול, אובל, קושן, ובמידה רבה גם אמרלד ורדיאנט שפינותיהם קטומות. חודים של טיפה, מרקיזה, לב ופרינסס זקוקים להגנה בשיבוץ."],
  ["למה שתי צורות באותו משקל נראות בגדלים שונים?", "כי לכל צורה עומק ופריסה אחרים. ההשוואה כאן מציגה את שתיהן באותו משקל ובקנה מידה משותף, לפי מידות ייחוס משוערות."]
] : [
  ["Which diamond shape sparkles the most?", "The round brilliant was engineered for maximum light return and is generally the most brilliant. Radiant, oval and cushion also sparkle strongly; step cuts such as emerald and Asscher show broader, calmer flashes."],
  ["Which shape hides colour and inclusions best?", "Brilliant and mixed cuts — radiant, cushion, oval and round — disguise inclusions and faint tint better than step cuts, whose open tables reveal the interior."],
  ["Which shape is most durable for everyday wear?", "Shapes without points: round, oval, cushion, and largely the emerald and radiant with their cut corners. The points of pear, marquise, heart and princess need protecting in the setting."],
  ["Why do two shapes of the same weight look different in size?", "Each shape carries a different depth and spread. This comparison shows both at the same weight on one shared scale, from approximate reference sizes."]
];

/* ============================================================ 4. LAB VS NATURAL ============================================================ */
function bodyLab(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  const rows = [
    [L("Chemistry", "הרכב כימי"), L("Carbon, cubic crystal", "פחמן, גביש קובי"), L("Carbon, cubic crystal", "פחמן, גביש קובי")],
    [L("Hardness (Mohs)", "קשיות (מוס)"), "10", "10"],
    [L("Refractive index", "מקדם שבירה"), "≈ 2.42", "≈ 2.42"],
    [L("Density", "צפיפות"), "≈ 3.52 g/cm³", "≈ 3.52 g/cm³"],
    [L("Origin", "מקור"), L("Formed in the Earth's mantle, typically about 1–3.5 billion years ago", "נוצר במעטפת כדור הארץ, לרוב לפני כ-1–3.5 מיליארד שנה"), L("Grown in weeks by HPHT or CVD", "גודל בתוך שבועות בשיטת HPHT או CVD")],
    [L("Graded with", "מדורג לפי"), L("The 4Cs (GIA, IGI and others)", "ארבעת ה-C (GIA, IGI ואחרים)"), L("IGI and others: 4Cs. GIA (since Oct 2025): “Premium” or “Standard”", "IGI ואחרים: ארבעת ה-C. GIA (מאוקטובר 2025): \"Premium\" או \"Standard\"")],
    [L("Identified by", "זיהוי"), L("Laboratory spectroscopy", "ספקטרוסקופיה במעבדה"), L("Laboratory spectroscopy; often a girdle inscription", "ספקטרוסקופיה במעבדה; לרוב חריטה על החגורה")],
    [L("Supply", "היצע"), L("Finite; mined", "מוגבל; נכרה"), L("Scalable; manufactured", "ניתן להגדלה; מיוצר")]
  ];
  return `${css}
<article class="dt dt-lab" data-dt="lab">
<header class="dt-hero g-wrap">
  <p class="g-k">${L("Diamonds · Origin", "יהלומים · מקור")}</p>
  <h1 class="g-h1">${L("Natural and lab-grown, without the noise", "טבעי וגדל במעבדה, בלי הרעש")}</h1>
  <p class="g-lede dt-answer">${L("A laboratory-grown diamond <strong>is a diamond</strong>: the same carbon crystal, with the same hardness, brilliance and optical properties as a natural one. What differs is origin — billions of years underground versus weeks in a reactor — and with it rarity, price and how each holds value. Neither can be told apart by eye; a gemmological laboratory can.",
    "יהלום מעבדה — שנקרא גם יהלום סינתטי או מתורבת — <strong>הוא יהלום</strong>: אותו גביש פחמן, עם אותה קשיות, אותו ברק ואותן תכונות אופטיות כמו יהלום טבעי. מה ששונה הוא המקור — מיליארדי שנים מתחת לאדמה מול שבועות בכור — ואיתו הנדירות, המחיר והאופן שבו כל אחד שומר על ערכו. בעין אי אפשר להבחין ביניהם; מעבדה גמולוגית יכולה.")}</p>
</header>
${toolNav("lab-vs-natural", he)}

<section class="g-sec" aria-labelledby="h-grow">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-grow">${L("Three ways a diamond comes to be", "שלוש דרכים שבהן נוצר יהלום")}</h2>
  <div class="dt-origin" data-origin>
    <div class="dt-otabs" role="tablist" aria-label="${L("Formation", "היווצרות")}">
      <button type="button" role="tab" id="ot-n" aria-controls="op-n" aria-selected="true">${L("Natural", "טבעי")}</button>
      <button type="button" role="tab" id="ot-h" aria-controls="op-h" aria-selected="false" tabindex="-1"><bdi>HPHT</bdi></button>
      <button type="button" role="tab" id="ot-c" aria-controls="op-c" aria-selected="false" tabindex="-1"><bdi>CVD</bdi></button>
    </div>
    <div class="dt-opanels">
      <div class="dt-opanel" role="tabpanel" id="op-n" aria-labelledby="ot-n">
        <svg viewBox="0 0 400 240" aria-hidden="true" class="dt-odia"><path class="ln" d="M0 40H400"/><path class="ln f" d="M0 90H400M0 150H400"/><path class="pipe" d="M190 40 C186 90 176 160 168 230 L232 230 C224 160 214 90 210 40Z"/><g class="xt"><path d="M200 196l7 8-7 8-7-8z"/><path d="M186 120l4 5-4 5-4-5z"/><path d="M214 70l3 4-3 4-3-4z"/></g><text x="12" y="30">${L("surface", "פני השטח")}</text><text x="12" y="228">${L("mantle · 150–200 km", "מעטפת · 150–200 ק\"מ")}</text><text x="250" y="120">${L("kimberlite pipe", "ארובת קימברליט")}</text></svg>
        <div class="g-prose"><p>${L("Natural diamonds crystallised deep in the Earth's mantle, typically around 150–200 km down, under enormous pressure and heat, mostly between about one and three and a half billion years ago. Volcanic eruptions through kimberlite (and lamproite) pipes carried some of them to the surface, where they are mined from the pipes or from riverbeds and shorelines they later washed into.", "יהלומים טבעיים התגבשו עמוק במעטפת כדור הארץ, לרוב בעומק של כ-150–200 ק\"מ, בלחץ ובחום עצומים, ברובם לפני כמיליארד עד שלושה וחצי מיליארד שנה. התפרצויות געשיות דרך ארובות קימברליט (ולמפרואיט) נשאו חלק מהם אל פני השטח, ושם הם נכרים מהארובות או ממשקעי נהרות וחופים שאליהם נסחפו.")}</p></div>
      </div>
      <div class="dt-opanel" role="tabpanel" id="op-h" aria-labelledby="ot-h" hidden>
        <svg viewBox="0 0 400 240" aria-hidden="true" class="dt-odia"><path class="ln" d="M60 20h280M60 220h280"/><path class="pr" d="M200 28v40M200 212v-40M70 120h40M330 120h-40"/><rect class="cap" x="120" y="70" width="160" height="100"/><path class="xt" d="M200 140l10 12-10 12-10-12z"/><circle class="seed" cx="200" cy="164" r="2.5"/><text x="12" y="112">${L("press", "מכבש")}</text><text x="214" y="196">${L("seed", "זרע")}</text><text x="200" y="92" text-anchor="middle">${L("metal solvent + carbon", "ממס מתכתי + פחמן")}</text></svg>
        <div class="g-prose"><p>${L("<strong>High pressure, high temperature</strong> recreates the mantle in a press: around 5–6 GPa and about 1,300–1,600 °C. Carbon dissolves in a molten metal solvent and crystallises onto a small diamond seed over days to weeks. HPHT crystals tend to grow as cuboctahedra and can trap tiny metallic flux inclusions — one of the clues laboratories read.", "<strong>לחץ גבוה, טמפרטורה גבוהה</strong> משחזר את המעטפת בתוך מכבש: כ-5–6 ג'יגה-פסקל וכ-1,300–1,600 מעלות. הפחמן מתמוסס בממס מתכתי מותך ומתגבש על זרע יהלום קטן במשך ימים עד שבועות. גבישי <bdi>HPHT</bdi> נוטים לגדול בצורת קובואוקטהדרון ועלולים ללכוד פנימיות זעירות של מתכת — אחד הרמזים שהמעבדות קוראות.")}</p></div>
      </div>
      <div class="dt-opanel" role="tabpanel" id="op-c" aria-labelledby="ot-c" hidden>
        <svg viewBox="0 0 400 240" aria-hidden="true" class="dt-odia"><rect class="cap" x="90" y="30" width="220" height="180" rx="4"/><ellipse class="pl" cx="200" cy="100" rx="70" ry="34"/><path class="ln" d="M120 170h160"/><g class="xt"><rect x="140" y="152" width="20" height="18"/><rect x="190" y="152" width="20" height="18"/><rect x="240" y="152" width="20" height="18"/></g><text x="200" y="54" text-anchor="middle">${L("plasma: methane + hydrogen", "פלזמה: מתאן + מימן")}</text><text x="200" y="196" text-anchor="middle">${L("diamond seed plates", "לוחיות זרע של יהלום")}</text></svg>
        <div class="g-prose"><p>${L("<strong>Chemical vapour deposition</strong> works at low pressure: a carbon-bearing gas, usually methane with hydrogen, is broken into a plasma (commonly by microwaves) in a vacuum chamber, and carbon settles atom by atom onto thin diamond seed plates, building tabular crystals layer by layer over weeks. Many CVD stones are given a post-growth treatment, often HPHT annealing, to improve colour.", "<strong>שיקוע אדים כימי</strong> פועל בלחץ נמוך: גז נושא פחמן, לרוב מתאן עם מימן, מפורק לפלזמה (בדרך כלל באמצעות מיקרוגל) בתא ואקום, והפחמן שוקע אטום אחר אטום על לוחיות זרע דקות של יהלום ובונה גבישים שטוחים שכבה אחר שכבה במשך שבועות. אבני <bdi>CVD</bdi> רבות עוברות טיפול לאחר הגידול, לרוב חישול <bdi>HPHT</bdi>, לשיפור הצבע.")}</p></div>
      </div>
    </div>
  </div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-same">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-same">${L("Side by side", "זה לצד זה")}</h2>
  <div class="g-table-wrap"><table class="g-table dt-wraptbl"><thead><tr><th></th><th>${L("Natural", "טבעי")}</th><th>${L("Laboratory-grown", "גדל במעבדה")}</th></tr></thead>
  <tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>
  <p class="g-small">${L("Natural diamonds are also screened for treatments (such as HPHT colour enhancement), which reports disclose. ", "גם יהלומים טבעיים נבדקים לטיפולים (כמו שיפור צבע ב-HPHT), והתעודות מציינות אותם. ")}${L("Not to be confused with simulants — cubic zirconia, moissanite or glass — which look similar but are different materials with different properties.", "אין לבלבל עם חיקויים — זירקון קובי, מואסניט או זכוכית — שנראים דומה אבל הם חומרים אחרים לגמרי, עם תכונות אחרות.")}</p>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-id">
 <div class="g-wrap dt-cols2">
  <div>
   <h2 class="g-h2" id="h-id">${L("How laboratories tell them apart", "איך המעבדות מבדילות ביניהם")}</h2>
   <div class="g-prose">
    <p>${L("Neither a jeweller's loupe nor a standard handheld “diamond tester” can separate the two: both are diamond, and most testers only confirm that. Separation happens in a laboratory. A first screen sorts by diamond type: most natural diamonds contain measurable nitrogen, while almost all colourless lab-grown stones are “type II” with very little — so type II stones, natural or not, go on for advanced testing.", "לא זכוכית מגדלת של צורף ולא \"בודק יהלומים\" ידני רגיל יכולים להפריד בין השניים: שניהם יהלום, ורוב הבודקים מאשרים רק את זה. ההפרדה נעשית במעבדה. סינון ראשון ממיין לפי סוג היהלום: ברוב היהלומים הטבעיים יש חנקן מדיד, ואילו כמעט כל האבנים חסרות הצבע שגדלו במעבדה הן \"סוג <bdi>II</bdi>\" עם מעט מאוד חנקן — ולכן אבנים מסוג <bdi>II</bdi>, טבעיות או לא, ממשיכות לבדיקות מתקדמות.")}</p>
    <p>${L("There, spectroscopy (infrared, photoluminescence at low temperature) and ultraviolet fluorescence imaging read the growth history written in the crystal: the layered growth of CVD, the cuboctahedral sectors of HPHT, the strain patterns and trace defects of natural stones. GIA, IGI and others operate this equipment, and screening devices are also sold to the trade.", "שם, ספקטרוסקופיה (אינפרא-אדום, פוטולומינסנציה בטמפרטורה נמוכה) והדמיית פלואורסצנציה באולטרה-סגול קוראות את היסטוריית הגידול הכתובה בגביש: השכבות של <bdi>CVD</bdi>, המגזרים הקובואוקטהדריים של <bdi>HPHT</bdi>, דפוסי המתח והפגמים הזעירים של אבנים טבעיות. <bdi>GIA</bdi>, <bdi>IGI</bdi> ואחרות מפעילות ציוד כזה, ומכשירי סינון נמכרים גם לענף.")}</p>
   </div>
  </div>
  <div>
   <h2 class="g-h2">${L("Disclosure and the words used", "גילוי נאות והמילים שבהן משתמשים")}</h2>
   <div class="g-prose">
    <p>${L("In the United States, the Federal Trade Commission's Jewelry Guides (revised in 2018) define a diamond without reference to origin, but require a lab-grown stone to be clearly and conspicuously disclosed with a qualifier such as “laboratory-grown”, “laboratory-created” or “[manufacturer]-created”. They caution against “synthetic” used to imply a stone is not a diamond, against “cultured” without qualification, and against “real”, “genuine” or “natural” for a lab-grown stone. Other countries have their own rules; the principle — origin must be stated — is universal.", "בארצות הברית, הנחיות התכשיטים של רשות הסחר הפדרלית (<bdi>FTC</bdi>, עודכנו ב-2018) מגדירות יהלום בלי התייחסות למקור, אבל מחייבות לגלות בבירור ובאופן בולט שאבן גדלה במעבדה, עם תואר כמו \"גדל במעבדה\", \"נוצר במעבדה\" או \"נוצר על ידי [יצרן]\". הן מזהירות מפני השימוש ב\"סינתטי\" כדי לרמוז שהאבן אינה יהלום, מפני \"תרבותי\" (<bdi>cultured</bdi>) ללא הסבר, ומפני \"אמיתי\", \"מקורי\" או \"טבעי\" לאבן שגדלה במעבדה. למדינות אחרות כללים משלהן; העיקרון — המקור חייב להיאמר — אוניברסלי.")}</p>
    <p>${L("Reports say it too. IGI grades lab-grown stones on the full 4Cs on a report that states the origin and growth method. Since 1 October 2025, GIA describes lab-grown stones as “Premium” or “Standard” instead of individual colour and clarity grades, and inscribes “Laboratory-Grown” on the girdle. Read more in", "גם התעודות אומרות זאת. <bdi>IGI</bdi> מדרגת אבנים שגדלו במעבדה לפי ארבעת ה-<bdi>C</bdi> המלאים, בתעודה שמציינת את המקור ואת שיטת הגידול. מאז 1 באוקטובר 2025 <bdi>GIA</bdi> מתאר אבנים שגדלו במעבדה כ-<bdi>Premium</bdi> או <bdi>Standard</bdi> במקום דרגות צבע וניקיון פרטניות, וחורט \"<bdi>Laboratory-Grown</bdi>\" על החגורה. עוד ב")} <a href="@/${pre}diamonds/certificates/">${L("Diamond Certificates", "תעודות יהלומים")}</a>.</p>
   </div>
  </div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-val">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
   <h2 class="g-h2" id="h-val">${L("Price, value and choosing", "מחיר, ערך ובחירה")}</h2>
   <div class="g-prose">
    <p>${L("Lab-grown diamonds generally cost substantially less than natural diamonds of comparable size and quality, and their prices have fallen markedly as production has scaled. That is good news for budget and less good for resale: the secondary market for lab-grown stones is limited, and their future prices are hard to predict. Natural diamonds have a long-established resale market, though resale prices are typically well below retail too. Neither should be bought primarily as an investment.", "יהלומים שגדלו במעבדה עולים בדרך כלל הרבה פחות מיהלומים טבעיים בגודל ובאיכות דומים, ומחיריהם ירדו משמעותית ככל שהייצור גדל. זו בשורה טובה לתקציב ופחות טובה למכירה חוזרת: השוק המשני לאבני מעבדה מוגבל, וקשה לחזות את מחיריהן בעתיד. ליהלומים טבעיים שוק מכירה חוזרת ותיק, אם כי גם בו המחירים נמוכים בדרך כלל ממחיר הקמעונאות. אף אחד מהם לא כדאי לקנות בעיקר כהשקעה.")}</p>
    <p>${L("Claims about ethics and the environment deserve the same scrutiny on both sides: energy source and mining practice vary widely by producer, and regulators caution that broad environmental claims need evidence. Ask for specifics — origin, producer, the report — rather than slogans.</p><p class=\"g-small\">A note of transparency: SILAVU does not sell lab-grown diamonds. This page is information only, written to explain both origins fairly, not to steer your choice.", "טענות על אתיקה וסביבה ראויות לאותה בדיקה משני הצדדים: מקור האנרגיה ושיטות הכרייה משתנים מאוד מיצרן ליצרן, והרגולטורים מזהירים שטענות סביבתיות כלליות צריכות ביסוס. בקשו פרטים — מקור, יצרן, תעודה — ולא סיסמאות.</p><p class=\"g-small\">הערת שקיפות: <bdi>SILAVU</bdi> אינו מוכר יהלומי מעבדה. העמוד הוא מידע בלבד, ונכתב כדי להסביר את שני המקורות בהגינות, לא כדי להטות את הבחירה.")}</p>
   </div>
  </div>
  <div>${faq(FAQ_LAB(he))}</div>
 </div>
</section>
${sources(he, ["gialab", "giaproc", "gialgd", "igi", "ftc"])}
${closing(he, `<a class="g-btn" href="@/${pre}diamonds/4cs/">${L("Learn the 4Cs", "ארבעת ה-C")}</a>`)}
</article>`;
}
const FAQ_LAB = (he) => he ? [
  ["האם יהלום שגדל במעבדה הוא יהלום אמיתי?", "כן. הוא עשוי פחמן באותו מבנה גבישי, עם אותה קשיות ואותן תכונות אופטיות. ההבדל הוא במקור, והחוק מחייב לציין אותו."],
  ["האם צורף יכול להבחין ביניהם בעין?", "לא. גם זכוכית מגדלת ובודקי יהלומים ידניים רגילים אינם מספיקים; ההבחנה נעשית במעבדה גמולוגית בעזרת ספקטרוסקופיה והדמיה."],
  ["האם יהלומי מעבדה שומרים על ערכם?", "השוק המשני שלהם מוגבל ומחיריהם ירדו עם התרחבות הייצור, ולכן קשה לחזות את ערכם בעתיד. גם יהלומים טבעיים נמכרים בדרך כלל מתחת למחיר הקמעונאי."],
  ["האם מואסניט הוא יהלום מעבדה?", "לא. מואסניט הוא סיליקון קרביד — חומר אחר, עם מקדם שבירה ופיזור אור שונים. גם זירקון קובי אינו יהלום. יהלום מעבדה (שנקרא גם יהלום סינתטי או מתורבת) הוא פחמן גבישי, בדיוק כמו יהלום טבעי."],
  ["מה פירוש HPHT ו-CVD?", "שתי שיטות הגידול: <bdi>HPHT</bdi> (לחץ גבוה, טמפרטורה גבוהה) משחזרת את תנאי המעטפת במכבש; <bdi>CVD</bdi> (שיקוע אדים כימי) בונה את הגביש שכבה אחר שכבה מגז פחמני בתא ואקום."],
  ["האם יהלומי מעבדה מקבלים תעודה?", "כן. <bdi>IGI</bdi> מדרגת אותם לפי ארבעת ה-<bdi>C</bdi>; <bdi>GIA</bdi> מעניק להם מאז אוקטובר 2025 הערכה של <bdi>Premium</bdi> או <bdi>Standard</bdi>. בשני המקרים המקור מצוין בבירור."]
] : [
  ["Is a lab-grown diamond a real diamond?", "Yes. It is carbon in the same crystal structure, with the same hardness and optical properties. The difference is origin, which must be disclosed."],
  ["Can a jeweller tell them apart by eye?", "No. Neither a loupe nor a standard handheld diamond tester is enough; separation is done in a gemmological laboratory with spectroscopy and imaging."],
  ["Do lab-grown diamonds hold their value?", "Their secondary market is limited and prices have fallen as production has grown, so future value is hard to predict. Natural diamonds also usually resell below retail."],
  ["Is moissanite a lab-grown diamond?", "No. Moissanite is silicon carbide — a different material with a different refractive index and more dispersion. Cubic zirconia is not diamond either. A lab-grown diamond is crystalline carbon, exactly like a natural one."],
  ["What do HPHT and CVD mean?", "The two growth methods: HPHT (high pressure, high temperature) recreates mantle conditions in a press; CVD (chemical vapour deposition) builds the crystal layer by layer from a carbon-bearing gas in a vacuum chamber."],
  ["Do lab-grown diamonds come with certificates?", "Yes. IGI grades them on the 4Cs; since October 2025 GIA gives them a “Premium” or “Standard” assessment. Either way, the origin is stated clearly."]
];

/* ============================================================ 5. CERTIFICATES ============================================================ */
const NOTES = [
  ["Report number and date", "מספר התעודה ותאריך", "The unique number that links the paper (or digital) report to the laboratory's database — the number you check online and, often, the one laser-inscribed on the girdle.", "המספר הייחודי שמקשר בין התעודה למאגר של המעבדה — המספר שבודקים ברשת, ולעיתים קרובות גם זה שנחרט בלייזר על החגורה."],
  ["Shape and cutting style", "צורה וסגנון ליטוש", "The outline (round, oval…) and the facet arrangement (brilliant, step, mixed). Two stones of the same shape can be cut in different styles.", "קו המתאר (עגול, אובל…) וסידור הפאות (בריליאנט, מדרגות, משולב). שתי אבנים באותה צורה יכולות להיות מלוטשות בסגנונות שונים."],
  ["Measurements", "מידות", "Given in millimetres as minimum – maximum diameter × depth for rounds, or length × width × depth for fancy shapes. This, not carat weight, tells you how large the stone looks.", "במילימטרים: קוטר מינימלי – מקסימלי × עומק לעגולים, או אורך × רוחב × עומק לצורות פנסי. המספרים האלה, ולא המשקל, מלמדים כמה גדולה האבן תיראה."],
  ["The grades", "הדירוגים", "Carat weight to two decimals, the colour grade (D–Z), the clarity grade (FL–I3) and, for standard round brilliants, the overall cut grade.", "משקל בקראט בשתי ספרות אחרי הנקודה, דרגת הצבע (D–Z), דרגת הניקיון (FL–I3) ובבריליאנטים עגולים סטנדרטיים גם דירוג הליטוש הכולל."],
  ["Polish and symmetry", "ליטוש וסימטריה", "The finish of the facets' surfaces and the precision of their shape and alignment, each from Excellent to Poor.", "גימור פני הפאות ודיוק צורתן ויישורן, כל אחד מ-Excellent ועד Poor."],
  ["Fluorescence", "פלואורסצנציה", "The strength (None to Very Strong) and colour of the stone's glow under long-wave ultraviolet light. Reported, not graded.", "עוצמת הזוהר (מ-None ועד Very Strong) וצבעו באור אולטרה-סגול ארוך-גל. מדווח, לא מדורג."],
  ["Inscription", "חריטה", "Any text laser-inscribed on the girdle, usually the report number (and, for lab-grown stones, a statement of origin). Visible with a 10× loupe.", "כל טקסט שנחרט בלייזר על החגורה, לרוב מספר התעודה (ובאבני מעבדה גם ציון המקור). נראה בזכוכית מגדלת של 10×."],
  ["Comments", "הערות", "Anything else worth knowing: a treatment, clouds not shown on the plot, additional inscriptions, or the growth method on a lab-grown report.", "כל מה שעוד כדאי לדעת: טיפול, עננים שלא סומנו במפה, חריטות נוספות או שיטת הגידול בתעודת מעבדה."],
  ["Proportions diagram", "תרשים פרופורציות", "A profile of the stone with its table %, depth %, crown and pavilion angles, girdle thickness and culet — the numbers behind the cut.", "פרופיל של האבן עם אחוז השולחן, אחוז העומק, זוויות הכתר והפביליון, עובי החגורה והקולט — המספרים שמאחורי הליטוש."],
  ["Clarity plot", "מפת ניקיון", "A map of the main inclusions and blemishes, seen from above and below. Red symbols mark internal features, green marks external ones; a key lists them. Smaller report formats may omit the plot.", "מפה של הפנימיות והפגמים העיקריים, מלמעלה ומלמטה. סמלים אדומים מסמנים מאפיינים פנימיים, ירוקים — חיצוניים; מקרא מפרט אותם. בפורמטים מקוצרים המפה עשויה להיעדר."],
  ["Security features", "סימני אבטחה", "Paper reports carry features such as a hologram, microprint and a QR code; digital reports live in the laboratory's database. Either way, verify the number online.", "בתעודות מודפסות יש סימני אבטחה כמו הולוגרמה, מיקרו-הדפסה וקוד QR; תעודות דיגיטליות שמורות במאגר המעבדה. בכל מקרה — אמתו את המספר ברשת."]
];
function mockReport(he) {
  const L = (en, h) => (he ? h : en);
  // all coordinates in a 600 × 820 sample sheet; clearly marked SAMPLE
  const m = [[70, 132], [70, 196], [70, 236], [70, 300], [70, 430], [70, 470], [70, 510], [70, 552], [338, 104], [338, 350], [338, 610]];
  const ln = (y, a, b) => `<text x="40" y="${y}" class="k">${a}</text><text x="300" y="${y}" class="v" text-anchor="end">${b}</text><path class="r" d="M40 ${y + 8}H300"/>`;
  return `<svg class="dt-rep" viewBox="0 0 600 820" direction="ltr" role="img" aria-labelledby="rep-t rep-d">
<title id="rep-t">${L("Sample grading report, annotated", "תעודת דירוג לדוגמה, עם הסברים")}</title><desc id="rep-d">${L("An illustrative layout, not a real report and not any laboratory's design.", "פריסה להמחשה בלבד — לא תעודה אמיתית ולא העיצוב של מעבדה כלשהי.")}</desc>
<rect class="sheet" x="10" y="10" width="580" height="800" rx="4"/>
<text x="40" y="58" class="hd">${L("DIAMOND GRADING REPORT", "DIAMOND GRADING REPORT")}</text><text x="560" y="58" class="smp" text-anchor="end">SAMPLE · ${L("NOT A REAL REPORT", "לא תעודה אמיתית")}</text>
<path class="r2" d="M40 74H560"/>
<text x="40" y="104" class="sec">${L("REPORT", "REPORT")}</text>
${ln(132, "Report number", "0000000000")}${ln(152, "Date", "1 Jan 2026")}
<text x="40" y="180" class="sec">DESCRIPTION</text>
${ln(196, "Shape and cutting style", "Round Brilliant")}${ln(236, "Measurements", "6.45 – 6.48 × 3.98 mm")}
<text x="40" y="276" class="sec">GRADING RESULTS</text>
${ln(300, "Carat weight", "1.01 ct")}${ln(320, "Colour grade", "G")}${ln(340, "Clarity grade", "VS2")}${ln(360, "Cut grade", "Excellent")}
<text x="40" y="404" class="sec">ADDITIONAL INFORMATION</text>
${ln(430, "Polish / Symmetry", "Excellent / Excellent")}${ln(470, "Fluorescence", "None")}${ln(510, "Inscription", "“0000000000”")}${ln(552, "Comments", "Clouds are not shown.")}
<g class="prop" transform="translate(452 178)"><path class="d" d="M-100 0L-58 -24H58L100 0L0 86Z"/><path class="g" d="M-100 0H100"/><text y="-32" text-anchor="middle">57%</text><text x="-108" y="-6" text-anchor="end">34.5°</text><text x="-60" y="52" text-anchor="end">40.8°</text><text x="106" y="40">61.7%</text></g>
<text x="350" y="104" class="sec">PROPORTIONS</text>
<g class="plot" transform="translate(395 420)"><circle r="54"/><path d="M0-54L38-38L54 0L38 38L0 54L-38 38L-54 0L-38-38Z M0-28L20-20L28 0L20 20L0 28L-20 20L-28 0L-20-20Z"/><circle class="in" cx="12" cy="-8" r="2.5"/><path class="in" d="M-22 14l8-6"/></g>
<g class="plot" transform="translate(515 420)"><circle r="54"/><path d="M0 0L0-54M0 0L38-38M0 0L54 0M0 0L38 38M0 0L0 54M0 0L-38 38M0 0L-54 0M0 0L-38-38"/><path class="ex" d="M30 30l6 2"/></g>
<text x="350" y="350" class="sec">CLARITY CHARACTERISTICS</text>
<text x="350" y="500" class="k"><tspan class="in">●</tspan> Crystal  <tspan class="in">—</tspan> Feather  <tspan class="ex">—</tspan> Extra facet</text>
<rect class="sec2" x="350" y="620" width="210" height="120" rx="3"/><circle class="holo" cx="400" cy="680" r="26"/><rect class="qr" x="470" y="650" width="60" height="60"/><text x="350" y="610" class="sec">SECURITY</text>
${m.map(([x, y], i) => `<g class="pin" data-pin="${i}" transform="translate(${x === 70 ? 22 : x - 12} ${y - 5})"><circle r="11"/><text y="4" text-anchor="middle">${i + 1}</text></g>`).join("")}
</svg>`;
}
function bodyCert(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  return `${css}
<article class="dt dt-cert" data-dt="cert">
<header class="dt-hero g-wrap">
  <p class="g-k">${L("Diamonds · Certificates", "יהלומים · תעודות")}</p>
  <h1 class="g-h1">${L("Reading a diamond report", "לקרוא תעודת יהלום")}</h1>
  <p class="g-lede dt-answer">${L("A diamond “certificate” is a <strong>grading report</strong> from an independent laboratory, most often GIA or IGI. It records the stone's identity and quality — measurements, carat, colour, clarity, cut, finish, fluorescence, inscription — but not its price. GIA is the benchmark for natural diamonds; IGI is the most common for lab-grown stones, especially since GIA stopped giving them colour and clarity grades in October 2025. Always check the report number on the laboratory's own website and, ideally, match it to the inscription on the girdle.",
    "\"תעודה\" ליהלום היא <strong>דוח דירוג</strong> של מעבדה עצמאית, לרוב <bdi>GIA</bdi> או <bdi>IGI</bdi>. היא מתעדת את זהות האבן ואיכותה — מידות, משקל, צבע, ניקיון, ליטוש, גימור, פלואורסצנציה וחריטה — אבל לא את מחירה. <bdi>GIA</bdi> היא אמת המידה ליהלומים טבעיים; <bdi>IGI</bdi> נפוצה ביותר ביהלומי מעבדה, במיוחד מאז ש-<bdi>GIA</bdi> הפסיקה לתת להם דרגות צבע וניקיון באוקטובר 2025. תמיד בדקו את מספר התעודה באתר של המעבדה עצמה, ורצוי גם התאימו אותו לחריטה שעל החגורה.")}</p>
  <div class="g-acts"><a class="g-btn solid" href="https://www.gia.edu/report-check-landing" target="_blank" rel="noopener">${L("GIA Report Check", "בדיקת תעודת GIA")} ${ARROW}</a><a class="g-btn" href="https://www.igi.org/verify-your-report/" target="_blank" rel="noopener">${L("IGI Verify Your Report", "אימות תעודת IGI")} ${ARROW}</a></div>
</header>
${toolNav("certificates", he)}

<section class="g-sec dt-anno" data-cert aria-labelledby="h-anat">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-anat">${L("Anatomy of a report", "האנטומיה של תעודה")}</h2>
  <p class="g-prose">${L("A sample sheet, drawn for this guide — it imitates no laboratory's design and every value is invented for illustration. Choose a number to see what each part means.", "דף לדוגמה ששורטט עבור המדריך הזה — הוא אינו מחקה עיצוב של מעבדה כלשהי וכל הערכים בו בדויים להמחשה. בחרו מספר כדי לראות מה כל חלק אומר.")}</p>
  <div class="dt-anno-grid">
   <figure class="dt-rep-fig">${mockReport(he)}</figure>
   <ol class="dt-notes">${NOTES.map((n, i) => `<li data-note="${i}"><button type="button" aria-expanded="${i === 0 ? "true" : "false"}"><span class="g-num">${i + 1}</span>${he ? n[1] : n[0]}</button><p>${he ? n[3] : n[2]}</p></li>`).join("")}</ol>
  </div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-labs">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-labs">${L("GIA and IGI", "GIA ו-IGI")}</h2>
  <div class="dt-cols2">
   <div class="g-prose"><h3 class="g-h3"><bdi>GIA</bdi> · ${L("Gemological Institute of America", "המכון הגמולוגי של אמריקה")}</h3><p>${L("A non-profit institute founded in 1931 that created the 4Cs grading language and the D-to-Z and Flawless-to-I3 scales. For natural diamonds it issues the full Diamond Grading Report (with plot and proportions diagram), the smaller Diamond Dossier for stones between 0.15 and 1.99 ct (no plot; the number is laser-inscribed), and others. Since 1 October 2025, laboratory-grown stones receive a separate quality assessment as “Premium” or “Standard”.", "מכון ללא מטרות רווח שנוסד ב-1931, ויצר את שפת הדירוג של ארבעת ה-<bdi>C</bdi> ואת הסולמות <bdi>D</bdi>–<bdi>Z</bdi> ו-<bdi>FL</bdi>–<bdi>I3</bdi>. ליהלומים טבעיים הוא מנפיק את דוח הדירוג המלא (עם מפה ותרשים פרופורציות), את ה-<bdi>Diamond Dossier</bdi> המקוצר לאבנים של 0.15–1.99 קראט (ללא מפה; המספר נחרט בלייזר) ועוד. מאז 1 באוקטובר 2025 אבני מעבדה מקבלות הערכת איכות נפרדת: <bdi>Premium</bdi> או <bdi>Standard</bdi>.")}</p></div>
   <div class="g-prose"><h3 class="g-h3"><bdi>IGI</bdi> · ${L("International Gemological Institute", "המכון הגמולוגי הבינלאומי")}</h3><p>${L("Founded in Antwerp in 1975 and one of the largest grading laboratories in the world, with labs in many countries. IGI grades natural and laboratory-grown diamonds on the 4Cs and grades a very large share of the lab-grown stones on the market; its lab-grown reports state the origin and, where determined, the growth method (HPHT or CVD) and any post-growth treatment.", "נוסד באנטוורפן ב-1975 והוא מהמעבדות הגדולות בעולם, עם מעבדות במדינות רבות. <bdi>IGI</bdi> מדרג יהלומים טבעיים ויהלומי מעבדה לפי ארבעת ה-<bdi>C</bdi>, ומדרג חלק גדול מאוד מאבני המעבדה שבשוק; תעודות המעבדה שלו מציינות את המקור, ובמידת האפשר גם את שיטת הגידול (<bdi>HPHT</bdi> או <bdi>CVD</bdi>) וטיפולים לאחר הגידול.")}</p></div>
  </div>
 </div>
</section>

<section class="g-sec dt-labtbl" aria-labelledby="h-labcmp">
 <div class="g-wrap">
  <h2 class="g-h2" id="h-labcmp">${L("Three laboratories at a glance", "שלוש מעבדות במבט אחד")}</h2>
  <div class="g-table-wrap"><table class="g-table dt-wraptbl">
   <thead><tr><th></th><th><bdi>GIA</bdi></th><th><bdi>IGI</bdi></th><th><bdi>HRD Antwerp</bdi></th></tr></thead>
   <tbody>
    <tr><th scope="row">${L("Founded", "נוסדה")}</th><td>1931, ${L("USA (non-profit)", "ארה\"ב (ללא מטרות רווח)")}</td><td>1975, ${L("Antwerp", "אנטוורפן")}</td><td>1973, ${L("Antwerp", "אנטוורפן")}</td></tr>
    <tr><th scope="row">${L("Most associated with", "מזוהה בעיקר עם")}</th><td>${L("Natural diamonds; the reference for the 4Cs", "יהלומים טבעיים; אמת המידה של ארבעת ה-C")}</td><td>${L("Natural and, very widely, lab-grown diamonds", "יהלומים טבעיים, ובהיקף רחב מאוד גם יהלומי מעבדה")}</td><td>${L("Natural diamonds, especially in Europe", "יהלומים טבעיים, במיוחד באירופה")}</td></tr>
    <tr><th scope="row">${L("Lab-grown grading", "דירוג אבני מעבדה")}</th><td>${L("“Premium” / “Standard” since Oct 2025", "Premium / Standard מאוקטובר 2025")}</td><td>${L("Full 4Cs, origin and growth method stated", "ארבעת ה-C המלאים, עם מקור ושיטת גידול")}</td><td>${L("Grades lab-grown stones; origin stated", "מדרגת אבני מעבדה; המקור מצוין")}</td></tr>
    <tr><th scope="row">${L("Check a report", "בדיקת תעודה")}</th><td><a href="https://www.gia.edu/report-check-landing" target="_blank" rel="noopener"><bdi>Report Check</bdi></a></td><td><a href="https://www.igi.org/verify-your-report/" target="_blank" rel="noopener"><bdi>Verify Your Report</bdi></a></td><td><a href="https://www.hrdantwerp.com/" target="_blank" rel="noopener"><bdi>hrdantwerp.com</bdi></a></td></tr>
   </tbody></table></div>
 </div>
</section>

<section class="g-sec" aria-labelledby="h-ver">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
   <h2 class="g-h2" id="h-ver">${L("How to verify a report, in four steps", "איך מאמתים תעודה, בארבעה צעדים")}</h2>
   <ol class="dt-steps">
    <li>${L("Find the report number on the paper or digital report.", "מצאו את מספר התעודה בתעודה המודפסת או הדיגיטלית.")}</li>
    <li>${L("Enter it on the laboratory's own site: ", "הזינו אותו באתר של המעבדה עצמה: ")}<a href="https://www.gia.edu/report-check-landing" target="_blank" rel="noopener"><bdi>GIA Report Check</bdi></a> ${L("or", "או")} <a href="https://www.igi.org/verify-your-report/" target="_blank" rel="noopener"><bdi>IGI Verify Your Report</bdi></a>. ${L("Type the address yourself rather than following a link or QR code you were sent.", "הקלידו את הכתובת בעצמכם, ולא דרך קישור או קוד QR שנשלחו אליכם.")}</li>
    <li>${L("Compare every detail — shape, measurements, weight, grades, inscription — with the stone and the paper in your hand.", "השוו כל פרט — צורה, מידות, משקל, דירוגים, חריטה — לאבן ולתעודה שבידכם.")}</li>
    <li>${L("Ask to see the girdle inscription under a 10× loupe; it should match the number. A jeweller can also re-weigh and measure the stone.", "בקשו לראות את החריטה על החגורה בזכוכית מגדלת של 10×; היא אמורה להתאים למספר. צורף יכול גם לשקול ולמדוד את האבן מחדש.")}</li>
   </ol>
  </div>
  <div class="g-prose">
   <h3 class="g-h3">${L("What a report is not", "מה תעודה איננה")}</h3>
   <p>${L("It is not an appraisal: it states no value, and insurers ask for a separate valuation. It describes the stone as it was when graded — later damage or re-cutting changes it. And grades from different laboratories are not always interchangeable, so compare like with like.", "היא אינה הערכת שווי: אין בה מחיר, וחברות ביטוח מבקשות שמאות נפרדת. היא מתארת את האבן כפי שהייתה בעת הדירוג — נזק מאוחר יותר או ליטוש מחדש משנים אותה. ודירוגים ממעבדות שונות אינם תמיד ברי-השוואה, לכן השוו בין דומים.")}</p>
   <p>${L("The terms on a report are explained in", "המונחים שבתעודה מוסברים ב")} <a href="@/${pre}diamonds/4cs/">${L("The 4Cs", "ארבעת ה-C")}</a>; ${L("origin and lab-grown reports in", "מקור ותעודות של אבני מעבדה ב")} <a href="@/${pre}diamonds/lab-vs-natural/">${L("Natural vs Lab-Grown", "טבעי מול מעבדה")}</a>.</p>
  </div>
 </div>
</section>
<section class="g-sec" aria-labelledby="h-rfaq"><div class="g-wrap dt-split"><div class="dt-copy"><h2 class="g-h2" id="h-rfaq">${L("Questions", "שאלות")}</h2></div>${faq(FAQ_CERT(he))}</div></section>
${sources(he, ["giarc", "gialgd", "igiv", "gia4c"])}
${closing(he)}
</article>`;
}
const FAQ_CERT = (he) => he ? [
  ["האם תעודת יהלום היא הערכת שווי?", "לא. תעודת דירוג מתארת את זהות האבן ואיכותה ואינה מציינת מחיר. לביטוח נדרשת הערכת שווי נפרדת."],
  ["איך בודקים שתעודה אמיתית?", "מזינים את מספר התעודה באתר המעבדה עצמה — <bdi>GIA Report Check</bdi> או <bdi>IGI Verify Your Report</bdi> — ומשווים כל פרט לתעודה ולאבן, כולל החריטה על החגורה."],
  ["האם GIA מדרג יהלומי מעבדה?", "כן. מאז 1 באוקטובר 2025 <bdi>GIA</bdi> מעניק לאבני מעבדה הערכת איכות של <bdi>Premium</bdi> או <bdi>Standard</bdi> במקום דרגות צבע וניקיון פרטניות, וחורט \"<bdi>Laboratory-Grown</bdi>\" על החגורה."],
  ["האם קיימות תעודות GIA מזויפות?", "כן, ניסיונות זיוף מתועדים. לכן אין להסתפק בנייר: מזינים את המספר באתר המעבדה, משווים כל פרט ובודקים שהחריטה על החגורה תואמת."],
  ["האם IGI מחמירה פחות מ-GIA?", "בענף רווחת הדעה ש-<bdi>GIA</bdi> שמרני יותר בדירוג טבעיים, אבל זו הכללה. כל המעבדות משתמשות באותם סולמות, ושיקול הדעת עשוי להשתנות בדרגה אחת. השוו אבנים עם תעודות מאותה מעבדה."],
  ["האם גם אבני חן מקבלות תעודה?", "כן, ממעבדות שמתמחות באבני חן צבעוניות, כמו <bdi>GRS</bdi>, <bdi>Gübelin</bdi> ו-<bdi>SSEF</bdi>, וגם <bdi>GIA</bdi>. הן מתמקדות בזיהוי, בטיפולים ולעיתים במקור הגאוגרפי."],
  ["איך רואים את החריטה על החגורה?", "בזכוכית מגדלת של 10× או במיקרוסקופ, כשמטים את האבן כך שהחגורה פונה אליכם. החריטה זעירה ואינה נראית לעין ואינה פוגעת בדירוג."]
] : [
  ["Is a diamond certificate the same as an appraisal?", "No. A grading report describes identity and quality and states no price. Insurance requires a separate valuation."],
  ["How do I check that a report is genuine?", "Enter the report number on the laboratory's own site — GIA Report Check or IGI Verify Your Report — and compare every detail with the paper and the stone, including the girdle inscription."],
  ["Does GIA grade lab-grown diamonds?", "Yes. Since 1 October 2025 GIA gives laboratory-grown stones a “Premium” or “Standard” quality assessment instead of individual colour and clarity grades, and inscribes “Laboratory-Grown” on the girdle."],
  ["Are fake GIA reports a thing?", "Yes, forgeries are documented. That is why paper alone is not enough: enter the number on the laboratory's site, compare every detail, and check that the girdle inscription matches."],
  ["Is IGI less strict than GIA?", "A common trade view is that GIA grades natural diamonds more conservatively, but it is a generalisation. All use the same scales, and judgement can differ by a grade. Compare stones graded by the same laboratory."],
  ["Do gemstones get certificates too?", "Yes, from laboratories specialising in coloured stones such as GRS, Gübelin and SSEF, as well as GIA. They focus on identification, treatments and sometimes geographic origin."],
  ["How do I see the girdle inscription?", "With a 10× loupe or a microscope, tilting the stone so the girdle faces you. It is tiny, invisible to the naked eye and does not affect the grades."]
];

/* ============================================================ 6. FIND YOUR DIAMOND ============================================================ */
/* The answers are drawn, not listed: fine-line sketches (one stroke weight, champagne on black, viewBox 120 × 100) for the
   piece, the hand, the life and the priority, and the real diamond stills for the look. Drawn here so they also show
   without JavaScript. Class "l" = a fainter line, "d" = a filled dot. */
const n1 = (v) => Math.round(v * 10) / 10;
const ell = (cx, cy, rx, ry, c = "") => `<ellipse${c ? ` class="${c}"` : ""} cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
const pth = (d, c = "") => `<path${c ? ` class="${c}"` : ""} d="${d}"/>`;
const cir = (cx, cy, r, c = "") => `<circle${c ? ` class="${c}"` : ""} cx="${n1(cx)}" cy="${n1(cy)}" r="${n1(r)}"/>`;
// a diamond in profile: girdle half-width w at y; crown height h, table half-width t, pavilion depth p
const profile = (x, y, w, h, t, p) => pth(`M${n1(x - w)} ${n1(y)}L${n1(x - t)} ${n1(y - h)}H${n1(x + t)}L${n1(x + w)} ${n1(y)}L${n1(x)} ${n1(y + p)}Z`) +
  pth(`M${n1(x - w)} ${n1(y)}H${n1(x + w)}M${n1(x - t)} ${n1(y - h)}L${n1(x - w * .35)} ${n1(y)}L${n1(x)} ${n1(y - h)}L${n1(x + w * .35)} ${n1(y)}L${n1(x + t)} ${n1(y - h)}M${n1(x - w * .35)} ${n1(y)}L${n1(x)} ${n1(y + p)}L${n1(x + w * .35)} ${n1(y)}`, "l");
// a round brilliant seen from above: girdle r, table octagon and star facets
function brilliantTop(cx, cy, r) {
  const P = (a, rr) => [cx + rr * Math.cos(a), cy + rr * Math.sin(a)], T = [], S = [];
  for (let i = 0; i < 8; i++) { T.push(P(i * Math.PI / 4 + Math.PI / 8, r * .52)); S.push(P(i * Math.PI / 4, r)); }
  let d = "M" + T.map((p) => p.map(n1).join(" ")).join("L") + "Z";
  for (let i = 0; i < 8; i++) { const a = T[i], b = T[(i + 1) % 8], s = S[(i + 1) % 8]; d += `M${n1(a[0])} ${n1(a[1])}L${n1(s[0])} ${n1(s[1])}L${n1(b[0])} ${n1(b[1])}`; }
  return cir(cx, cy, r) + pth(d, "l");
}
const pearD = (cx, top, w, h) => `M${cx} ${top}C${n1(cx + w * .55)} ${n1(top + h * .38)} ${n1(cx + w)} ${n1(top + h * .62)} ${n1(cx + w * .62)} ${n1(top + h * .9)}C${n1(cx + w * .35)} ${n1(top + h * 1.04)} ${n1(cx - w * .35)} ${n1(top + h * 1.04)} ${n1(cx - w * .62)} ${n1(top + h * .9)}C${n1(cx - w)} ${n1(top + h * .62)} ${n1(cx - w * .55)} ${n1(top + h * .38)} ${cx} ${top}Z`;
// a finger, upright, with a band at y = 62 (used by the "hand" answers)
const finger = pth("M46 101C46.6 80 47.6 52 49 32C50 17 70 17 71 32C72.4 52 73.4 80 74 101") + pth("M53.5 33C54 24 66 24 66.5 33C66.6 38 53.4 38 53.5 33Z", "l") +
  pth("M52 86Q60 88.5 68 86M53 90Q60 92 67 90", "l") + pth("M46.9 59.5Q60 63 73.1 59.5M46.9 65Q60 68.5 73.1 65");
// a ring, front view, with its head at height hh above the band (used by the "life" answers)
const band = cir(60, 74, 20) + cir(60, 74, 16.5, "l");
const ART = {
  solitaire: ell(60, 70, 32, 14) + pth("M28 70.5C28.5 79 44 86.5 60 86.5S91.5 79 92 70.5", "l") + ell(60, 71.5, 26.5, 10, "l") +
    pth("M55 57.5L50.5 37M65 57.5L69.5 37M58 57L55.5 38M62 57L64.5 38") + profile(60, 36, 12.5, 6, 6.5, 13),
  everyday: ell(60, 52, 32, 12) + ell(60, 53, 27, 8.5, "l") + ell(60, 64, 32, 12) + ell(60, 65, 27, 8.5, "l") + ell(60, 76, 32, 12) + ell(60, 77, 27, 8.5, "l") +
    Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (.18 + .64 * i / 8); return cir(60 - 32 * Math.cos(a), 64 + 12 * Math.sin(a), 1.9); }).join(""),
  earrings: [42, 78].map((x) => cir(x, 26, 5.5) + pth(`M${x} 31.5V40`) + pth(pearD(x, 40, 9, 30)) + pth(`M${x} 44L${x - 4.5} 58L${x} 68L${x + 4.5} 58Z`, "l")).join(""),
  pendant: pth("M14 6C22 34 42 52 58.4 58.5M106 6C98 34 78 52 61.6 58.5", "l dash") + ell(60, 60.5, 2.6, 3.4) + pth(pearD(60, 66, 11, 30)) +
    pth("M60 70L54.5 86L60 95L65.5 86ZM54.5 86H65.5", "l"),
  bracelet: (() => {
    let s = ell(60, 56, 46, 19, "l") + ell(60, 56, 39, 14.5, "l");
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, x = 60 + 42.5 * Math.cos(a), y = 56 + 16.8 * Math.sin(a), f = .55 + .45 * Math.sin(a); s += cir(x, y, 1.4 + 1.3 * f, f < .45 ? "l" : ""); }
    return s;
  })(),
  elongate: finger + pth("M60 47C64.5 53 64.5 69 60 75C55.5 69 55.5 53 60 47Z") + pth("M60 47V75M56.7 61H63.3", "l") + pth("M80 47V75M78 47H82M78 75H82", "l"),
  presence: finger + cir(60, 62, 14.5) + cir(60, 62, 7.5, "l") + pth("M38 85H82M38 83V87M82 83V87", "l"),
  neat: finger + brilliantTop(60, 62, 7.5),
  any: finger + cir(60, 62, 9, "dash"),
  active: band + pth("M51.5 55.5V48.5H68.5V55.5") + pth("M53.5 48.5L56 44.5H64L66.5 48.5") + pth("M90 44.5V54M88 44.5H92M88 54H92", "l"),
  mixed: band + pth("M54.5 54.5L52 36M65.5 54.5L68 36") + profile(60, 35, 10, 5, 5.5, 10) + pth("M90 30V54M88 30H92M88 54H92", "l"),
  gentle: band + pth("M53 55C51 40 50 26 49.5 18M67 55C69 40 70 26 70.5 18M57 55L56 18.5M63 55L64 18.5") + profile(60, 17.5, 11, 5.5, 6, 11) + pth("M90 12V54M88 12H92M88 54H92", "l"),
  brilliance: brilliantTop(60, 52, 23) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 - Math.PI / 8; return pth(`M${n1(60 + 28 * Math.cos(a))} ${n1(52 + 28 * Math.sin(a))}L${n1(60 + 34 * Math.cos(a))} ${n1(52 + 34 * Math.sin(a))}`, "l"); }).join(""),
  size: cir(60, 52, 16, "dash") + ell(60, 52, 16.5, 25) + pth("M88 27V77M86 27H90M86 77H90", "l"),
  forgiving: pth("M41 33Q41 28 46 28H74Q79 28 79 33V71Q79 76 74 76H46Q41 76 41 71Z") + pth("M50 38H70V66H50ZM41 33L50 38M79 33L70 38M41 71L50 66M79 71L70 66M60 28L50 38M60 28L70 38M60 76L50 66M60 76L70 66M41 52L50 38M41 52L50 66M79 52L70 38M79 52L70 66", "l") +
    cir(56, 46, 1, "d") + cir(66.5, 59, .8, "d") + cir(47, 61, .9, "d"),
  character: cir(20, 58, 9, "l") + cir(43, 58, 9, "l") + cir(66, 58, 9, "l") + pth("M98 40L111 70H85Z") + pth("M98 40L98 60L111 70M98 60L85 70", "l")
};
const ZOOM = { solitaire: 1.25, everyday: 1.3, earrings: 1.3, pendant: 1.1, bracelet: 1.2, active: 1.12, mixed: 1.12, gentle: 1.1, brilliance: 1.32, size: 1.4, forgiving: 1.45, character: 1.12 };
const STILL = { sparkle: "round", lines: "emerald", romance: "pear", bold: "trillion", vintage: "cushion" };
// [value, label, second line] in English and in Hebrew
const QUIZ = [
  { id: "piece", en: "What will the diamond live in?", he: "באיזה תכשיט היהלום יחיה?", o: [
    ["solitaire", ["Solitaire ring", "engagement or a single stone"], ["טבעת סוליטר", "אירוסין או אבן יחידה"]],
    ["everyday", ["Everyday ring", "worn with other rings"], ["טבעת יומיומית", "לצד טבעות אחרות"]],
    ["earrings", ["Earrings", ""], ["עגילים", ""]], ["pendant", ["Pendant", ""], ["תליון", ""]],
    ["bracelet", ["Bracelet", "or an eternity line"], ["צמיד", "או שורת נצח"]]] },
  { id: "look", en: "Which light draws you in?", he: "איזה אור מושך אתכם?", o: [
    ["sparkle", ["Pure sparkle", "light everywhere"], ["נצנוץ טהור", "אור מכל כיוון"]],
    ["lines", ["Clean architecture", "long, calm flashes"], ["אדריכלות נקייה", "הבזקים ארוכים ושקטים"]],
    ["romance", ["Soft and romantic", "a gentle outline"], ["רך ורומנטי", "קו מתאר עדין"]],
    ["bold", ["Bold, unexpected", "a strong silhouette"], ["נועז ומפתיע", "צללית חזקה"]],
    ["vintage", ["Heirloom character", "old-world charm"], ["אופי של פעם", "כמו תכשיט שעובר במשפחה"]]] },
  { id: "hand", en: "On the hand, you would like it to…", he: "על היד, הייתם רוצים שהוא…", o: [
    ["elongate", ["Lengthen the finger", "a longer, slimmer line"], ["יאריך את האצבע", "קו ארוך ודק יותר"]],
    ["presence", ["Look its largest", "for its weight"], ["ייראה גדול ככל האפשר", "ביחס למשקלו"]],
    ["neat", ["Sit neat and compact", "symmetrical, close to the hand"], ["יישב מסודר וקומפקטי", "סימטרי וקרוב ליד"]],
    ["any", ["No preference", ""], ["אין העדפה", ""]]] },
  { id: "life", en: "How much do your hands do?", he: "כמה הידיים שלכם עובדות?", o: [
    ["active", ["A lot", "sport, hands-on work, little ones"], ["הרבה", "ספורט, עבודת כפיים, ילדים קטנים"]],
    ["mixed", ["A bit of everything", "work, weekends, evenings"], ["קצת מהכול", "עבודה, סופי שבוע וערבים"]],
    ["gentle", ["Mostly occasions", "dinners and celebrations"], ["בעיקר לאירועים", "ארוחות ערב וחגיגות"]]] },
  { id: "pri", en: "If you had to choose one priority…", he: "אם הייתם צריכים לבחור עדיפות אחת…", o: [
    ["brilliance", ["The most brilliance", ""], ["הכי הרבה ברק", ""]],
    ["size", ["The most size", "for the budget"], ["הכי הרבה גודל", "ביחס לתקציב"]],
    ["forgiving", ["Forgiving", "of faint colour and inclusions"], ["סלחנות", "לגוון קל ולפנימיות"]],
    ["character", ["Something few wear", ""], ["משהו שמעטים עונדים", ""]]] }
];
function bodyFind(he) {
  const L = (en, h) => (he ? h : en), pre = he ? "he/" : "";
  const art = (v) => STILL[v]
    ? `<span class="dt-ch-a dt-ch-still"><img src="@/media/diamonds/${STILL[v]}-300.webp" width="300" height="300" alt="" decoding="async"></span>`
    : `<span class="dt-ch-a"><svg class="dt-art" viewBox="0 0 120 100" aria-hidden="true" focusable="false">${ZOOM[v] ? `<g transform="translate(60 50) scale(${ZOOM[v]}) translate(-60 -50)">${ART[v]}</g>` : ART[v]}</svg></span>`;
  const steps = QUIZ.map((q, i) => `<fieldset class="dt-q" data-q="${i}"${i ? " hidden" : ""}><legend><span class="dt-qn g-num">${i + 1} / ${QUIZ.length}</span><span class="dt-qt">${he ? q.he : q.en}</span></legend>
    <div class="dt-qo" style="--n:${q.o.length}">${q.o.map(([v, en, h]) => { const [t, s] = he ? h : en; return `<label class="dt-ch"><input type="radio" name="q-${q.id}" value="${v}">${art(v)}<span class="dt-ch-t">${t}</span>${s ? `<span class="dt-ch-s">${s}</span>` : ""}</label>`; }).join("")}</div></fieldset>`).join("");
  return `${css}
<article class="dt dt-find" data-dt="find">
<header class="dt-hero g-wrap dt-hero-s">
  <p class="g-k">${L("Diamonds · Find Your Diamond", "יהלומים · מצאו את היהלום שלכם")}</p>
  <h1 class="g-h1">${L("Five questions to your shape", "חמש שאלות אל הצורה שלכם")}</h1>
  <p class="g-lede dt-answer">${L("Answer five short questions about the piece, the look you love, your hand and your life, and we suggest three diamond shapes with the reasons behind each — from an open scoring model you can read below. It takes about a minute and nothing is stored.",
    "ענו על חמש שאלות קצרות — על התכשיט, על המראה שאתם אוהבים, על היד ועל אורח החיים — ונציע שלוש צורות יהלום עם הנימוק לכל אחת, לפי מודל ניקוד פתוח שמוסבר למטה. זה לוקח כדקה, ושום דבר לא נשמר.")}</p>
</header>
<section class="dt-quiz g-wrap" data-quiz aria-label="${L("Questionnaire", "שאלון")}">
  <div class="dt-prog" aria-hidden="true"><span></span></div>
  <form class="dt-qform" novalidate>${steps}
    <div class="dt-qnav"><button type="button" class="g-btn dt-back" disabled>${L("Back", "הקודם")}</button><button type="button" class="g-btn solid dt-fwd" disabled>${L("Next", "הבא")} ${ARROW}</button></div>
  </form>
  <div class="dt-res" hidden tabindex="-1" aria-live="polite">
    <div class="dt-res-top">
      <div class="dt-res-view"><canvas class="dt-res-cv" aria-hidden="true"></canvas><div class="dt-res-2d"></div></div>
      <div class="dt-res-1"></div>
    </div>
    <div class="dt-res-alt"><p class="g-k">${L("Also worth seeing", "שווה לראות גם")}</p><ol class="dt-res-more"></ol></div>
    <div class="dt-res-ans"><p class="g-k">${L("Your answers", "התשובות שלכם")}</p><ul></ul></div>
    <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">${L("Book a private viewing", "קביעת פגישה פרטית")} ${ARROW}</a><button type="button" class="g-btn dt-share">${L("Copy link to my result", "העתקת קישור לתוצאה")}</button><button type="button" class="g-btn dt-again">${L("Start again", "להתחיל מחדש")}</button></div>
    <p class="g-small dt-share-o" aria-live="polite"></p>
  </div>
  <noscript><p class="g-prose">${L("This questionnaire needs JavaScript. Every shape is described on its own page: ", "השאלון דורש JavaScript. כל צורה מתוארת בעמוד משלה: ")}${shapeLinks(he)}.</p></noscript>
</section>
<section class="g-sec" aria-labelledby="h-model">
 <div class="g-wrap dt-split">
  <div class="dt-copy">
   <h2 class="g-h2" id="h-model">${L("How the suggestion is made", "איך נבנית ההמלצה")}</h2>
   <div class="g-prose">
    <p>${L("Each of the twelve shapes carries a small profile of traits scored 0 to 3: sparkle, architectural lines, softness, boldness, vintage character, elongation, durability (no exposed points), how well it forgives colour and inclusions, and how unusual it is. Its “spread” — face-up area per carat compared with a round — is calculated from the same approximate dimensions used in the", "לכל אחת משתים-עשרה הצורות פרופיל קטן של תכונות בציון 0 עד 3: נצנוץ, קווים אדריכליים, רכות, נועזות, אופי וינטג', הארכה, עמידות (ללא חודים חשופים), סלחנות לגוון ולפנימיות, ועד כמה היא נדירה. ה\"פריסה\" שלה — שטח פנים לקראט ביחס לעגול — מחושבת מאותן מידות משוערות שבהן משתמשת")} <a href="@/${pre}diamonds/carat-size/">${L("Carat Visualizer", "המחשת הקראט")}</a>.</p>
    <p>${L("Each answer gives weight to some traits (and, for the type of piece, a small bonus to shapes traditionally used in it). A shape's score is the sum of trait × weight; the three highest are shown, with the two traits that contributed most as the reasons. It is a starting point built on general gemmological consensus, not a verdict — the right stone is the one that moves you when you see it.", "כל תשובה נותנת משקל לחלק מהתכונות (ולגבי סוג התכשיט — גם בונוס קטן לצורות שמקובלות בו). הציון של צורה הוא סכום התכונה × המשקל; שלוש הגבוהות מוצגות, ושתי התכונות שתרמו הכי הרבה הן הנימוק. זו נקודת פתיחה שמבוססת על הסכמה גמולוגית כללית, לא פסק דין — האבן הנכונה היא זו שמרגשת אתכם כשאתם רואים אותה.")}</p>
   </div>
  </div>
  <div>${faq(FAQ_FIND(he))}</div>
 </div>
</section>
${toolNav("find-your-diamond", he)}
${sources(he, ["gia4c", "giacut"])}
${closing(he, `<a class="g-btn" href="@/${pre}diamonds/compare/">${L("Compare shapes", "השוואת צורות")}</a>`)}
</article>`;
}
const FAQ_FIND = (he) => he ? [
  ["האם ההמלצה מחליפה ייעוץ מקצועי?", "לא. היא עוזרת לצמצם את הבחירה ולהבין מה אתם אוהבים. את ההחלטה כדאי לקבל מול אבנים אמיתיות, באור אמיתי."],
  ["האם התשובות שלי נשמרות?", "לא. התשובות נשארות בדפדפן שלכם; הקישור לשיתוף מכיל רק את חמש הבחירות, בכתובת עצמה."],
  ["למה קיבלתי צורה שלא חשבתי עליה?", "כי המודל שוקל את כל התשובות יחד. הנימוקים לצד כל צורה מראים אילו תשובות קירבו אותה אליכם."]
] : [
  ["Does the suggestion replace professional advice?", "No. It helps you narrow the choice and put words to what you like. The decision is best made in front of real stones, in real light."],
  ["Are my answers stored?", "No. They stay in your browser; the share link contains only your five choices, in the address itself."],
  ["Why did I get a shape I hadn't considered?", "Because the model weighs all your answers together. The reasons beside each shape show which answers brought it closer to you."]
];

/* ============================================================ pages ============================================================ */
const P = [];
function add(id, en, he, bodyFn, extraSchema) {
  for (const lang of ["en", "he"]) {
    const isHe = lang === "he", m = isHe ? he : en, path = (isHe ? "he/" : "") + "diamonds/" + id + "/", alt = (isHe ? "" : "he/") + "diamonds/" + id + "/";
    const p = { path, lang, alt, chapter: "diamonds", title: m.title, description: m.description, mod: "dtools",
      crumbs: [[isHe ? "יהלומים" : "Diamonds", (isHe ? "he/" : "") + "diamonds/"], [m.crumb, path]], og: m.og, body: bodyFn(isHe) };
    p.schema = [article(p, m.h1), ...(extraSchema ? extraSchema(isHe, p) : [])];
    P.push(p);
  }
}
add("4cs",
  { title: "The 4Cs of Diamonds: Cut, Colour, Clarity, Carat | SILAVU", description: "The 4Cs explained with live tools: a light-ray cut diagram, the D–Z colour scale, a clarity loupe from FL to I3 and carat weight in grams and millimetres.", crumb: "The 4Cs", h1: "The 4Cs, seen rather than recited", og: "@@/img/ring-macro-1254.jpg" },
  { title: "4 ה-C של היהלום: ליטוש, צבע, ניקיון, משקל | SILAVU", description: "ארבעת ה-C בכלים חיים: תרשים קרני אור לליטוש, סולם הצבע D–Z, זכוכית מגדלת לניקיון מ-FL ועד I3, ומשקל הקראט בגרמים ובמילימטרים.", crumb: "ארבעת ה-C", h1: "ארבעת ה-C, לראות ולא רק לשנן", og: "@@/img/ring-macro-1254.jpg" },
  body4cs, (he) => [faqLD(FAQ_4CS(he), he ? "he" : "en-GB")]);
add("carat-size",
  { title: "Diamond Carat Size Chart: mm & On-Hand View | SILAVU", description: "See 0.25–5 ct diamonds in twelve shapes true to scale on a hand, with carat-to-mm charts for every shape and why some shapes look bigger for the same weight.", crumb: "Carat Visualizer", h1: "How big is a carat, really?", og: "@@/img/ring-worn-1254.jpg" },
  { title: "גודל יהלום לפי קראט: טבלת מ״מ ותצוגה על היד | SILAVU", description: "יהלומים מ-0.25 עד 5 קראט ב-12 צורות, בקנה מידה אמיתי על היד, עם טבלאות קראט-למ״מ לכל צורה ולמה צורות מסוימות נראות גדולות יותר באותו משקל.", crumb: "המחשת קראט", h1: "כמה גדול באמת קראט?", og: "@@/img/ring-worn-1254.jpg" },
  bodyCarat, (he) => [faqLD(FAQ_CARAT(he), he ? "he" : "en-GB")]);
add("compare",
  { title: "Compare Diamond Shapes Side by Side in 3D | SILAVU", description: "Turn two diamond shapes together in the same light at the same carat: true relative size, face-up area, ratio, cutting style, durability and sparkle.", crumb: "Compare Shapes", h1: "Two shapes, one light", og: "@@/img/aura-macro-1254.jpg" },
  { title: "השוואת צורות יהלום זו לצד זו בתלת-ממד | SILAVU", description: "סובבו שתי צורות יהלום יחד, באותו אור ובאותו משקל: גודל יחסי אמיתי, שטח פנים, יחס אורך-רוחב, סגנון ליטוש, עמידות ונצנוץ — זו מול זו.", crumb: "השוואת צורות", h1: "שתי צורות, אור אחד", og: "@@/img/aura-macro-1254.jpg" },
  bodyCompare, (he) => [faqLD(FAQ_CMP(he), he ? "he" : "en-GB")]);
add("lab-vs-natural",
  { title: "Lab-Grown vs Natural Diamonds: An Honest Guide | SILAVU", description: "Same chemistry, different origin, very different price and resale: a fair comparison of lab-grown and natural diamonds and how labs tell them apart.", crumb: "Natural vs Lab-Grown", h1: "Natural and lab-grown, without the noise", og: "@@/img/ring-macro-1254.jpg" },
  { title: "יהלום מעבדה מול יהלום טבעי: מדריך הוגן | SILAVU", description: "אותה כימיה, מקור שונה, מחיר וערך חוזר שונים מאוד. השוואה הוגנת בין יהלום מעבדה (סינתטי) ליהלום טבעי, איך הם נוצרים ואיך מעבדות מבדילות ביניהם.", crumb: "טבעי מול מעבדה", h1: "טבעי וגדל במעבדה, בלי הרעש", og: "@@/img/ring-macro-1254.jpg" },
  bodyLab, (he) => [faqLD(FAQ_LAB(he), he ? "he" : "en-GB")]);
add("certificates",
  { title: "Diamond Certificates: GIA vs IGI & How to Verify | SILAVU", description: "What a GIA, IGI or HRD report tells you, line by line on an annotated sample, how to verify the number online, and what changed for lab-grown grading in 2025.", crumb: "Certificates", h1: "Reading a diamond report", og: "@@/img/ring-signed-1254.jpg" },
  { title: "תעודת יהלום: GIA מול IGI ואיך לאמת | SILAVU", description: "מה באמת אומרת תעודת GIA, IGI או HRD, שורה אחר שורה על תעודה לדוגמה, איך לאמת את מספר התעודה באתר המעבדה — ומה השתנה ב-2025 בדירוג יהלומי מעבדה.", crumb: "תעודות", h1: "לקרוא תעודת יהלום", og: "@@/img/ring-signed-1254.jpg" },
  bodyCert, (he) => [faqLD(FAQ_CERT(he), he ? "he" : "en-GB"), { "@context": "https://schema.org", "@type": "HowTo", inLanguage: he ? "he" : "en-GB", name: he ? "איך מאמתים תעודת יהלום" : "How to verify a diamond grading report",
    step: (he ? ["מצאו את מספר התעודה.", "הזינו אותו באתר המעבדה עצמה (GIA Report Check או IGI Verify Your Report).", "השוו כל פרט לאבן ולתעודה.", "בדקו את החריטה על החגורה בזכוכית מגדלת של 10×."] : ["Find the report number.", "Enter it on the laboratory's own site (GIA Report Check or IGI Verify Your Report).", "Compare every detail with the stone and the paper.", "Check the girdle inscription under a 10× loupe."]).map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) }]);
add("find-your-diamond",
  { title: "Which Diamond Shape Suits You? 60-Second Quiz | SILAVU", description: "Answer five quick questions about the piece, the look you love, your hand and lifestyle, and see three diamond shapes suggested with clear reasons for each.", crumb: "Find Your Diamond", h1: "Five questions to your shape", og: "@@/img/promise-macro-1254.jpg" },
  { title: "איזו צורת יהלום מתאימה לך? שאלון קצר | SILAVU", description: "ענו על חמש שאלות קצרות על התכשיט, המראה שאתם אוהבים, היד ואורח החיים, וקבלו שלוש צורות יהלום מומלצות עם נימוק ברור לכל אחת מהן.", crumb: "מצאו את היהלום שלכם", h1: "חמש שאלות אל הצורה שלכם", og: "@@/img/promise-macro-1254.jpg" },
  bodyFind, (he) => [faqLD(FAQ_FIND(he), he ? "he" : "en-GB")]);

export default P;
