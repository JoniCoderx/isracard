/* SILAVU — The Jewellery Guide, chapter 04: The Gold Atelier.
   gold/ (karats, colours, hallmarks, wear and care, with the 3D atelier ring), gold-price/ (the live board) and
   gold-calculator/ (purity × weight × live price), each in English and Hebrew. Interactive parts: js/gold.js. */
const ORG = { "@type": "Organization", name: "SILAVU", url: "https://jonicoderx.github.io/isracard/" };
const URL0 = "https://jonicoderx.github.io/isracard/guide01/";
const arrow = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M14 1l5 4-5 4"/></svg>`;
const CSS = `<link rel="stylesheet" href="@/assets/gold.css">`;

function faq(items, title, id = "faq") {
  const html = `<section class="g-sec gd-faq-sec" aria-labelledby="${id}"><div class="g-wrap gd-cols">
    <h2 class="g-h2" id="${id}">${title}</h2>
    <div class="g-faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>
  </div></section>`;
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q.replace(/<[^>]+>/g, ""), acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) };
  return { html, schema };
}
const article = (lang, path, headline, description) => ({ "@context": "https://schema.org", "@type": "Article", inLanguage: lang, headline, description, mainEntityOfPage: URL0 + path, publisher: ORG, author: ORG, image: URL0 + "../models/ring-1400.jpg", dateModified: "2026-12-16" });

/* ───────────────────────── gold/ — the atelier ───────────────────────── */
const COMB = Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join("");
const KTS = [9, 14, 18, 21, 22, 24];

function atelier(L) {
  const he = L === "he";
  const metals = he
    ? [["yellow", "זהב צהוב", "750"], ["white", "זהב לבן", "750 · רודיום"], ["rose", "זהב אדום", "750"], ["platinum", "פלטינה", "950"]]
    : [["yellow", "Yellow gold", "750"], ["white", "White gold", "750 · rhodium"], ["rose", "Rose gold", "750"], ["platinum", "Platinum", "950"]];
  const lights = he ? [["studio", "סטודיו"], ["day", "אור יום"], ["candle", "אור נרות"]] : [["studio", "Studio"], ["day", "Daylight"], ["candle", "Candlelight"]];
  return `<section class="gd-atelier" aria-labelledby="gd-at-h">
  <div class="gd-stage" data-gd-stage data-metal="yellow">
    <figure class="gd-fb"><img src="@@/studio/ring-side-1100.webp" srcset="@@/studio/ring-side-700.webp 700w, @@/studio/ring-side-1100.webp 1100w" sizes="(max-width: 900px) 92vw, 60vw" width="1100" height="1100" loading="lazy" decoding="async" alt="${he ? "טבעת יהלומים של SILAVU בזהב לבן, בצילום צד על רקע בהיר" : "A SILAVU diamond ring in white gold, photographed from the side on a pale ground"}"></figure>
    <canvas tabindex="0" aria-label="${he ? "טבעת סוליטר בתלת־ממד. גררו הצידה או השתמשו במקשי החצים כדי לסובב אותה." : "A solitaire ring in 3D. Drag sideways, or use the arrow keys, to turn it."}"></canvas>
    <p class="gd-msg" data-gd-msg role="status"></p>
    <p class="gd-hint" aria-hidden="true">${he ? "גררו כדי לסובב" : "Drag to turn"}</p>
  </div>
  <div class="gd-panel">
    <h2 class="gd-ph" id="gd-at-h">${he ? "טבעת אחת, ארבע מתכות" : "One ring, four metals"}</h2>
    <p class="gd-pl">${he ? "אותה טבעת סוליטר — שוק בעל רכס חד, פנים מעוגל ונוח, ארבע שיניים — ממודלת בקוד. בחרו מתכת ותאורה." : "The same solitaire — a knife-edge shank, a comfort-fit inside, four claws — modelled in code. Choose a metal and a light."}</p>
    <div class="gd-metals" role="group" aria-label="${he ? "מתכת" : "Metal"}">
      ${metals.map(([k, n, f], i) => `<button type="button" data-metal="${k}" aria-pressed="${i === 0}"><i class="gd-dot ${k}" aria-hidden="true"></i><span>${n}</span><small>${f}</small></button>`).join("")}
    </div>
    <p class="gd-note" data-gd-note aria-live="polite"><b></b><span></span></p>
    <div class="gd-lights" role="group" aria-label="${he ? "תאורה" : "Light"}">
      ${lights.map(([k, n], i) => `<button type="button" data-light="${k}" aria-pressed="${i === 0}">${n}</button>`).join("")}
    </div>
    <label class="gd-dial"><span>${he ? "סובבו את האור" : "Turn the light"}</span><input type="range" min="0" max="360" step="1" value="34" data-gd-dial></label>
    <p class="gd-lnote" data-gd-lnote aria-live="polite">${he ? "סטודיו: תיבות אור רכות ואחידות — כך מצלמים צורפים מתכת." : "Studio: soft, even boxes of light — how jewellers photograph metal."}</p>
  </div>
</section>`;
}

function purityScale(L) {
  const he = L === "he";
  return `<div class="gd-scale" data-gd-scale style="--k:18">
  <div class="gd-scale-read">
    <p class="gd-big"><span data-gd-fine>750</span><small>‰</small></p>
    <p class="gd-read"><b>${he ? `<span data-gd-kt>18</span> קראט` : `<span data-gd-kt>18</span>K`}</b> · <span data-gd-pct>${he ? "75% זהב" : "75% gold"}</span></p>
  </div>
  <div class="gd-comb" aria-hidden="true">${COMB}</div>
  <p class="gd-comb-cap" aria-hidden="true"><span>${he ? "24 חלקים" : "24 parts"}</span><span>${he ? "זהב" : "gold"} <i class="sw g"></i> ${he ? "סגסוגת" : "alloy"} <i class="sw a"></i></span></p>
  <div class="gd-ruler" aria-hidden="true">${[375, 585, 750, 875, 916, 999].map((f) => `<b style="--x:${f / 1000}"></b>`).join("")}<span class="gd-ruler-mk" style="--x:.75"><span data-gd-mk>750</span></span><em>0</em><em>1000 ‰</em></div>
  <div class="gd-kts" role="group" aria-label="${he ? "בחרו קראט" : "Choose a karat"}">
    ${KTS.map((k) => `<button type="button" data-k="${k}" aria-pressed="${k === 18}"${he ? ` aria-label="${k} קראט"` : ""}>${he ? k : `${k}K`}</button>`).join("")}
  </div>
  <p class="gd-out" data-gd-out aria-live="polite">${he ? "תקן התכשיטים העדינים באירופה, ונפוץ מאוד גם באמירויות: צבע עמוק, עמידות טובה להשחרה, ובסגסוגת הנכונה — עמיד בשחיקה כמו קראטים נמוכים יותר." : "The fine-jewellery standard across Europe, and widely made in the UAE: deep colour, good resistance to tarnish, and — with the right alloy — as hard-wearing as lower carats."}</p>
</div>`;
}

const bar = (parts) => `<div class="gd-bar" aria-hidden="true">${parts.map(([w, cls]) => `<span class="${cls}" style="--w:${w}"></span>`).join("")}</div><p class="gd-leg">${parts.map(([w, cls, label]) => `<span><i class="${cls}"></i>${label} <b>${w}%</b></span>`).join("")}</p>`;

function hallmarkArt(he) {
  const cap = he ? ["סימן היצרן", "סימן הטוהר", "סימן מכון הבדיקה", "אות השנה (רשות)"] : ["Sponsor’s mark", "Fineness", "Assay office", "Date letter (optional)"];
  return `<figure class="gd-marks">
  <svg viewBox="0 0 460 120" role="img" aria-label="${he ? "איור של רצועת חותמות: סימן יצרן, 750, סימן מכון וסימן שנה. איור בלבד, לא חותמת רשמית." : "An illustration of a strip of marks: a sponsor’s mark, 750, an office mark and a date letter. Illustration only, not an official mark."}">
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <rect x="10" y="30" width="86" height="52" rx="10"/>
      <path d="M134 30h70l12 12v28l-12 12h-70l-12-12V42z"/>
      <circle cx="292" cy="56" r="28"/>
      <path d="M362 30h66v30c0 16-14 24-33 30-19-6-33-14-33-30z"/>
    </g>
    <g fill="currentColor" font-family="Jost, sans-serif" font-weight="300" text-anchor="middle">
      <text x="53" y="64" font-size="22" letter-spacing="3">A·B</text>
      <text x="169" y="65" font-size="24" letter-spacing="2">750</text>
      <path d="M280 66l12-22 12 22z" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <text x="395" y="65" font-size="24" font-style="italic">a</text>
    </g>
  </svg>
  <figcaption>${cap.map((c) => `<span>${c}</span>`).join("")}</figcaption>
  <p class="g-small">${he ? "איור כללי בלבד — הצורות והסמלים האמיתיים משתנים ממדינה למדינה וממכון למכון." : "A generic illustration only — real shapes and symbols differ by country and by office."}</p>
</figure>`;
}

function goldPage(L) {
  const he = L === "he", P = he ? "he/" : "";
  const F = he ? faq([
    ["האם זהב 18 קראט עדיף על 14 קראט?", "תלוי במה שחשוב לכם. ב־18 קראט יש 75% זהב: הצבע עמוק יותר, הוא עמיד יותר בפני השחרה ומתאים יותר לעור רגיש. ב־14 קראט יש 58.5% זהב: הוא זול יותר, ובסגסוגות רבות קשיח מעט יותר בשחיקה יומיומית. ההבדל בעמידות תלוי בסגסוגת ובעבודה לא פחות מבקראט."],
    ["האם זהב לבן הוא זהב אמיתי?", "כן. זהב לבן 18 קראט מכיל בדיוק כמו זהב צהוב 18 קראט — 75% זהב. ההבדל הוא במתכות המסגסגות (פלדיום או ניקל במקום כסף ונחושת), ובדרך כלל גם בציפוי רודיום דק שנותן את הלובן הבוהק."],
    ["מה המשמעות של החותמת 750?", "750 היא טוהר באלפיות: 750 חלקים זהב מתוך 1,000, כלומר 75%, שהם 18 קראט. באותו אופן 585 הוא 14 קראט, 375 הוא 9 קראט, 875 הוא 21 קראט, 916 הוא 22 קראט ו־999 הוא זהב טהור."],
    ["האם זהב אדום (ורוד) דוהה?", "לא. הגוון נובע מהנחושת שבסגסוגת עצמה, לא מציפוי, ולכן אינו נשחק. עם השנים הוא עשוי להעמיק מעט. מי שרגיש לנחושת צריך לדעת שיש בו יותר נחושת מאשר בזהב צהוב."],
    ["למה 22 קראט מסומן 916 ולא 917?", "22 חלקי 24 הם ‎91.67%‎. תקן החותמת המקובל הוא 916, כלומר לפחות 916 אלפיות — המספר מציין את הטוהר המינימלי המובטח."],
    ["האם פלטינה היא סוג של זהב?", "לא. פלטינה היא מתכת נפרדת, לבנה מטבעה, צפופה וכבדה יותר מזהב. בתכשיטים היא מסומנת לרוב 950 (95% פלטינה). היא אינה זקוקה לציפוי, ועם הזמן מקבלת פטינה סאטנית שאפשר ללטש."],
  ], "שאלות נפוצות") : faq([
    ["Is 18K gold better than 14K?", "It depends on what matters to you. 18K is 75% gold: a deeper colour, better resistance to tarnish and usually kinder to sensitive skin. 14K is 58.5% gold: more affordable and, in many alloys, a little harder in daily wear. How durable a piece is depends on its alloy and how it was made as much as on its carat."],
    ["Is white gold real gold?", "Yes. 18K white gold holds exactly as much gold as 18K yellow — 75%. The difference is the alloying metals (palladium or nickel instead of silver and copper), and usually a thin plate of rhodium that gives the bright white finish."],
    ["What does a 750 stamp mean?", "750 is fineness in parts per thousand: 750 parts of gold in 1,000, or 75%, which is 18K. In the same way 585 is 14K, 375 is 9K, 875 is 21K, 916 is 22K and 999 is fine gold."],
    ["Does rose gold fade?", "No. Its colour comes from the copper in the alloy itself, not from a plating, so it does not wear off; over the years it may deepen slightly. Anyone sensitive to copper should know it contains more copper than yellow gold."],
    ["Why is 22K stamped 916 and not 917?", "22 parts in 24 is 91.67%. The accepted hallmark standard is 916, meaning at least 916 parts per thousand — the number states the minimum fineness guaranteed."],
    ["Is platinum a kind of gold?", "No. Platinum is a separate metal, naturally white, and denser and heavier than gold. In jewellery it is usually stamped 950 (95% platinum). It needs no plating and, with wear, takes on a satin patina that can be polished away."],
  ], "Questions");

  const title = he ? "קראט בזהב: 24, 18 ו-14 קראט וצבעי זהב | SILAVU" : "Gold Karats Explained: 24K, 18K, 14K & Colours | SILAVU";
  const description = he
    ? "מה אומרות החותמות 750, 585 ו-999, ‏18 מול 14 קראט מבחינת עמידות ועור רגיש, איך נוצרים זהב לבן, צהוב ואדום ואיך שומרים עליהם — לפני שקונים."
    : "What the 750, 585 and 999 stamps mean, 18K vs 14K for durability and skin, and how white, yellow and rose gold are made and cared for — before you buy.";
  const h1 = he ? "קראט בזהב, בהסבר אחד" : "Gold karats, explained";

  const body = he ? `${CSS}
<article class="gd">
<header class="gd-hero g-wrap">
  <p class="g-k">פרק 04 · סדנת הזהב</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">קראט הוא טוהר שנמדד בעשרים־וארבעיות. ‏24 קראט הם ‎99.9%‎ זהב; ‏22 קראט — ‎91.6%‎; ‏18 קראט — 75%, עם החותמת 750; ‏14 קראט — ‎58.5%‎, חותמת 585; ‏9 קראט — ‎37.5%‎, חותמת 375. השאר הוא סגסוגת — והיא, לא הזהב, קובעת אם התכשיט צהוב, לבן או אדום.</p>
</header>
${atelier("he")}

<section class="g-sec" aria-labelledby="gd-p">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">טוהר</p>
      <h2 class="g-h2" id="gd-p">עשרים וארבעה חלקים</h2>
      <div class="g-prose">
        <p>המילה קראט באה מזרע החרוב, ששימש פעם משקולת. בזהב היא אינה מידת משקל אלא <strong>שבר</strong>: כמה חלקים מתוך 24 הם זהב טהור. לכן 18 קראט הם 18 חלקי זהב ושישה חלקים של מתכות אחרות.</p>
        <p>על התכשיט עצמו הטוהר מוטבע בדרך כלל באלפיות — <strong>טוהר (fineness)</strong>: ‏750 במקום 18 קראט. המספר הוא מינימום מובטח, ולכן הוא מעוגל כלפי מטה או לתקן מוסכם: ‏14 קראט הם בחשבון ‎58.3%‎, אבל התקן הוא 585.</p>
        <p>בחרו קראט כדי לראות כמה ממנו זהב.</p>
      </div>
    </div>
    ${purityScale("he")}
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-t">
  <div class="g-wrap">
    <h2 class="g-h2" id="gd-t">הקראטים במבט אחד</h2>
    <div class="g-table-wrap" tabindex="0" role="region" aria-labelledby="gd-t"><table class="g-table gd-table">
      <thead><tr><th scope="col">קראט</th><th scope="col">חותמת</th><th scope="col">זהב</th><th scope="col">צבעים</th><th scope="col">שחיקה</th><th scope="col">היכן פוגשים אותו</th></tr></thead>
      <tbody>
        <tr><td>24</td><td>999</td><td>‎99.9%‎</td><td>צהוב בלבד</td><td>רך מאוד</td><td>מטילים, מטבעות, תכשיטים מסורתיים</td></tr>
        <tr><td>22</td><td>916</td><td>‎91.6%‎</td><td>צהוב עמוק</td><td>רך</td><td>הודו והמפרץ</td></tr>
        <tr><td>21</td><td>875</td><td>‎87.5%‎</td><td>צהוב עמוק</td><td>רך יחסית</td><td>המפרץ והמזרח התיכון</td></tr>
        <tr class="on"><td>18</td><td>750</td><td>75%</td><td>צהוב, לבן, אדום</td><td>טובה</td><td>תכשיטים עדינים באירופה ובאמירויות</td></tr>
        <tr><td>14</td><td>585</td><td>‎58.5%‎</td><td>צהוב, לבן, אדום</td><td>טובה</td><td>ישראל, ארה״ב, מרכז אירופה</td></tr>
        <tr><td>9</td><td>375</td><td>‎37.5%‎</td><td>צהוב חיוור, לבן, אדום</td><td>קשיח, עלול להשחיר</td><td>בריטניה; לא נחשב ״זהב״ בארה״ב</td></tr>
      </tbody>
    </table></div>
    <p class="g-small">התקנים החוקיים משתנים בין מדינות: בבריטניה, למשל, 9 קראט הוא התקן הנמוך ביותר, ובארה״ב המינימום למכירה כ״זהב״ הוא 10 קראט.</p>
  </div>
</section>

<section class="g-sec gd-colour" aria-labelledby="gd-c">
  <div class="g-wrap">
    <p class="g-k">צבע</p>
    <h2 class="g-h2" id="gd-c">הצבע הוא הסגסוגת</h2>
    <p class="g-lede">בזהב 18 קראט יש תמיד 75% זהב. רבע המשקל שנותר — כסף, נחושת, פלדיום — הוא שמכריע את הגוון.</p>
    <div class="gd-alloys">
      <div class="gd-alloy"><h3 class="g-h3">זהב צהוב</h3>${bar([[75, "au", "זהב"], [12.5, "ag", "כסף"], [12.5, "cu", "נחושת"]])}<p>כסף ונחושת בחלקים כמעט שווים שומרים על הצבע הטבעי של הזהב ומחזקים אותו. יותר כסף — גוון ירקרק־בהיר; יותר נחושת — חם יותר.</p></div>
      <div class="gd-alloy"><h3 class="g-h3">זהב לבן</h3>${bar([[75, "au", "זהב"], [13, "pd", "פלדיום"], [12, "ag", "כסף ואחרות"]])}<p>פלדיום (או ניקל) מלבין את הזהב, אבל לא לגמרי: הסגסוגת לבנה־אפרפרה או שמנתית. לכן רוב הזהב הלבן מצופה ב<strong>רודיום</strong>, מתכת ממשפחת הפלטינה, לגימור בוהק.</p></div>
      <div class="gd-alloy"><h3 class="g-h3">זהב אדום (ורוד)</h3>${bar([[75, "au", "זהב"], [20.5, "cu", "נחושת"], [4.5, "ag", "כסף"]])}<p>הנחושת היא הסומק. ככל שיש יותר ממנה הגוון מתקרב לאדום, והמתכת מעט קשיחה יותר. ‏<bdi>ISO 8654</bdi> נותן לגוונים הסטנדרטיים שמות כמו <bdi>3N</bdi> (צהוב) ו־<bdi>5N</bdi> (אדום).</p></div>
    </div>
    <p class="g-small">ההרכבים מקורבים: כל בית יציקה מאזן את הסגסוגת שלו, וזהב לבן מבוסס ניקל קיים לצד זהב לבן מבוסס פלדיום. באיחוד האירופי שחרור ניקל ממוצרים במגע ממושך עם העור מוגבל בחוק.</p>
    <aside class="gd-pt"><h3 class="g-h3">ופלטינה?</h3><p>פלטינה אינה זהב. בתכשיטים היא מסומנת לרוב 950, לבנה מטבעה, צפופה בכשליש מזהב 18 קראט ולכן כבדה יותר ביד. היא אינה צריכה ציפוי; שריטות בה מזיזות מתכת במקום להסיר אותה, ונוצרת פטינה סאטנית.</p></aside>
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-h">
  <div class="g-wrap gd-split rev">
    <div>
      <p class="g-k">חותמות</p>
      <h2 class="g-h2" id="gd-h">מה מספרת החותמת</h2>
      <div class="g-prose">
        <p>חותמת (<bdi>hallmark</bdi>) היא סימון של טוהר המתכת, ובמדינות רבות גם של מי שאחראי לתכשיט ושל המכון שבדק אותו. הכללים — אילו פריטים חייבים בסימון, מאיזה משקל ואילו תקנים מותרים — <strong>משתנים ממדינה למדינה</strong>, ולכן כדאי לאמת מול הגוף הרשמי במקום.</p>
        <p><strong>בריטניה:</strong> לפי חוק הסימון (<bdi>Hallmarking Act 1973</bdi>), תכשיט זהב שנמכר כזהב חייב בחותמת אם משקלו גרם אחד ומעלה. חותמת מלאה כוללת שלושה סימני חובה — סימן היצרן, סימן הטוהר וסימן אחד מארבעת מכוני הבדיקה (לונדון, ברמינגהאם, שפילד, אדינבורו); אות השנה היא רשות. תקני הזהב: 375, ‏585, ‏750, ‏916, ‏990 ו־999.</p>
        <p><strong>ישראל:</strong> מכון התקנים הישראלי, באמצעות המדור למתכות יקרות בתל אביב, משמש כמכון הבדיקה והסימון. ישראל חברה באמנת הסימון הבין־לאומית (<bdi>Hallmarking Convention</bdi>) מאז 2005 ומכירה בסימן המשותף שלה. התקנים המופיעים לזהב כוללים 375, ‏585, ‏750, ‏875, ‏916 ו־999; את הכללים המעודכנים יש לבדוק מול המכון.</p>
        <p><strong>איחוד האמירויות:</strong> החוק הפדרלי לסימון מתכות יקרות קובע את תקני הזהב, ובהם 999, ‏916, ‏875 ו־750; בדובאי בודקת אותם המעבדה המרכזית של עיריית דובאי (<bdi>Dubai Central Laboratory</bdi>). ‏21 ו־22 קראט נפוצים כאן יותר מבאירופה.</p>
        <p><strong>הסימן המשותף (<bdi>CCM</bdi>):</strong> במדינות החברות באמנה מוכר סימן אחד — מאזניים, ולצידם מספר הטוהר — שמאפשר לתכשיט לעבור ביניהן בלי בדיקה חוזרת.</p>
      </div>
    </div>
    ${hallmarkArt(true)}
  </div>
</section>

<section class="g-sec gd-wear" aria-labelledby="gd-w">
  <div class="g-wrap gd-split">
    <figure class="gd-photo"><img src="@@/models/ring-900.jpg" srcset="@@/models/ring-900.jpg 900w, @@/models/ring-1400.jpg 1400w" sizes="(max-width: 900px) 92vw, 40vw" width="900" height="1125" loading="lazy" decoding="async" alt="אישה מניחה את ידה על לחייה, ועל אצבעה טבעת יהלומים עדינה של SILAVU"></figure>
    <div>
      <p class="g-k">עמידות</p>
      <h2 class="g-h2" id="gd-w">טוהר מול קשיות</h2>
      <div class="g-prose">
        <p>זהב טהור רך מאוד: אפשר לשרוט אותו בציפורן כמעט. כל מתכת שמוסיפים לו מקשה אותו, ולכן 22 ו־24 קראט מתאימים יותר לתכשיטים שאינם נענדים בעבודה יומיומית קשה, ופחות לשיבוצים שצריכים להחזיק אבן לאורך שנים.</p>
        <p>אבל <strong>פחות זהב אינו תמיד חזק יותר</strong>. הקשיות תלויה בסגסוגת, ביציקה ובעיבוד (ריקוע, משיכה, חימום). סגסוגות 18 קראט רבות מגיעות לקשיות שאינה נופלת מזו של 9 קראט, והן גמישות יותר ועמידות יותר בפני השחרה. זהב לבן מבוסס ניקל קשיח במיוחד; זהב אדום קשיח מעט יותר מצהוב בגלל הנחושת.</p>
        <p>לטבעת שנענדת כל יום, 14 ו־18 קראט הם הבחירה המקובלת. מה שקובע את חיי התכשיט הוא גם עובי השוק, איכות השיניים ומה עושים איתו ביום־יום.</p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-m">
  <div class="g-wrap">
    <p class="g-k">טיפול</p>
    <h2 class="g-h2" id="gd-m">לשמור על הברק</h2>
    <ol class="gd-care">
      <li><h3 class="g-h3">ציפוי רודיום לזהב לבן</h3><p>הציפוי דק מאוד, ונשחק ראשון בצד הפנימי של הטבעת ובחלקה התחתון. כשמבצבץ גוון חם, צורף מנקה, מלטש ומצפה מחדש. בטבעת יומיומית זה קורה לרוב כל שנה עד כמה שנים — תלוי בשחיקה ובעובי הציפוי.</p></li>
      <li><h3 class="g-h3">ליטוש לצהוב ולאדום</h3><p>הצבע הוא המתכת עצמה, כך שאין ציפוי לחדש. מים פושרים, מעט סבון עדין ומברשת רכה; מטלית ליטוש לזהב להחזרת הברק.</p></li>
      <li><h3 class="g-h3">כלור ובריכות</h3><p>כלור תוקף את המתכות המסגסגות, במיוחד בקראטים נמוכים, ועלול לגרום לסדקים במקומות מתוחים כמו שיניים. מסירים לפני בריכה, ג׳קוזי וניקיון עם אקונומיקה.</p></li>
      <li><h3 class="g-h3">פטינה של פלטינה</h3><p>פלטינה מקבלת עם הזמן מראה סאטני רך. יש מי שאוהבים אותו; צורף יכול ללטש אותה חזרה לברק מלא.</p></li>
      <li><h3 class="g-h3">אחסון</h3><p>כל תכשיט בנפרד, בכיס בד או בתא משלו: יהלום שורט זהב, וזהב שורט זהב.</p></li>
    </ol>
    <p class="gd-more"><a href="@/he/jewellery-care/">המדריך המלא לטיפול בתכשיטים ${arrow}</a></p>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">המשך</p>
  <p class="gd-next-links"><a href="@/he/gold-price/">מחיר הזהב לגרם היום ${arrow}</a><a href="@/he/gold-calculator/">חשבו כמה שווה הזהב בתכשיט ${arrow}</a></p>
  <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">קבעו פגישה פרטית</a><a class="g-btn" href="@@/test62/#collection">גלו את הקולקציה</a></div>
</section></div>
<p class="g-wrap g-small gd-src">מקורות: <a href="https://www.gold.org/about-gold/gold-jewellery/gold-hallmarks" rel="noopener">World Gold Council — Gold hallmarks</a>; <a href="https://www.gov.uk/government/publications/hallmarking-guidance-notes" rel="noopener">UK Government — Hallmarking guidance</a>; <a href="https://hallmarkingconvention.org/en/country-profile/israel" rel="noopener">Hallmarking Convention — Israel</a>; <a href="https://uaelegislation.gov.ae/en/legislations/1056" rel="noopener">UAE Legislation — hallmarking of precious metals</a>. נבדק בדצמבר 2026.</p>
</article>` : `${CSS}
<article class="gd">
<header class="gd-hero g-wrap">
  <p class="g-k">Chapter 04 · The Gold Atelier</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">Karat is purity counted in 24ths. 24K is 99.9% gold; 22K is 91.6%; 18K is 75% and stamped 750; 14K is 58.5% and stamped 585; 9K is 37.5%, stamped 375. The rest is alloy — and the alloy, not the gold, decides whether a piece is yellow, white or rose.</p>
</header>
${atelier("en")}

<section class="g-sec" aria-labelledby="gd-p">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">Purity</p>
      <h2 class="g-h2" id="gd-p">Twenty-four parts</h2>
      <div class="g-prose">
        <p>The word comes from the carob seed, once used as a weight. For gold, though, karat is not a weight but a <strong>fraction</strong>: how many parts in 24 are pure gold. 18K is eighteen parts gold and six parts other metals.</p>
        <p>On the piece itself purity is usually stamped as <strong>fineness</strong>, in parts per thousand: 750 rather than 18K. The number is a guaranteed minimum, so it is set at an agreed standard: 14 in 24 is 58.3% by arithmetic, but the standard is 585.</p>
        <p>Choose a karat to see how much of it is gold.</p>
      </div>
    </div>
    ${purityScale("en")}
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-t">
  <div class="g-wrap">
    <h2 class="g-h2" id="gd-t">The karats at a glance</h2>
    <div class="g-table-wrap" tabindex="0" role="region" aria-labelledby="gd-t"><table class="g-table gd-table">
      <thead><tr><th scope="col">Karat</th><th scope="col">Stamp</th><th scope="col">Gold</th><th scope="col">Colours</th><th scope="col">Wear</th><th scope="col">Where you meet it</th></tr></thead>
      <tbody>
        <tr><td>24K</td><td>999</td><td>99.9%</td><td>Yellow only</td><td>Very soft</td><td>Bars, coins, traditional pieces</td></tr>
        <tr><td>22K</td><td>916</td><td>91.6%</td><td>Deep yellow</td><td>Soft</td><td>India and the Gulf</td></tr>
        <tr><td>21K</td><td>875</td><td>87.5%</td><td>Deep yellow</td><td>Fairly soft</td><td>The Gulf and the Middle East</td></tr>
        <tr class="on"><td>18K</td><td>750</td><td>75%</td><td>Yellow, white, rose</td><td>Good</td><td>Fine jewellery in Europe and the UAE</td></tr>
        <tr><td>14K</td><td>585</td><td>58.5%</td><td>Yellow, white, rose</td><td>Good</td><td>Israel, the US, central Europe</td></tr>
        <tr><td>9K</td><td>375</td><td>37.5%</td><td>Pale yellow, white, rose</td><td>Hard; may tarnish</td><td>The UK; not “gold” in the US</td></tr>
      </tbody>
    </table></div>
    <p class="g-small">Legal standards differ by country: in the UK, for example, 9K is the lowest standard for gold, while in the US the minimum for selling an item as “gold” is 10K.</p>
  </div>
</section>

<section class="g-sec gd-colour" aria-labelledby="gd-c">
  <div class="g-wrap">
    <p class="g-k">Colour</p>
    <h2 class="g-h2" id="gd-c">Colour is the alloy</h2>
    <p class="g-lede">18K gold is always 75% gold. The remaining quarter — silver, copper, palladium — is what sets the shade.</p>
    <div class="gd-alloys">
      <div class="gd-alloy"><h3 class="g-h3">Yellow gold</h3>${bar([[75, "au", "Gold"], [12.5, "ag", "Silver"], [12.5, "cu", "Copper"]])}<p>Silver and copper in near-equal measure keep gold’s own colour and strengthen it. More silver turns it greener and paler; more copper, warmer.</p></div>
      <div class="gd-alloy"><h3 class="g-h3">White gold</h3>${bar([[75, "au", "Gold"], [13, "pd", "Palladium"], [12, "ag", "Silver, others"]])}<p>Palladium (or nickel) whitens gold, but not entirely: the alloy is a greyish or creamy white. So most white gold is plated with <strong>rhodium</strong>, a platinum-group metal, for its bright finish.</p></div>
      <div class="gd-alloy"><h3 class="g-h3">Rose gold</h3>${bar([[75, "au", "Gold"], [20.5, "cu", "Copper"], [4.5, "ag", "Silver"]])}<p>Copper is the blush. The more of it, the redder the shade, and the alloy becomes a little harder. ISO 8654 names the standard shades, such as 3N (yellow) and 5N (red).</p></div>
    </div>
    <p class="g-small">Compositions are approximate: every refiner balances its own alloys, and nickel white golds exist alongside palladium ones. In the EU, nickel release from items in prolonged contact with the skin is restricted by law.</p>
    <aside class="gd-pt"><h3 class="g-h3">And platinum?</h3><p>Platinum is not gold. In jewellery it is usually stamped 950, naturally white, and roughly a third denser than 18K gold, so it feels heavier in the hand. It needs no plating; a scratch moves the metal rather than removing it, and a satin patina forms.</p></aside>
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-h">
  <div class="g-wrap gd-split rev">
    <div>
      <p class="g-k">Hallmarks</p>
      <h2 class="g-h2" id="gd-h">What a hallmark tells you</h2>
      <div class="g-prose">
        <p>A hallmark records the purity of the metal and, in many countries, who is responsible for the piece and which office tested it. The rules — which items must be marked, above what weight, at which standards — <strong>vary by country</strong>, so check with the official body where you buy.</p>
        <p><strong>United Kingdom:</strong> under the Hallmarking Act 1973, gold sold as gold must be hallmarked if it weighs 1 gram or more. A full hallmark has three compulsory marks — the sponsor’s mark, the fineness mark and the mark of one of the four assay offices (London, Birmingham, Sheffield, Edinburgh); the date letter is optional. Gold standards: 375, 585, 750, 916, 990 and 999.</p>
        <p><strong>Israel:</strong> the Standards Institution of Israel, through its Precious Metals Section in Tel Aviv, acts as the assay and hallmarking office. Israel has been a member of the international Hallmarking Convention since 2005 and recognises its common mark. Listed gold standards include 375, 585, 750, 875, 916 and 999; check current rules with the Institution.</p>
        <p><strong>United Arab Emirates:</strong> the federal law on hallmarking precious metals sets the gold standards, including 999, 916, 875 and 750; in Dubai, testing is done by Dubai Municipality’s Dubai Central Laboratory. 21K and 22K are far more common here than in Europe.</p>
        <p><strong>The Common Control Mark (CCM):</strong> among Convention members, one shared mark — a pair of scales with the fineness number — lets a piece pass between countries without being tested again.</p>
      </div>
    </div>
    ${hallmarkArt(false)}
  </div>
</section>

<section class="g-sec gd-wear" aria-labelledby="gd-w">
  <div class="g-wrap gd-split">
    <figure class="gd-photo"><img src="@@/models/ring-900.jpg" srcset="@@/models/ring-900.jpg 900w, @@/models/ring-1400.jpg 1400w" sizes="(max-width: 900px) 92vw, 40vw" width="900" height="1125" loading="lazy" decoding="async" alt="A woman resting her hand against her cheek, wearing a fine SILAVU diamond ring"></figure>
    <div>
      <p class="g-k">Durability</p>
      <h2 class="g-h2" id="gd-w">Purity versus hardness</h2>
      <div class="g-prose">
        <p>Pure gold is very soft: you can almost mark it with a fingernail. Every metal added to it makes it harder, which is why 22K and 24K suit pieces that are not worn hard every day, and are less suited to settings that must hold a stone for decades.</p>
        <p>But <strong>less gold is not always stronger</strong>. Hardness depends on the alloy, the casting and the working (rolling, drawing, heat treatment). Many 18K alloys are at least as hard as 9K, more resilient, and far more resistant to tarnish. Nickel white golds are especially hard; rose gold is a little harder than yellow because of its copper.</p>
        <p>For a ring worn every day, 14K and 18K are the usual choice. How long a piece lasts depends as much on the thickness of its shank, the quality of its claws and how it is worn.</p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec" aria-labelledby="gd-m">
  <div class="g-wrap">
    <p class="g-k">Care</p>
    <h2 class="g-h2" id="gd-m">Keeping the lustre</h2>
    <ol class="gd-care">
      <li><h3 class="g-h3">Rhodium for white gold</h3><p>The plate is very thin, and wears first on the inside and underside of a ring. When a warm tone shows through, a jeweller cleans, polishes and re-plates it. On a ring worn daily that is typically every year or few years — it depends on wear and on the plate’s thickness.</p></li>
      <li><h3 class="g-h3">Polish for yellow and rose</h3><p>The colour is the metal itself, so there is no plate to renew. Lukewarm water, a little mild soap and a soft brush; a gold polishing cloth brings back the shine.</p></li>
      <li><h3 class="g-h3">Chlorine and pools</h3><p>Chlorine attacks the alloying metals, especially in lower carats, and can cause cracking where metal is under stress, such as claws. Take rings off before pools, hot tubs and cleaning with bleach.</p></li>
      <li><h3 class="g-h3">Platinum’s patina</h3><p>With time platinum takes on a soft satin look. Some love it; a jeweller can polish it back to a full shine.</p></li>
      <li><h3 class="g-h3">Storing</h3><p>Each piece on its own, in a soft pouch or its own compartment: diamond scratches gold, and gold scratches gold.</p></li>
    </ol>
    <p class="gd-more"><a href="@/jewellery-care/">The complete jewellery care guide ${arrow}</a></p>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">Continue</p>
  <p class="gd-next-links"><a href="@/gold-price/">Today’s gold price per gram ${arrow}</a><a href="@/gold-calculator/">Calculate what your piece is worth ${arrow}</a></p>
  <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">Book a Private Viewing</a><a class="g-btn" href="@@/test62/#collection">Discover the Collection</a></div>
</section></div>
<p class="g-wrap g-small gd-src">Sources: <a href="https://www.gold.org/about-gold/gold-jewellery/gold-hallmarks" rel="noopener">World Gold Council — Gold hallmarks</a>; <a href="https://www.gov.uk/government/publications/hallmarking-guidance-notes" rel="noopener">UK Government — Hallmarking guidance</a>; <a href="https://hallmarkingconvention.org/en/country-profile/israel" rel="noopener">Hallmarking Convention — Israel</a>; <a href="https://uaelegislation.gov.ae/en/legislations/1056" rel="noopener">UAE Legislation — hallmarking of precious metals</a>. Reviewed December 2026.</p>
</article>`;

  return {
    path: P + "gold/", lang: L, alt: (he ? "" : "he/") + "gold/", chapter: "gold", mod: "gold",
    title, description, og: "models/ring-1400.jpg",
    crumbs: [[he ? "זהב" : "Gold", P + "gold/"]],
    schema: [article(L, P + "gold/", h1, description), F.schema],
    body,
  };
}

/* ───────────────────────── gold-price/ — the live board ───────────────────────── */
const CUR = ["AED", "ILS", "USD", "EUR"];
const CURN = { en: { AED: "UAE dirham", ILS: "Israeli shekel", USD: "US dollar", EUR: "Euro" }, he: { AED: "דירהם", ILS: "שקל", USD: "דולר", EUR: "אירו" } };
const KROWS = [[24, 999], [22, 916], [21, 875], [18, 750], [14, 585], [9, 375]];

function board(L) {
  const he = L === "he";
  return `<section class="gd-board" data-gd-board data-state="loading" aria-labelledby="gd-b-h">
  <h2 class="gd-sr" id="gd-b-h">${he ? "מחירי הזהב העדכניים" : "Live gold prices"}</h2>
  <div class="gd-b-top">
    <div class="gd-b-fig">
      <p class="g-k">${he ? "זהב טהור · לגרם" : "Fine gold · per gram"}</p>
      <p class="gd-fig g-num" data-f="g" aria-live="polite">—</p>
      <p class="gd-fig2">${he ? "לאונקיית טרוי" : "Per troy ounce"} <span class="g-num" data-f="oz">—</span></p>
    </div>
    <div class="gd-b-ctl">
      <div class="gd-curs" role="group" aria-label="${he ? "מטבע" : "Currency"}">${CUR.map((c) => `<button type="button" data-cur="${c}" aria-pressed="false" title="${CURN[L][c]}">${c}</button>`).join("")}</div>
      <button type="button" class="gd-refresh" data-refresh>${he ? "רענון" : "Refresh"}</button>
    </div>
  </div>
  <p class="gd-status" data-status role="status">${he ? "טוענים את המחיר העדכני…" : "Fetching the live price…"}</p>
  <div class="gd-b-grid">
    <div>
      <h3 class="g-h3">${he ? "גרם ואונקיה, בארבעה מטבעות" : "Gram and ounce, in four currencies"}</h3>
      <div class="g-table-wrap"><table class="g-table gd-ctab">
        <thead><tr><th scope="col">${he ? "מטבע" : "Currency"}</th><th scope="col">${he ? "לגרם, זהב טהור" : "Per gram, fine gold"}</th><th scope="col">${he ? "לאונקיית טרוי" : "Per troy oz"}</th></tr></thead>
        <tbody>${CUR.map((c) => `<tr data-c="${c}"><th scope="row">${CURN[L][c]} <small>${c}</small></th><td data-g>—</td><td data-oz>—</td></tr>`).join("")}</tbody>
      </table></div>
    </div>
    <div>
      <h3 class="g-h3">${he ? "לגרם, לפי קראט" : "Per gram, by karat"}</h3>
      <div class="g-table-wrap"><table class="g-table gd-ktab">
        <thead><tr><th scope="col">${he ? "קראט" : "Karat"}</th>${CUR.map((c) => `<th scope="col" data-c="${c}">${c}</th>`).join("")}</tr></thead>
        <tbody>${KROWS.map(([k, f]) => `<tr data-kt="${k}" data-f="${f}"><th scope="row">${he ? `${k} קראט` : `${k}K`} <small>${f}</small></th>${CUR.map((c) => `<td data-c="${c}">—</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      <p class="g-small">${he ? "קראט 24 מחושב לפי 999 אלפיות, כמו בחותמת; בטבלה העליונה — זהב טהור (1000)." : "24K is computed at 999 fineness, as stamped; the first table shows pure gold (1000)."}</p>
    </div>
  </div>
  <p class="gd-srcline g-small" data-src>${he ? "מקורות" : "Sources"}: ${he ? "מחיר ספוט — " : "spot gold — "}<a href="https://gold-api.com" rel="noopener">gold-api.com</a> (<bdi>USD</bdi>/${he ? "אונקיית טרוי" : "troy oz"}); ${he ? "שערי חליפין — " : "exchange rates — "}<a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noopener">${he ? "הבנק המרכזי האירופי" : "European Central Bank"}</a> ${he ? "דרך" : "via"} <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a> (<span data-src-fx>—</span>); ${he ? "דירהם — לפי שער ההצמדה של הבנק המרכזי של איחוד האמירויות, ‏3.6725 לדולר." : "dirham — at the Central Bank of the UAE’s peg of 3.6725 per US dollar."}</p>
</section>`;
}

function pricePage(L) {
  const he = L === "he", P = he ? "he/" : "";
  const F = he ? faq([
    ["מהי אונקיית טרוי?", "יחידת המשקל המקובלת למתכות יקרות: ‏31.1034768 גרם בדיוק — כבדה בכעשרה אחוזים מאונקיה רגילה (28.35 גרם). מחירי הזהב בשווקים העולמיים מצוטטים לאונקיית טרוי."],
    ["למה המחיר בחנות גבוה בהרבה?", "המחיר כאן הוא שווי המתכת בלבד. מחיר תכשיט כולל גם את אובדן המתכת בייצור, שעות העבודה של הצורף, העיצוב, האבנים, הבדיקה והסימון, מע״מ (18% בישראל, 5% באמירויות) ואת מרווח המוכר."],
    ["למה המחיר שונה מאתר אחר?", "מקורות שונים מצטטים ברגעים שונים, משתמשים במחיר קנייה, מכירה או אמצע, ובשערי חליפין שונים. הבדלים של אחוז אחד או שניים הם דבר רגיל."],
    ["למה הדירהם מחושב לפי שער קבוע?", "הדירהם צמוד לדולר בשער רשמי של 3.6725 מאז 1997, והבנק המרכזי האירופי אינו מפרסם לו שער ייחוס. לכן המחיר בדירהם הוא המחיר בדולר כפול שער ההצמדה."],
    ["באיזו תדירות המחיר מתעדכן?", "מחיר הספוט במקור מתעדכן בערך כל 30 שניות, והעמוד בודק אותו שוב כל דקה כשהוא פתוח. שערי הבנק המרכזי האירופי מתפרסמים פעם ביום עסקים, סביב 16:00 שעון מרכז אירופה."],
    ["האם זו המלצת השקעה?", "לא. העמוד מציג מידע כללי על שווי המתכת. לפני קנייה, מכירה או השקעה כדאי לקבל הצעת מחיר מחייבת ולהתייעץ עם איש מקצוע."],
  ], "שאלות נפוצות") : faq([
    ["What is a troy ounce?", "The standard unit for precious metals: exactly 31.1034768 grams — about 10% heavier than an ordinary ounce (28.35 g). World gold prices are quoted per troy ounce."],
    ["Why is the shop price so much higher?", "The figure here is the value of the metal alone. A piece of jewellery also carries the metal lost in making, the jeweller’s hours, the design, the stones, assaying and hallmarking, VAT (5% in the UAE, 18% in Israel) and the seller’s margin."],
    ["Why does this differ from another site?", "Sources quote at different moments, use bid, ask or mid prices, and different exchange rates. Differences of a percent or two are normal."],
    ["Why is the dirham calculated at a fixed rate?", "The dirham has been pegged to the US dollar at 3.6725 since 1997, and the European Central Bank publishes no reference rate for it. So the dirham price is the dollar price multiplied by the peg."],
    ["How often is the price updated?", "The source updates spot gold roughly every 30 seconds, and this page checks again every minute while it is open. ECB rates are published once each working day, at around 16:00 Central European Time."],
    ["Is this investment advice?", "No. This page shows general information about the value of the metal. Before buying, selling or investing, get a firm quote and take professional advice."],
  ], "Questions");
  const title = he ? "מחיר זהב לגרם היום: 24–14 קראט בשקלים | SILAVU" : "Gold Price per Gram Today: 24K–14K in AED & ILS | SILAVU";
  const description = he
    ? "מחיר הזהב לגרם ולאונקיה היום ל־24, 22, 21, 18 ו־14 קראט בשקלים, בדירהם, בדולר ובאירו, מתעדכן לאורך היום עם מקור ושעה. שווי מתכת בלבד, לא מחיר תכשיט."
    : "Today’s gold price per gram and per ounce for 24K, 22K, 21K, 18K and 14K in AED, ILS, USD and EUR, with source and update time. Metal value only.";
  const h1 = he ? "מחיר הזהב לגרם, היום" : "Gold price per gram, today";
  const body = he ? `${CSS}
<article class="gd gd-price">
<header class="gd-hero g-wrap">
  <p class="g-k">פרק 04 · מחיר עדכני</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">מחיר הספוט העדכני של זהב לגרם ולאונקיית טרוי, בשקלים, בדירהם, בדולר ובאירו — ומחיר לגרם לכל קראט. זה שווי המתכת בלבד, לא מחירו של תכשיט.</p>
</header>
<div class="g-wrap">${board("he")}</div>

<section class="g-sec" aria-labelledby="gd-v">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">מתכת מול תכשיט</p>
      <h2 class="g-h2" id="gd-v">שווי המתכת אינו מחיר התכשיט</h2>
      <div class="g-prose"><p>טבעת זהב 18 קראט ששוקלת ארבעה גרם מכילה שלושה גרם זהב טהור. זה שווי המתכת שבה, והוא רק נקודת המוצא. מה שמעבר לו אינו ״תוספת״ אלא העבודה והחומרים שהפכו מתכת לתכשיט.</p></div>
    </div>
    <ul class="gd-stack">
      <li><b>מתכת</b><span>הזהב הטהור לפי משקל וקראט, ועוד המתכות המסגסגות.</span></li>
      <li><b>אובדן בייצור</b><span>יציקה, ליטוש וגימור מאבדים מתכת, ולזהב הזה יש מחיר.</span></li>
      <li><b>עבודת יד</b><span>שעות של יציקה, הלחמה, שיבוץ וליטוש בידי צורף.</span></li>
      <li><b>עיצוב</b><span>המחשבה, המודלים והתבניות שמאחורי היצירה.</span></li>
      <li><b>אבנים</b><span>יהלומים ואבני חן מתומחרים בנפרד, ולעיתים הם רוב המחיר.</span></li>
      <li><b>בדיקה ומס</b><span>סימון במכון, תעודות, ומע״מ — 18% בישראל, 5% באמירויות.</span></li>
      <li><b>מרווח</b><span>החנות, הצוות והשירות לאחר המכירה.</span></li>
    </ul>
  </div>
  <div class="g-wrap"><p class="g-prose gd-buy">גם בכיוון ההפוך: סוחר שקונה זהב משומש משלם בדרך כלל פחות משווי המתכת, כי עליו לבדוק, להתיך ולזקק אותו ולהרוויח מכך. <a href="@/he/gold-calculator/">חשבו כמה זהב יש בתכשיט שלכם ${arrow}</a></p></div>
</section>

<section class="g-sec" aria-labelledby="gd-how">
  <div class="g-wrap gd-cols">
    <h2 class="g-h2" id="gd-how">איך מחושבים המספרים</h2>
    <div class="g-prose">
      <p><strong>מחיר הספוט</strong> מגיע מ־<bdi>gold-api.com</bdi>, שירות חינמי ללא מפתח, בדולרים לאונקיית טרוי, עם שעת העדכון שלו. הוא נשלף ישירות מהדפדפן שלכם מ־<bdi>api.gold-api.com/price/XAU</bdi>, ונשמר לדקה בלבד.</p>
      <p><strong>שערי החליפין</strong> לשקל ולאירו הם שערי הייחוס היומיים של הבנק המרכזי האירופי, דרך <bdi>Frankfurter</bdi>. <strong>הדירהם</strong> מחושב לפי שער ההצמדה הרשמי לדולר, 3.6725.</p>
      <p class="gd-formula">מחיר לגרם = מחיר בדולר לאונקיית טרוי ÷ 31.1034768 × (טוהר ÷ 1000) × שער החליפין</p>
      <p>אם אחד המקורות אינו זמין, העמוד אומר זאת ואינו מציג מספר במקומו — לא מחיר ישן ולא הערכה.</p>
      <p><strong>למה אין גרף היסטורי?</strong> לא מצאנו מקור חינמי, אמין ופתוח לשימוש מהדפדפן בלי מפתח: נקודת ההיסטוריה של <bdi>gold-api.com</bdi> דורשת מפתח (וכל מפתח בדפדפן חשוף לכולם), מחירי הייחוס של <bdi>LBMA</bdi> מוגנים ברישיון, והחלופות החינמיות שבדקנו לא היו מעודכנות. גרף בלי מקור כזה היה מטעה, ולכן אין גרף.</p>
      <p>בקצרה על קראט: 24 קראט הם זהב טהור, 18 קראט — 75%, ‏14 קראט — ‎58.5%‎. <a href="@/he/gold/">ההסבר המלא על קראטים וחותמות</a>.</p>
    </div>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">המשך</p>
  <p class="gd-next-links"><a href="@/he/gold-calculator/">מחשבון שווי הזהב ${arrow}</a><a href="@/he/gold/">מה זה 18 קראט? ${arrow}</a></p>
  <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">שיחה עם מומחה תכשיטים</a></div>
</section></div>
<p class="g-wrap g-small gd-src">המידע כללי ואינו ייעוץ פיננסי. מקורות: <a href="https://gold-api.com/terms" rel="noopener">gold-api.com — תנאי שימוש</a>; <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noopener">ECB — שערי ייחוס</a>; <a href="https://www.centralbank.ae/" rel="noopener">הבנק המרכזי של איחוד האמירויות</a>.</p>
</article>` : `${CSS}
<article class="gd gd-price">
<header class="gd-hero g-wrap">
  <p class="g-k">Chapter 04 · Live</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">The live spot price of gold per gram and per troy ounce, in dirhams, shekels, US dollars and euros — with a per-gram price for each karat. This is the value of the metal alone, not the price of a piece of jewellery.</p>
</header>
<div class="g-wrap">${board("en")}</div>

<section class="g-sec" aria-labelledby="gd-v">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">Metal and jewellery</p>
      <h2 class="g-h2" id="gd-v">Metal value is not the price of a jewel</h2>
      <div class="g-prose"><p>An 18K gold ring weighing four grams holds three grams of fine gold. That is its metal value, and it is only the starting point. What lies beyond it is not a “mark-up” but the work and materials that turned metal into jewellery.</p></div>
    </div>
    <ul class="gd-stack">
      <li><b>Metal</b><span>The fine gold by weight and karat, plus the alloying metals.</span></li>
      <li><b>Loss in making</b><span>Casting, polishing and finishing lose metal, and that gold has a cost.</span></li>
      <li><b>Craftsmanship</b><span>Hours of casting, soldering, setting and polishing by a jeweller.</span></li>
      <li><b>Design</b><span>The thought, the models and the moulds behind the piece.</span></li>
      <li><b>Stones</b><span>Diamonds and gemstones are priced separately, and are often most of the price.</span></li>
      <li><b>Assay and tax</b><span>Hallmarking, certificates, and VAT — 5% in the UAE, 18% in Israel.</span></li>
      <li><b>Margin</b><span>The jeweller’s premises, people and after-sales service.</span></li>
    </ul>
  </div>
  <div class="g-wrap"><p class="g-prose gd-buy">The other way round, too: a dealer buying used gold usually pays less than its metal value, because it must be tested, melted and refined, and the dealer must earn a living. <a href="@/gold-calculator/">Calculate the gold in your piece ${arrow}</a></p></div>
</section>

<section class="g-sec" aria-labelledby="gd-how">
  <div class="g-wrap gd-cols">
    <h2 class="g-h2" id="gd-how">How these figures are made</h2>
    <div class="g-prose">
      <p><strong>Spot gold</strong> comes from gold-api.com, a free, keyless service, in US dollars per troy ounce, with its own update time. It is fetched directly by your browser from api.gold-api.com/price/XAU and kept for one minute only.</p>
      <p><strong>Exchange rates</strong> for the shekel and the euro are the European Central Bank’s daily reference rates, via Frankfurter. <strong>The dirham</strong> is calculated at its official peg to the dollar, 3.6725.</p>
      <p class="gd-formula"><bdi dir="ltr">price per gram = USD per troy oz ÷ 31.1034768 × fineness ÷ 1000 × exchange rate</bdi></p>
      <p>If a source is unavailable, the page says so and shows no number in its place — neither an old price nor an estimate.</p>
      <p><strong>Why is there no history chart?</strong> We found no free, reliable source that may be called from a browser without a key: gold-api.com’s history endpoint needs a key (and any key in a browser is public), the LBMA benchmark prices are licensed, and the free alternatives we tested were out of date. A chart without such a source would mislead, so there is none.</p>
      <p>Karat in a line: 24K is fine gold, 18K is 75%, 14K is 58.5%. <a href="@/gold/">Karats and hallmarks, explained</a>.</p>
    </div>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">Continue</p>
  <p class="gd-next-links"><a href="@/gold-calculator/">The gold value calculator ${arrow}</a><a href="@/gold/">What does 18K mean? ${arrow}</a></p>
  <div class="g-acts"><a class="g-btn solid" href="@@/test62/#concierge">Speak to a Jewellery Specialist</a></div>
</section></div>
<p class="g-wrap g-small gd-src">General information, not financial advice. Sources: <a href="https://gold-api.com/terms" rel="noopener">gold-api.com — terms</a>; <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noopener">ECB — euro reference rates</a>; <a href="https://www.centralbank.ae/" rel="noopener">Central Bank of the UAE</a>.</p>
</article>`;
  return {
    path: P + "gold-price/", lang: L, alt: (he ? "" : "he/") + "gold-price/", chapter: "gold", mod: "gold",
    title, description, og: "noir42/05-atelier-1120.webp",
    crumbs: [[he ? "זהב" : "Gold", P + "gold/"], [he ? "מחיר הזהב" : "Gold price", P + "gold-price/"]],
    schema: [{ "@context": "https://schema.org", "@type": "WebPage", inLanguage: L, name: h1, description, url: URL0 + P + "gold-price/", publisher: ORG }, F.schema],
    body,
  };
}

/* ───────────────────────── gold-calculator/ ───────────────────────── */
function calcTool(L) {
  const he = L === "he";
  const kts = [[24, 999], [22, 916], [21, 875], [18, 750], [14, 585], [9, 375]];
  return `<section class="gd-calc" data-gd-calc data-state="loading" aria-labelledby="gd-calc-h">
  <h2 class="gd-sr" id="gd-calc-h">${he ? "המחשבון" : "The calculator"}</h2>
  <div class="gd-c-in">
    <fieldset class="gd-f"><legend>${he ? "קראט" : "Karat"}</legend>
      <div class="gd-kts gd-kts-c">${kts.map(([k, f]) => `<button type="button" data-kt="${k}" data-f="${f}" aria-pressed="${k === 18}">${he ? k : `${k}K`}<em>${f}</em></button>`).join("")}<button type="button" data-kt="c" aria-pressed="false">${he ? "אחר" : "Other"}<em>‰</em></button></div>
      <label class="gd-fine"><span>${he ? "טוהר באלפיות" : "Fineness, parts per thousand"}</span><input type="number" inputmode="decimal" min="1" max="1000" step="0.1" value="750" data-fine></label>
    </fieldset>
    <label class="gd-w"><span>${he ? "משקל התכשיט" : "Weight of the piece"}</span><span class="gd-unit"><input type="number" inputmode="decimal" min="0" step="0.01" value="10" data-w aria-describedby="gd-w-h"><i>${he ? "גרם" : "g"}</i></span></label>
    <p class="g-small" id="gd-w-h">${he ? "שקלו במשקל דיגיטלי מדויק; משקל מטבח מעגל לרוב לגרם שלם." : "Weigh on an accurate digital scale; kitchen scales usually round to the whole gram."}</p>
    <label class="gd-w gd-st"><span>${he ? "אבנים בתכשיט (לא חובה)" : "Stones in the piece (optional)"}</span><span class="gd-unit"><input type="number" inputmode="decimal" min="0" step="0.01" value="" placeholder="0" data-ct aria-describedby="gd-ct-h"><i>${he ? "קראט" : "ct"}</i></span></label>
    <p class="g-small" id="gd-ct-h">${he ? "משקל האבנים בקראט, כפי שמופיע בתעודה. קראט אחד הוא 0.2 גרם, והוא יורד מהמשקל." : "Total stone weight in carats, as on the certificate. One carat is 0.2 g, taken off the weight."}</p>
  </div>
  <div class="gd-c-out" aria-live="polite">
    <p class="gd-net g-small" data-net></p>
    <p class="gd-pure" data-pure></p>
    <ul class="gd-vals">${["AED", "ILS", "USD", "EUR"].map((c) => `<li><span>${CURN[L][c]} <small>${c}</small></span><b class="g-num" data-v="${c}">—</b></li>`).join("")}</ul>
    <p class="gd-formula g-small" data-formula></p>
    <p class="gd-status g-small" data-status role="status">${he ? "טוענים את המחיר העדכני…" : "Fetching the live price…"}</p>
  </div>
</section>`;
}

function calcPage(L) {
  const he = L === "he", P = he ? "he/" : "";
  const F = he ? faq([
    ["כמה שווה טבעת זהב 14 קראט?", "הכפילו את משקלה בגרמים ב־0.585 ובמחיר גרם זהב טהור. טבעת של 4 גרם מכילה ‎2.34‎ גרם זהב טהור; המחשבון למעלה עושה את החישוב לפי המחיר העדכני."],
    ["כמה ישלם לי סוחר?", "בדרך כלל פחות משווי המתכת שמוצג כאן: הסוחר צריך לבדוק, להתיך ולזקק, ולהרוויח. ההצעות משתנות מאוד בין קונים — כדאי לקבל כמה הצעות ולבקש לשקול לפניכם."],
    ["האם המשקל כולל את האבנים?", "כן, אם שקלתם את התכשיט כולו. אם ידוע לכם משקל האבנים בקראט, הזינו אותו והמחשבון יוריד אותו (קראט = 0.2 גרם). חלקים שאינם זהב — קפיצים בסוגרים, פלדה, דבק — מורידים גם הם מהתכולה."],
    ["החותמת אומרת 18 קראט — זה בטוח?", "חותמת של מכון בדיקה רשמי היא עדות טובה. חותמת יצרן לבדה אינה ערובה, וקיימים זיופים. סוחר רציני יבדוק בעצמו, למשל באנליזת רנטגן (XRF)."],
    ["ומה עם זהב מצופה או ״ממולא״?", "פריטים מצופים, כסף מוזהב או ״gold filled״ מכילים מעט מאוד זהב, והמחשבון אינו מתאים להם: שוויים כמתכת נמוך בהרבה."],
  ], "שאלות נפוצות") : faq([
    ["How much is a 14K gold ring worth?", "Multiply its weight in grams by 0.585 and by the price of a gram of fine gold. A 4 g ring holds 2.34 g of fine gold; the calculator above does the sum at the live price."],
    ["How much will a dealer pay me?", "Usually less than the metal value shown here: the dealer must test, melt and refine, and earn a margin. Offers vary widely between buyers — get several, and ask for the piece to be weighed in front of you."],
    ["Does the weight include the stones?", "Yes, if you weighed the whole piece. If you know the stones’ weight in carats, enter it and the calculator takes it off (1 carat = 0.2 g). Parts that are not gold — clasp springs, steel, glue — also reduce the gold content."],
    ["The stamp says 18K — is that certain?", "A hallmark from an official assay office is good evidence. A maker’s stamp alone is not a guarantee, and fakes exist. A serious buyer will test it, for example with X-ray fluorescence (XRF)."],
    ["What about plated or gold-filled pieces?", "Plated items, gilded silver and “gold-filled” pieces hold very little gold, and this calculator does not suit them: their metal value is far lower."],
  ], "Questions");
  const title = he ? "מחשבון זהב: כמה שווה תכשיט הזהב שלכם? | SILAVU" : "Gold Value Calculator: What Is Your Gold Worth? | SILAVU";
  const description = he
    ? "הזינו משקל וקראט וקבלו את שווי הזהב בתכשיט בשקלים, בדירהם, בדולר ובאירו לפי מחיר הספוט העדכני — וגם למה סוחרים משלמים בדרך כלל פחות משווי המתכת."
    : "Enter weight and karat to see the metal value of your gold in AED, ILS, USD or EUR at today’s spot price — and why dealers pay less than melt value.";
  const h1 = he ? "מחשבון שווי זהב" : "Gold value calculator";
  const ex = 10 * 0.75 * 3000 / 31.1034768;  // the worked example, done here so the page and the arithmetic agree
  const exS = ex.toFixed(2);
  const body = he ? `${CSS}
<article class="gd gd-calcp">
<header class="gd-hero g-wrap">
  <p class="g-k">פרק 04 · מחשבון</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">הזינו את משקל התכשיט ואת הקראט, וראו כמה שווה הזהב שבו כמתכת, לפי מחיר הספוט העדכני — בשקלים, בדירהם, בדולר ובאירו.</p>
</header>
<div class="g-wrap">${calcTool("he")}</div>
<section class="g-sec" aria-labelledby="gd-f">
  <div class="g-wrap gd-cols">
    <h2 class="g-h2" id="gd-f">הנוסחה</h2>
    <div class="g-prose">
      <p class="gd-formula">שווי = משקל בגרמים × (טוהר ÷ 1000) × (מחיר בדולר לאונקיית טרוי ÷ 31.1034768) × שער החליפין</p>
      <p>הטוהר באלפיות הוא מה שמוטבע בחותמת: 750 ל־18 קראט, 585 ל־14 קראט. מחלקים את מחיר האונקיה ב־31.1034768, מספר הגרמים באונקיית טרוי, כדי לקבל מחיר לגרם.</p>
      <p><strong>דוגמה, לחישוב בלבד:</strong> אילו מחיר הספוט היה 3,000 דולר לאונקיה, ‏10 גרם זהב 18 קראט היו שווים <bdi dir="ltr">10 × 0.75 × 3,000 ÷ 31.1034768 = $${exS}</bdi>. המחשבון למעלה משתמש במחיר האמיתי של הרגע.</p>
    </div>
  </div>
</section>
<section class="g-sec" aria-labelledby="gd-d">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">לפני שמוכרים</p>
      <h2 class="g-h2" id="gd-d">למה סוחרים משלמים פחות</h2>
      <div class="g-prose">
        <p>המספר במחשבון הוא שווי ההתכה: מה שהזהב הטהור שבתכשיט שווה בשוק העולמי. מי שקונה ממכם צריך לבדוק את הטוהר, להתיך, לשלוח לזיקוק ולשאת בעלויות ובסיכון — ולכן ההצעה תהיה בדרך כלל מתחת לשווי הזה. כמה מתחת? זה משתנה מקונה לקונה, ולכן אנחנו לא נוקבים באחוז.</p>
        <p>שקלו לפני שאתם יוצאים, בקשו שישקלו לפניכם, השוו כמה הצעות, ושאלו כיצד נבדק הטוהר.</p>
      </div>
    </div>
    <div class="g-prose gd-aside">
      <h3 class="g-h3">ולפעמים לא כדאי למכור</h3>
      <p>לתכשיט יש ערך מעבר למתכת — עבודה, עיצוב, זיכרון. לפעמים אפשר להתאים את המידה, לחדש ציפוי או לעצב מחדש במקום להתיך. <a href="@/he/gold/">על קראטים, צבעים וטיפול</a>.</p>
      <p><a href="@@/test62/#concierge">שיחה עם מומחה תכשיטים ${arrow}</a></p>
    </div>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">המשך</p>
  <p class="gd-next-links"><a href="@/he/gold-price/">מחיר הזהב לגרם היום ${arrow}</a><a href="@/he/gold/">קראט בזהב, בהסבר אחד ${arrow}</a></p>
</section></div>
<p class="g-wrap g-small gd-src">המידע כללי ואינו ייעוץ פיננסי. מחיר: <a href="https://gold-api.com" rel="noopener">gold-api.com</a>; שערים: <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noopener">ECB</a> דרך <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a>; דירהם לפי ההצמדה, 3.6725.</p>
</article>` : `${CSS}
<article class="gd gd-calcp">
<header class="gd-hero g-wrap">
  <p class="g-k">Chapter 04 · Calculator</p>
  <h1 class="g-h1">${h1}</h1>
  <p class="g-lede">Enter the weight of a piece and its karat to see what the gold in it is worth as metal at the live spot price — in dirhams, shekels, US dollars and euros.</p>
</header>
<div class="g-wrap">${calcTool("en")}</div>
<section class="g-sec" aria-labelledby="gd-f">
  <div class="g-wrap gd-cols">
    <h2 class="g-h2" id="gd-f">The formula</h2>
    <div class="g-prose">
      <p class="gd-formula"><bdi dir="ltr">value = grams × fineness ÷ 1000 × (USD per troy oz ÷ 31.1034768) × exchange rate</bdi></p>
      <p>Fineness is the number in the hallmark: 750 for 18K, 585 for 14K. The ounce price is divided by 31.1034768, the grams in a troy ounce, to give a price per gram.</p>
      <p><strong>An example, for the arithmetic only:</strong> if spot gold were $3,000 an ounce, 10 g of 18K gold would be worth <bdi dir="ltr">10 × 0.75 × 3,000 ÷ 31.1034768 = $${exS}</bdi>. The calculator above uses the real price of the moment.</p>
    </div>
  </div>
</section>
<section class="g-sec" aria-labelledby="gd-d">
  <div class="g-wrap gd-split">
    <div>
      <p class="g-k">Before you sell</p>
      <h2 class="g-h2" id="gd-d">Why dealers pay less</h2>
      <div class="g-prose">
        <p>The calculator shows melt value: what the fine gold in a piece is worth on the world market. Whoever buys it from you must test its purity, melt it, send it for refining and carry the costs and the risk — so an offer will usually be below that value. How far below varies from buyer to buyer, which is why we do not quote a percentage.</p>
        <p>Weigh it before you go, ask for it to be weighed in front of you, compare several offers, and ask how the purity is tested.</p>
      </div>
    </div>
    <div class="g-prose gd-aside">
      <h3 class="g-h3">And sometimes, don’t sell</h3>
      <p>A piece holds value beyond its metal — craft, design, memory. Sometimes it can be resized, re-plated or remodelled rather than melted. <a href="@/gold/">On karats, colours and care</a>.</p>
      <p><a href="@@/test62/#concierge">Speak to a Jewellery Specialist ${arrow}</a></p>
    </div>
  </div>
</section>
${F.html}
<div class="g-wrap"><section class="g-next">
  <p class="g-k">Continue</p>
  <p class="gd-next-links"><a href="@/gold-price/">Today’s gold price per gram ${arrow}</a><a href="@/gold/">Gold karats, explained ${arrow}</a></p>
</section></div>
<p class="g-wrap g-small gd-src">General information, not financial advice. Price: <a href="https://gold-api.com" rel="noopener">gold-api.com</a>; rates: <a href="https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html" rel="noopener">ECB</a> via <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a>; dirham at the 3.6725 peg.</p>
</article>`;
  return {
    path: P + "gold-calculator/", lang: L, alt: (he ? "" : "he/") + "gold-calculator/", chapter: "gold", mod: "gold",
    title, description, og: "studio/ring-front-1100.webp",
    crumbs: [[he ? "זהב" : "Gold", P + "gold/"], [he ? "מחשבון זהב" : "Gold calculator", P + "gold-calculator/"]],
    schema: [{ "@context": "https://schema.org", "@type": "WebApplication", inLanguage: L, name: h1, description, url: URL0 + P + "gold-calculator/", applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true, publisher: ORG }, F.schema],
    body,
  };
}

export default [goldPage("en"), goldPage("he"), pricePage("en"), pricePage("he"), calcPage("en"), calcPage("he")];
