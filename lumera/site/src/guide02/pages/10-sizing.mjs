/* Chapter 01 — The Size Studio: ring size (the on-screen instrument), bracelet size, and a printable true-scale sizer.
   EN + HE. Interactive code: public/guide01/js/sizing.js (mod "sizing"); styles: public/guide01/assets/sizing.css.

   The maths used everywhere (verified against Wikipedia "Ring size", which cites ISO 8653:2016 and BS 6820):
     circumference c = π · d                       (d = inner diameter, mm)
     ISO 8653 / EU size = c in mm (quoted to the nearest whole mm)
     Israel (as quoted by many Israeli jewellers) = EU − 40   (the same numbering as Italy, Spain, Switzerland)
     US / Canada: d = 11.63 + 0.8128 · s           (each whole size = 0.032 in of diameter)
     UK / Ireland / Australia (BS 6820): one letter = 1.25 mm of circumference, C = 40.0 mm, so A = 37.5 mm
*/
const PI = Math.PI;
const usD = (s) => 11.63 + 0.8128 * s;
const ukOf = (c) => {
  const i = Math.round(((c - 37.5) / 1.25) * 2) / 2;
  if (i < 0) return "–";
  const w = Math.floor(i), h = i - w > 0 ? "½" : "";
  return w <= 25 ? String.fromCharCode(65 + w) + h : "Z+" + (w - 25) + h;
};
const frac = (s) => { const w = Math.floor(s), r = s - w; return (w || (r ? "" : "0")) + (r === 0.25 ? "¼" : r === 0.5 ? "½" : r === 0.75 ? "¾" : ""); };
const f1 = (n) => n.toFixed(1), f2 = (n) => n.toFixed(2);

/* ---------- shared fragments ---------- */
const T = {
  en: {
    mm: "mm", cm: "cm",
    cal: {
      h: "Calibrate your screen",
      p: "Screens differ, so the instrument first learns how many pixels make a millimetre on yours. It takes ten seconds and is remembered on this device.",
      card: "With a card", ruler: "With a ruler",
      cardHow: "Hold any bank, loyalty or ID card flat against the screen, its corner in the marked corner. Resize the outline until it matches the card’s edges exactly. Turn the card face-down if you prefer: nothing is read, photographed or sent. Only the outline’s size is used.",
      rulerHow: "Hold a ruler against the screen with its 0 on the gold start line. Adjust until the on-screen 50 mm mark sits exactly on the ruler’s 50 mm mark.",
      smaller: "Smaller", larger: "Larger", scale: "Scale",
      save: "Save calibration", cancel: "Cancel",
      note: "Calibration is stored only in this browser. Changing the browser zoom or moving to another screen changes the scale, so recalibrate if you do.",
    },
    fine: { dec: "Decrease by 0.1", inc: "Increase by 0.1" },
  },
  he: {
    mm: "מ״מ", cm: "ס״מ",
    cal: {
      h: "כיול המסך",
      p: "לכל מסך צפיפות אחרת, ולכן המכשיר לומד קודם כמה פיקסלים יש במילימטר אחד אצלכם. זה לוקח עשר שניות, והכיול נשמר במכשיר הזה.",
      card: "עם כרטיס", ruler: "עם סרגל",
      cardHow: "הצמידו למסך כרטיס כלשהו — כרטיס אשראי, מועדון או תעודה — כשהפינה שלו בפינה המסומנת. שנו את גודל המסגרת עד שהיא חופפת בדיוק לשולי הכרטיס. אפשר להפוך את הכרטיס: שום פרט לא נקרא, לא מצולם ולא נשלח. רק גודל המסגרת משמש לחישוב.",
      rulerHow: "הצמידו סרגל למסך כשה־0 שלו על קו ההתחלה המוזהב. כוונו עד שסימון 50 מ״מ על המסך נופל בדיוק על 50 מ״מ בסרגל.",
      smaller: "הקטנה", larger: "הגדלה", scale: "קנה מידה",
      save: "שמירת הכיול", cancel: "ביטול",
      note: "הכיול נשמר בדפדפן הזה בלבד. שינוי זום בדפדפן או מעבר למסך אחר משנים את קנה המידה, ואז כדאי לכייל מחדש.",
    },
    fine: { dec: "הקטנה ב־0.1", inc: "הגדלה ב־0.1" },
  },
};

const tape = (data, label) => `<div class="sz-tape" ${data} role="slider" tabindex="0" aria-label="${label}" dir="ltr"><canvas aria-hidden="true"></canvas><i class="sz-tape-i" aria-hidden="true"></i></div>`;
const fine = (L, which, label) => `<div class="sz-fine" dir="ltr">
  <button type="button" class="sz-step" data-step="-1" data-for="${which}" aria-label="${L.fine.dec}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/></svg></button>
  ${tape(`data-tape="${which}"`, label)}
  <button type="button" class="sz-step" data-step="1" data-for="${which}" aria-label="${L.fine.inc}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12M10 4v12"/></svg></button>
</div>`;

const calib = (L) => `<div class="sz-calib" data-calib hidden>
  <div class="sz-calib-head">
    <h3 class="g-h3">${L.cal.h}</h3>
    <p class="g-small">${L.cal.p}</p>
    <div class="sz-seg" role="tablist" aria-label="${L.cal.h}">
      <button type="button" role="tab" aria-selected="true" data-calm="card">${L.cal.card}</button>
      <button type="button" role="tab" aria-selected="false" data-calm="ruler">${L.cal.ruler}</button>
    </div>
    <p class="sz-calhow" data-calhow="card">${L.cal.cardHow}</p>
    <p class="sz-calhow" data-calhow="ruler" hidden>${L.cal.rulerHow}</p>
  </div>
  <div class="sz-calstage" data-calstage dir="ltr"><svg aria-hidden="true"></svg><button type="button" class="sz-grip sz-grip-c" data-calgrip aria-label="${L.cal.scale}"><span></span></button></div>
  ${fine(L, "cal", L.cal.scale)}
  <div class="sz-calacts">
    <button type="button" class="g-btn solid" data-calsave>${L.cal.save}</button>
    <button type="button" class="g-btn" data-calcancel>${L.cal.cancel}</button>
  </div>
  <p class="g-small sz-calnote">${L.cal.note}</p>
</div>`;

const faqHTML = (items) => `<div class="g-faq">${items.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join("")}</div>`;
const strip = (s) => s.replace(/<[^>]+>/g, "");
const faqLD = (items) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) });
const pub = { "@type": "Organization", name: "SILAVU" };

/* ---------- the conversion table (US 3–13 in half sizes) ---------- */
function ringTable(he) {
  const rows = [];
  for (let s = 3; s <= 13.001; s += 0.5) {
    const d = usD(s), c = PI * d, eu = Math.round(c);
    rows.push(`<tr data-us="${s}"><td>${frac(s)}</td><td>${ukOf(c)}</td><td>${eu}</td><td>${eu - 40}</td><td>${f1(d)}</td><td>${f1(c)}</td></tr>`);
  }
  const h = he ? ["<bdi>US</bdi> / קנדה", "<bdi>UK</bdi> / אוסטרליה", "אירופה (<bdi>ISO</bdi>)", "ישראל", "קוטר (מ״מ)", "היקף (מ״מ)"]
    : ["US / Canada", "UK / Australia", "Europe (ISO)", "Israel", "Diameter (mm)", "Circumference (mm)"];
  return `<div class="g-table-wrap"><table class="g-table sz-table" data-ringtable><caption class="sz-cap">${he ? "טבלת המרה בין שיטות המידה. הקוטר וההיקף הם פנימיים." : "International ring size conversion. Diameter and circumference are inside measurements."}</caption>
<thead><tr>${(he ? h : h).map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

function wristTable(he) {
  const rows = [];
  for (let w = 14; w <= 21; w += 0.5) {
    const c = (x) => `${f1(w + x)} <span class="sz-in">(${f1((w + x) / 2.54)}″)</span>`;
    rows.push(`<tr data-w="${w}"><td>${f1(w)}</td><td>${c(1)}</td><td>${c(1.8)}</td><td>${c(2.5)}</td></tr>`);
  }
  const h = he ? ["היקף פרק היד (ס״מ)", "צמוד +1.0", "נוח +1.8", "רפוי +2.5"] : ["Wrist (cm)", "Snug +1.0", "Comfortable +1.8", "Loose +2.5"];
  return `<div class="g-table-wrap"><table class="g-table sz-table" data-wristtable><caption class="sz-cap">${he ? "אורך צמיד מומלץ בסנטימטרים (באינצ׳ים בסוגריים), לפי היקף פרק היד וההעדפה." : "Recommended bracelet length in centimetres (inches in brackets) by wrist size and fit."}</caption>
<thead><tr>${h.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

/* ---------- the printable sheet: SVG drawn in millimetres, so it prints at true scale ---------- */
const INK = "#111", INK2 = "#555";
function checkLine(x, y, he) {
  let t = "";
  for (let i = 0; i <= 50; i++) { const h = i % 10 === 0 ? 4 : i % 5 === 0 ? 2.6 : 1.5; t += `<line x1="${x + i}" y1="${y}" x2="${x + i}" y2="${y - h}" stroke="${INK}" stroke-width="0.12"/>`; }
  for (let i = 0; i <= 50; i += 10) t += `<text x="${x + i}" y="${y - 5.2}" font-size="2.4" text-anchor="middle" fill="${INK}">${i}</text>`;
  return `<g>${t}<line x1="${x}" y1="${y}" x2="${x + 50}" y2="${y}" stroke="${INK}" stroke-width="0.25"/>
  ${he ? "" : `<text x="${x + 54}" y="${y - 0.6}" font-size="2.6" fill="${INK}">← this line must measure exactly 50 mm</text>`}</g>`;
}
function sheet(he) {
  const ff = he ? "Heebo, Arial, sans-serif" : "Jost, Arial, sans-serif";
  // Hebrew lines: direction rtl + text-anchor start = the right edge of the line sits at x
  const txt = (x, y, s, size = 2.8, o = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${INK}"${he ? ' direction="rtl" text-anchor="start"' : ""} ${o}>${s}</text>`;
  const brand = (y) => `<text x="${he ? 180 : 0}" y="${y}" font-size="4.2" fill="${INK}" letter-spacing="1.6" direction="ltr" text-anchor="${he ? "end" : "start"}">SILAVU</text>`;
  const X = (x) => (he ? 180 - x : x); // mirror text anchors for Hebrew; the geometry itself stays put
  // page 1: scale check + ring circles US 3–13
  let p1 = `<svg class="sz-svg" xmlns="http://www.w3.org/2000/svg" width="180mm" height="250mm" viewBox="0 0 180 250" font-family="${ff}" role="img" aria-label="${he ? "דף 1: קו בדיקה של 50 מ״מ ועיגולי מידה בקנה מידה אמיתי" : "Sheet 1: a 50 mm check line and true-scale ring circles"}">
  <rect x="0" y="0" width="180" height="250" fill="#fff"/>
  ${brand(6)}
  ${txt(X(0), 12, he ? "מודד טבעות להדפסה · דף 1 מתוך 2" : "Printable ring sizer · sheet 1 of 2", 3.2)}
  ${txt(X(0), 17, he ? "הדפיסו ב־100% (״גודל אמיתי״), ללא ״התאמה לדף״. ודאו בסרגל שהקו שלהלן באורך 50 מ״מ בדיוק." : "Print at 100% (“Actual size”), never “Fit to page”. Check with a ruler that the line below is exactly 50 mm.", 2.6)}
  ${checkLine(he ? 125 : 5, 32, he)}
  ${he ? txt(120, 31.4, "→ הקו הזה חייב להיות באורך 50 מ״מ בדיוק", 2.6) : ""}
  <line x1="0" y1="40" x2="180" y2="40" stroke="${INK2}" stroke-width="0.1"/>
  ${txt(X(0), 47, he ? "הניחו טבעת שמתאימה לכם על העיגולים. המידה שלכם היא העיגול שהקו שלו נראה בדיוק לאורך השוליים הפנימיים של הטבעת." : "Lay a ring that fits on the circles. Your size is the circle whose line sits exactly along the ring’s inner edge.", 2.6)}
  ${txt(X(0), 51.5, he ? "בין שני עיגולים? בחרו את הגדול מביניהם. מתחת לכל עיגול: מידת US, UK, אירופה (היקף במ״מ) וישראל." : "Between two? Choose the larger. Under each circle: US size, UK, Europe (circumference in mm) and Israel.", 2.6)}`;
  let i = 0;
  for (let s = 3; s <= 13.001; s += 0.5, i++) {
    const col = i % 5, row = Math.floor(i / 5), cx = 18 + col * 36, cy = 72 + row * 37, d = usD(s), c = PI * d, eu = Math.round(c);
    p1 += `<circle cx="${cx}" cy="${cy}" r="${f2(d / 2)}" fill="none" stroke="${INK}" stroke-width="0.15"/>
    <line x1="${cx - 1.2}" y1="${cy}" x2="${cx + 1.2}" y2="${cy}" stroke="${INK2}" stroke-width="0.08"/><line x1="${cx}" y1="${cy - 1.2}" x2="${cx}" y2="${cy + 1.2}" stroke="${INK2}" stroke-width="0.08"/>
    <text x="${cx}" y="${cy + 14.4}" font-size="2.6" text-anchor="middle" fill="${INK}" direction="ltr">US ${frac(s)} · UK ${ukOf(c)}</text>
    <text x="${cx}" y="${cy + 17.4}" font-size="2.2" text-anchor="middle" fill="${INK}" direction="ltr">EU ${eu} · IL ${eu - 40}</text>
    <text x="${cx}" y="${cy + 20.2}" font-size="1.9" text-anchor="middle" fill="${INK2}" direction="ltr">Ø ${f1(d)} mm</text>`;
  }
  p1 += `</svg>`;

  // page 2: finger strip, card check, wrist strip
  let fs = "";
  const sx = he ? 30 : 10, sy = 34; // finger strip: 0 at sx, the scale runs from 40 to 76 mm
  fs += `<rect x="${sx - 6}" y="${sy}" width="${76 + 10}" height="14" fill="none" stroke="${INK2}" stroke-width="0.12" stroke-dasharray="1 0.8"/>`;
  fs += `<line x1="${sx}" y1="${sy}" x2="${sx}" y2="${sy + 14}" stroke="${INK}" stroke-width="0.35"/><text x="${sx + 1}" y="${sy + 8.4}" font-size="2.3" fill="${INK}" direction="ltr">0 ▸</text>`;
  for (let m = 38; m <= 76; m++) { const x = sx + m, h = m % 2 === 0 ? 3.2 : 1.8; fs += `<line x1="${x}" y1="${sy}" x2="${x}" y2="${sy + h}" stroke="${INK}" stroke-width="0.12"/>`; if (m % 4 === 0) fs += `<text x="${x}" y="${sy + 6}" font-size="2.1" text-anchor="middle" fill="${INK}" direction="ltr">${m}</text>`; }
  for (let s = 3; s <= 13; s++) { const x = sx + PI * usD(s); fs += `<line x1="${f2(x)}" y1="${sy + 14}" x2="${f2(x)}" y2="${sy + 11}" stroke="${INK}" stroke-width="0.12"/><text x="${f2(x)}" y="${sy + 10}" font-size="1.7" text-anchor="middle" fill="${INK2}" direction="ltr">${s}</text>`; }
  fs += `<text x="${sx + 30}" y="${sy + 6}" font-size="1.9" fill="${INK2}" direction="ltr">EU · mm</text><text x="${sx + 30}" y="${sy + 10}" font-size="1.9" fill="${INK2}" direction="ltr">US</text>`;
  // card check
  const kx = he ? 40 : 10, ky = 70;
  const card = `<rect x="${kx}" y="${ky}" width="85.6" height="53.98" rx="3.18" fill="none" stroke="${INK}" stroke-width="0.2"/>
  <text x="${kx + 42.8}" y="${ky + 25}" font-size="2.6" text-anchor="middle" fill="${INK}"${he ? ' direction="rtl"' : ""}>${he ? "כרטיס בנק או תעודה צריכים לכסות" : "A bank or ID card should cover"}</text>
  <text x="${kx + 42.8}" y="${ky + 29.5}" font-size="2.6" text-anchor="middle" fill="${INK}"${he ? ' direction="rtl"' : ""}>${he ? "את המסגרת הזו בדיוק" : "this outline exactly"}</text>
  <text x="${kx + 42.8}" y="${ky + 35}" font-size="2" text-anchor="middle" fill="${INK2}" direction="ltr">ISO/IEC 7810 ID-1 · 85.60 × 53.98 mm</text>`;
  // wrist strip (vertical, 0–240 mm)
  const wx = he ? 6 : 156, wy = 5;
  let ws = `<rect x="${wx}" y="${wy - 3}" width="16" height="246" fill="none" stroke="${INK2}" stroke-width="0.12" stroke-dasharray="1 0.8"/><line x1="${wx}" y1="${wy}" x2="${wx + 16}" y2="${wy}" stroke="${INK}" stroke-width="0.35"/>`;
  for (let m = 0; m <= 240; m++) { const y = wy + m, h = m % 10 === 0 ? 5 : m % 5 === 0 ? 3.2 : 1.8; ws += `<line x1="${wx}" y1="${y}" x2="${wx + h}" y2="${y}" stroke="${INK}" stroke-width="0.11"/>`; if (m % 10 === 0 && m) ws += `<text x="${wx + 6.4}" y="${y + 0.9}" font-size="2.4" fill="${INK}" direction="ltr">${m / 10}</text>`; }
  ws += `<text x="${wx + 12.5}" y="${wy + 120}" font-size="2.2" fill="${INK2}" transform="rotate(90 ${wx + 12.5} ${wy + 120})" text-anchor="middle"${he ? ' direction="rtl"' : ""}>${he ? "סרט פרק יד · ס״מ" : "Wrist strip · cm"}</text>`;
  const tx = he ? 180 : 0;
  const lines = he
    ? ["1. גזרו את הסרט הקטן לאורך הקו המקווקו.", "2. עטפו את בסיס האצבע, הצד המודפס כלפי חוץ, כך שהסרט צמוד אך עדיין עובר מעל המפרק.", "3. המידה היא המספר שבו קצה ה־0 פוגש את הסולם: היקף במ״מ (מידה אירופית), ומתחת — מידות אמריקאיות.", "4. לפרק היד: גזרו את הסרט הארוך שבצד, עטפו מעל עצם פרק היד וקראו בס״מ."]
    : ["1. Cut out the short strip along the dashed line.", "2. Wrap it around the base of your finger, printed side out: snug, yet able to slide over the knuckle.", "3. Read where the 0 end meets the scale: circumference in mm (the EU size); US sizes below.", "4. For a wrist: cut out the long strip at the side, wrap it just above the wrist bone and read in cm."];
  const p2 = `<svg class="sz-svg" xmlns="http://www.w3.org/2000/svg" width="180mm" height="250mm" viewBox="0 0 180 250" font-family="${ff}" role="img" aria-label="${he ? "דף 2: סרט מדידה לאצבע, מסגרת כרטיס לבדיקה וסרט מדידה לפרק היד" : "Sheet 2: a finger strip, a card outline check and a wrist strip"}">
  <rect x="0" y="0" width="180" height="250" fill="#fff"/>
  ${brand(6)}
  ${txt(he ? 180 : 0, 12, he ? "סרטי מדידה · דף 2 מתוך 2" : "Measuring strips · sheet 2 of 2", 3.2)}
  ${lines.map((l, k) => txt(tx, 18 + k * 3.6, l, 2.3)).join("")}
  ${fs}${card}
  ${checkLine(he ? 40 : 10, 145, he)}
  ${he ? txt(140, 144.4, "בדיקה: 50 מ״מ בדיוק ←", 2.6) : ""}
  ${txt(tx, 160, he ? "בדיקה שנייה: אם הכרטיס או הקו אינם תואמים, ההדפסה הוקטנה או הוגדלה — הדפיסו שוב ב־100%." : "Second check: if the card or the line does not match, the print was scaled — print again at 100%.", 2.3)}
  ${txt(tx, 166, he ? "מדידה ביתית היא הערכה. לטבעת אירוסין או לטבעת שקשה להגדיל, מדדו אצל צורף." : "A home measurement is an estimate. For an engagement ring or a ring that is hard to resize, be sized by a jeweller.", 2.3)}
  ${ws}
  </svg>`;
  return `<div class="sz-sheet" dir="ltr"><div class="sz-page">${p1}</div><div class="sz-page">${p2}</div></div>`;
}

/* ---------- RING SIZE ---------- */
function ring(lang) {
  const he = lang === "he", L = T[lang];
  const faq = he ? [
    ["האם מידת טבעת היא קוטר או היקף?", "שתיהן מתארות את אותו הדבר. הקוטר הפנימי כפול π נותן את ההיקף הפנימי: טבעת בקוטר 17.3 מ״מ היא בהיקף 54.35 מ״מ. השיטה האירופית (<bdi>ISO 8653</bdi>) משתמשת בהיקף ישירות, ושיטת <bdi>US</bdi> מבוססת על הקוטר."],
    ["האם בטוח להשתמש בכרטיס אשראי לכיול?", "כן. הכרטיס רק מוצמד למסך כדי להשוות את גודלו למסגרת. אין מצלמה, אין הקלדה של פרטים ושום דבר לא נשלח. הדבר היחיד שנשמר הוא מספר אחד — כמה פיקסלים יש במילימטר — ורק בדפדפן שלכם. אפשר להפוך את הכרטיס או להשתמש בכרטיס מועדון."],
    ["מה עושים כשהמידה יוצאת בין שתי מידות?", "לטבעת עם פס רחב או לאצבע עם מפרק בולט, בדרך כלל עדיף לבחור את המידה הגדולה. לפס דק מאוד אפשר לשקול את הקטנה, כדי שהטבעת לא תסתובב. הכי בטוח: למדוד שוב בשעה אחרת ביום, או אצל צורף."],
    ["האם מידה ישראלית זהה למידה האירופית?", "המספרים שונים, אבל הבסיס זהה. צורפים רבים בישראל מציינים את ההיקף במ״מ פחות 40 — מידה 14 היא היקף של 54 מ״מ, כמו המספור באיטליה, בספרד ובשווייץ. אחרים משתמשים במספר האירופי עצמו (54). שאלו תמיד באיזו שיטה מדובר, או תנו את ההיקף במילימטרים."],
    ["איך מגלים מידה בלי שהמקבל יידע?", "שאלו בשקט טבעת שהוא או היא עונדים, באותה אצבע ועדיף באותה יד, והניחו אותה על העיגול שבמכשיר. טבעת מאצבע אחרת מטעה: אצבעות שונות, וגם שתי הידיים, נבדלות לרוב בחצי מידה ויותר."],
    ["אפשר להגדיל או להקטין טבעת אחר כך?", "טבעות מתכת רבות אפשר להתאים בכמה מידות אצל צורף, אבל לא את כולן: טבעות נצח, שיבוץ פווה לאורך כל הפס ועיצובים מסוימים מאפשרים מעט שינוי או כלל לא. זהו מידע כללי; בכל תכשיט מסוים כדאי לשאול מראש. עוד בנושא <a href=\"@/he/ring-resizing/\">התאמת מידת טבעת</a>."],
  ] : [
    ["Is ring size the diameter or the circumference?", "Both describe the same ring. Inside diameter × π gives inside circumference, so a 17.3 mm ring is 54.35 mm round (17.3 × 3.1416). The European system (ISO 8653) uses the circumference directly; the US scale is built on the diameter."],
    ["Is it safe to calibrate with a credit card?", "Yes. The card is only held against the glass so its size can be compared with an outline. There is no camera, nothing is typed and nothing is sent. The only thing stored is one number, pixels per millimetre, and only in your browser. Turn the card face-down or use a loyalty card if you prefer."],
    ["What if I am between two sizes?", "For a wide band, or if your knuckle is larger than the base of your finger, the larger size is usually the comfortable choice. For a very slim band the smaller can stop it spinning. Safest of all: measure again at another time of day, or with a jeweller."],
    ["Are Israeli ring sizes the same as European sizes?", "The numbers differ but the basis is the same. Many Israeli jewellers quote the inside circumference in mm minus 40, so size 14 is 54 mm round, the numbering also used in Italy, Spain and Switzerland. Others quote the European number itself (54). Always ask which scale is meant, or give the circumference in millimetres."],
    ["How can I find someone’s size for a surprise?", "Borrow a ring they wear on the same finger, ideally the same hand, and lay it on the instrument’s circle. A ring from another finger misleads: fingers, and the two hands, often differ by half a size or more."],
    ["Can a ring be resized later?", "Many plain metal rings can be made larger or smaller by a size or two at a jeweller’s bench, but not all: eternity bands, pavé that runs all the way round and some designs allow little or no change. This is general guidance; ask about any specific piece before you buy. More in <a href=\"@/ring-resizing/\">ring resizing</a>."],
  ];
  const howto = {
    "@context": "https://schema.org", "@type": "HowTo", name: he ? "איך למדוד מידת טבעת על המסך" : "How to measure your ring size on screen",
    publisher: pub, inLanguage: lang,
    step: (he ? ["כיילו את המסך עם כרטיס בגודל סטנדרטי או עם סרגל.", "הניחו טבעת שמתאימה לכם על העיגול המוזהב.", "כוונו את העיגול עד שהקו נוגע בשוליים הפנימיים של הטבעת.", "קראו את הקוטר, ההיקף והמידה בכל שיטה."]
      : ["Calibrate the screen with a standard-size card or a ruler.", "Lay a ring that fits you on the gold circle.", "Adjust the circle until its line meets the ring’s inner edge.", "Read the diameter, circumference and size in every system."]).map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })),
  };
  const article = { "@context": "https://schema.org", "@type": "Article", headline: he ? "מידת טבעת: מודד על המסך וטבלת המרה בינלאומית" : "Ring size: an on-screen sizer and international conversion chart", inLanguage: lang, publisher: pub, author: pub };

  const body = `<link rel="stylesheet" href="@/assets/sizing.css">
<article class="sz" data-sz="ring">
<header class="g-wrap sz-hero">
  <p class="g-k">${he ? "פרק 01 · סטודיו המידות" : "Chapter 01 · The Size Studio"}</p>
  <h1 class="g-h1">${he ? "מצאו את מידת הטבעת" : "Find your ring size"}</h1>
  <p class="g-lede">${he ? "מידת טבעת היא פשוט המידה הפנימית של טבעת שמתאימה לכם. הניחו טבעת שלכם על המסך, כוונו את העיגול המוזהב אל השוליים הפנימיים שלה, וקראו את המידה בכל שיטה — אחרי כיול של עשר שניות עם כרטיס או סרגל." : "A ring size is simply the inside measurement of a ring that fits. Lay a ring you own on the screen, match the gold circle to its inner edge and read the size in every system, after a ten-second calibration with any card or ruler."}</p>
  <p class="sz-ref g-num" dir="ltr"><span>Ø 17.3 mm</span><span>⟶</span><span>54.35 mm</span><span>EU 54</span><span>US 7</span><span>UK N½</span><span>${he ? "ישראל" : "IL"} 14</span></p>
  <a class="sz-jump" href="#studio">${he ? "למכשיר המדידה" : "Open the instrument"}<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M15 1l4 4-4 4"/></svg></a>
</header>

<section class="sz-studio" id="studio" aria-labelledby="sz-studio-h">
  <div class="g-wrap sz-studio-top">
    <h2 class="sz-label" id="sz-studio-h">${he ? "סטודיו המידות" : "The Size Studio"}</h2>
    <div class="sz-calbar" data-calbar><i class="sz-dot" aria-hidden="true"></i><span data-calmsg>${he ? "המכשיר נטען…" : "Preparing the instrument…"}</span><button type="button" class="sz-link" data-calopen>${he ? "כיול" : "Calibrate"}</button></div>
  </div>
  <div class="g-wrap">${calib(L)}</div>
  <div class="sz-bench">
    <div class="sz-stage" data-stage dir="ltr">
      <svg data-svg aria-hidden="true"></svg>
      <button type="button" class="sz-grip" data-grip role="slider" aria-label="${he ? "קוטר פנימי במילימטרים" : "Inner diameter in millimetres"}" aria-valuemin="12" aria-valuemax="25" aria-valuenow="17.3"><span></span></button>
      <p class="sz-stage-hint" data-hint>${he ? "הניחו כאן טבעת ומשכו את הידית" : "Lay a ring here · drag the handle"}</p>
    </div>
    <div class="sz-panel">
      <div class="sz-seg sz-modes" role="tablist" aria-label="${he ? "שיטת מדידה" : "Method"}">
        <button type="button" role="tab" aria-selected="true" aria-controls="sz-p-ring" id="sz-t-ring" data-mode="ring">${he ? "התאמה לטבעת" : "Match a ring"}</button>
        <button type="button" role="tab" aria-selected="false" aria-controls="sz-p-finger" id="sz-t-finger" data-mode="finger">${he ? "מדידת אצבע" : "Measure a finger"}</button>
      </div>
      <div class="sz-pane" id="sz-p-ring" role="tabpanel" aria-labelledby="sz-t-ring" data-pane="ring">
        <p class="sz-hint">${he ? "הסתכלו ישר מלמעלה. כוונו עד שהקו המוזהב נעלם בדיוק מתחת לשוליים הפנימיים של הטבעת — לא החיצוניים." : "Look straight down. Adjust until the gold line just disappears beneath the ring’s inner edge, not its outer edge."}</p>
        ${fine(L, "d", he ? "כוונון עדין של הקוטר" : "Fine adjustment of the diameter")}
        <p class="g-small sz-keys">${he ? "מקלדת: החצים משנים ב־0.1 מ״מ, ועם <bdi>Shift</bdi> ב־1 מ״מ. לחיצה ארוכה על − או + חוזרת על הצעד." : "Keyboard: arrows ±0.1 · Shift ±1 mm. Press and hold − / + to repeat."}</p>
      </div>
      <div class="sz-pane" id="sz-p-finger" role="tabpanel" aria-labelledby="sz-t-finger" data-pane="finger" hidden>
        <p class="sz-hint">${he ? "עטפו את בסיס האצבע ברצועת נייר ברוחב כ־5 מ״מ, סמנו היכן היא נפגשת, ומדדו את האורך בסרגל." : "Wrap a 5 mm strip of paper around the base of the finger, mark where it meets, and measure the length on a ruler."}</p>
        <label class="sz-field"><span>${he ? "היקף האצבע" : "Finger circumference"}</span><span class="sz-inp" dir="ltr"><input type="text" inputmode="decimal" autocomplete="off" data-circ value="54.4" aria-describedby="sz-circ-help"><em>mm</em></span></label>
        <p class="g-small" id="sz-circ-help" data-circmsg>${he ? "בין 38 ל־80 מ״מ, בדיוק של 0.1." : "Between 38 and 80 mm, to 0.1."}</p>
        ${fine(L, "c", he ? "כוונון עדין של ההיקף" : "Fine adjustment of the circumference")}
      </div>

      <div class="sz-read" aria-labelledby="sz-read-h">
        <h3 class="sz-label" id="sz-read-h">${he ? "קריאה" : "Reading"}</h3>
        <div class="sz-big g-num" dir="ltr"><span data-o="d">17.3</span><em>mm</em></div>
        <p class="sz-sub">${he ? `קוטר פנימי · היקף <span class="g-num"><bdi data-o="c">54.4</bdi> מ״מ</span>` : `Inner diameter · <span class="g-num"><span data-o="c">54.4</span> mm</span> circumference`}</p>
        <dl class="sz-sys">
          <div><dt>${he ? "ישראל" : "Israel"}</dt><dd class="g-num" data-o="il">14</dd></div>
          <div><dt>${he ? "אירופה" : "Europe"} <bdi>ISO</bdi></dt><dd class="g-num" data-o="eu">54</dd></div>
          <div><dt><bdi>US</bdi></dt><dd class="g-num" data-o="us">7</dd></div>
          <div><dt><bdi>UK</bdi></dt><dd class="g-num" data-o="uk">N½</dd></div>
        </dl>
        <p class="g-small sz-calstate" data-calstate></p>
        <p class="sz-sr" aria-live="polite" data-live></p>
      </div>

      <div class="sz-fit">
        <h3 class="sz-label">${he ? "התאמה אישית · הנחיה כללית" : "Fit · general guidance"}</h3>
        <div class="sz-chips" role="radiogroup" aria-label="${he ? "רוחב הפס של הטבעת שתבחרו" : "Band width of the ring you will choose"}">
          <button type="button" role="radio" aria-checked="true" data-band="0">${he ? "פס דק · עד 4 מ״מ" : "Slim · up to 4 mm"}</button>
          <button type="button" role="radio" aria-checked="false" data-band="1">${he ? "בינוני · 4–6 מ״מ" : "Medium · 4–6 mm"}</button>
          <button type="button" role="radio" aria-checked="false" data-band="2">${he ? "רחב · מעל 6 מ״מ" : "Wide · over 6 mm"}</button>
        </div>
        <label class="sz-check"><input type="checkbox" data-knuckle><span>${he ? "המפרק שלי רחב מבסיס האצבע" : "My knuckle is larger than the base of my finger"}</span></label>
        <p class="sz-advice" data-advice aria-live="polite"></p>
      </div>

      <div class="sz-save">
        <button type="button" class="g-btn solid" data-card>${he ? "הורדת כרטיס מידה" : "Download size card"}</button>
        <button type="button" class="g-btn" data-copy>${he ? "העתקת הסיכום" : "Copy summary"}</button>
        <p class="g-small" data-savemsg aria-live="polite">${he ? "התוצאה נשמרת גם בדפדפן הזה, כדי שתמצאו אותה בביקור הבא." : "Your reading is also kept in this browser for your next visit."}</p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap sz-split">
    <div>
      <p class="g-k">${he ? "שלוש דרכים למדוד" : "Three ways to measure"}</p>
      <h2 class="g-h2">${he ? "הטבעת שכבר מתאימה לכם היא הסרגל הטוב ביותר" : "The ring that already fits is the best ruler you own"}</h2>
    </div>
    <ol class="sz-steps">
      <li><h3 class="g-h3">${he ? "עם טבעת קיימת" : "With a ring you own"}</h3><p>${he ? "המדויקת מבין השיטות הביתיות. בחרו טבעת שנענדת באותה אצבע ובאותה יד, ושהפס שלה עגול ולא מעוות. הניחו אותה שטוחה על העיגול והתאימו לשוליים <strong>הפנימיים</strong>." : "The most reliable of the home methods. Choose a ring worn on the same finger of the same hand, with a band that is round, not bent. Lay it flat on the circle and match its <strong>inner</strong> edge."}</p></li>
      <li><h3 class="g-h3">${he ? "עם רצועת נייר" : "With a strip of paper"}</h3><p>${he ? "רצועת נייר עדיפה על חוט, שנמתח ונמעך. עטפו את בסיס האצבע — צמוד, אבל כך שהרצועה עדיין עוברת מעל המפרק — סמנו, מדדו במ״מ והזינו ב״מדידת אצבע״. חזרו על כך שלוש פעמים וקחו את הערך האמצעי." : "Paper is better than thread, which stretches and squashes. Wrap the base of the finger, snug but still able to pass over the knuckle, mark it, measure in mm and enter it under “Measure a finger”. Repeat three times and take the middle value."}</p></li>
      <li><h3 class="g-h3">${he ? "עם המודד להדפסה" : "With the printable sizer"}</h3><p>${he ? "אין מסך נוח? <a href=\"@/he/ring-size/printable/\">הדפיסו את המודד בקנה מידה אמיתי</a>, עם קו בדיקה של 50 מ״מ שמוודא שההדפסה לא הוקטנה." : "No convenient screen? <a href=\"@/ring-size/printable/\">Print the sizer at true scale</a>, with a 50 mm check line that proves the printer did not shrink it."}</p></li>
    </ol>
  </div>
</section>

<section class="g-sec sz-fitsec">
  <div class="g-wrap sz-split sz-split-r">
    <figure class="sz-fig"><img src="@@/models/ring-900.jpg" srcset="@@/models/ring-900.jpg 900w, @@/models/ring-1400.jpg 1400w" sizes="(max-width: 900px) 100vw, 40vw" width="900" height="1126" loading="lazy" decoding="async" alt="${he ? "אישה נוגעת בלחייה, ועל אצבעה טבעת יהלומים עדינה בעיצוב קשר פתוח" : "A woman resting her hand at her cheek, wearing a fine diamond ring with an open knot design"}"></figure>
    <div class="g-prose">
      <p class="g-k">${he ? "הנחיה כללית, לא כלל" : "General guidance, not a rule"}</p>
      <h2 class="g-h2">${he ? "מידה נכונה היא גם עניין של נוחות" : "The right size is also a matter of feel"}</h2>
      <p>${he ? "<strong>פס רחב יושב צמוד יותר.</strong> פס מעל כ־6 מ״מ מכסה יותר עור ולוחץ יותר; ההמלצה המקובלת היא לעלות ברבע עד חצי מידה <bdi>US</bdi> — כ־0.6 עד 1.3 מ״מ בהיקף." : "<strong>Wide bands sit tighter.</strong> A band over about 6 mm covers more skin and grips more; the common advice is to go up a quarter to a half US size, roughly 0.6–1.3 mm of circumference."}</p>
      <p>${he ? "<strong>המפרק קובע את המעבר.</strong> אם המפרק רחב מבסיס האצבע, הטבעת צריכה לעבור מעליו ועדיין לא להסתובב בבסיס. מידה שבין השתיים, או פס עם פרופיל פנימי מעוגל (<bdi>comfort fit</bdi>), עוזרים; צורף יכול גם להציע פתרון התאמה." : "<strong>The knuckle decides the way on.</strong> If it is larger than the base of the finger, the ring must pass over it yet not spin at the base. A size between the two, or a band with a rounded inner profile (comfort fit), helps; a jeweller can suggest other solutions."}</p>
      <p>${he ? "<strong>חום, קור ושעה ביום.</strong> אצבעות מתרחבות בחום, אחרי פעילות, אחרי ארוחה מלוחה ולקראת הערב, ומתכווצות בקור ובבוקר. מדדו בטמפרטורת חדר, בשעה רגועה, ועדיף בשני ימים שונים." : "<strong>Warmth, cold and the time of day.</strong> Fingers swell in heat, after exercise, after a salty meal and towards evening, and shrink in the cold and first thing in the morning. Measure at room temperature, at a calm moment, ideally on two different days."}</p>
      <p>${he ? "<strong>יד דומיננטית.</strong> האצבעות ביד הכותבת גדולות לעיתים מעט יותר. מדדו את האצבע והיד שבהן הטבעת תיענד." : "<strong>Your writing hand.</strong> Its fingers are often slightly larger. Measure the finger and hand the ring will be worn on."}</p>
    </div>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap sz-split">
    <div>
      <p class="g-k">${he ? "דיוק" : "Accuracy"}</p>
      <h2 class="g-h2">${he ? "עד כמה אפשר לסמוך על מודד מסך?" : "How far can you trust an on-screen sizer?"}</h2>
    </div>
    <div class="g-prose">
      <p>${he ? "מודד מכויל היטב מגיע בדרך כלל לרבע עד חצי מידה מהאמת — טוב מספיק כדי לבחור, לא כדי להחליט על טבעת אירוסין לבדו. מקורות הטעות:" : "A well-calibrated screen usually lands within a quarter to a half size, good enough to choose, not to settle an engagement ring on its own. Where the error comes from:"}</p>
      <ul class="sz-list">
        <li>${he ? "<strong>הכיול.</strong> שגיאה של 1% בכיול היא כ־0.17 מ״מ בקוטר — כחמישית מידה <bdi>US</bdi>." : "<strong>Calibration.</strong> A 1% error in the scale is about 0.17 mm of diameter, a fifth of a US size."}</li>
        <li>${he ? "<strong>זווית הראייה.</strong> הסתכלו ישר מלמעלה ובעין אחת; זכוכית המסך יוצרת מרווח קטן בין הקו לטבעת." : "<strong>Parallax.</strong> Look straight down with one eye; the glass puts a small gap between the line and the ring."}</li>
        <li>${he ? "<strong>הטבעת עצמה.</strong> פס שנמעך לאליפסה, או פרופיל פנימי מעוגל, משנים את הקריאה." : "<strong>The ring itself.</strong> A band pushed slightly oval, or a domed inner profile, changes the reading."}</li>
        <li>${he ? "<strong>האצבע.</strong> נפיחות משתנה במהלך היום ובין עונות השנה." : "<strong>The finger.</strong> Swelling changes through the day and with the seasons."}</li>
        <li>${he ? "<strong>המסך.</strong> מגן מסך עבה, שוליים מעוגלים או שינוי זום בדפדפן — כייל שוב אחרי כל שינוי." : "<strong>The screen.</strong> A thick protector, curved edges or a change of browser zoom. Recalibrate after any change."}</li>
      </ul>
      <p>${he ? "לטבעת אירוסין, לטבעת נצח או לכל טבעת שקשה להגדיל, המדידה הטובה ביותר היא אצל צורף, עם טבעות מדידה בפרופיל הדומה לטבעת שבחרתם, ובשני מועדים שונים." : "For an engagement ring, an eternity band or any ring that is hard to resize, the best measurement is a jeweller’s, taken with sizing rings close in profile to the one you are choosing, on two different occasions."}</p>
      <p><a class="sz-link-a" href="@@/test68/#concierge">${he ? "קביעת פגישה פרטית" : "Book a private viewing"}</a></p>
    </div>
  </div>
</section>

<section class="g-sec" id="chart">
  <div class="g-wrap">
    <p class="g-k">${he ? "שיטות המידה" : "The sizing systems"}</p>
    <h2 class="g-h2">${he ? "טבלת המרה בינלאומית למידות טבעת" : "International ring size conversion chart"}</h2>
    <div class="sz-systems">
      <div><h3 class="g-h3">${he ? "אירופה · <bdi>ISO 8653</bdi>" : "Europe · ISO 8653"}</h3><p>${he ? "המידה היא ההיקף הפנימי במילימטרים: 54 היא 54 מ״מ. השיטה השקופה ביותר, ולכן גם השפה המשותפת לכל ההמרות." : "The size is the inside circumference in millimetres: 54 is 54 mm round. The most transparent system, and the common language behind every conversion."}</p></div>
      <div><h3 class="g-h3">${he ? "ישראל" : "Israel"}</h3><p>${he ? "צורפים רבים מציינים את ההיקף פחות 40 (מידה 14 = ‏54 מ״מ), כמו באיטליה, בספרד ובשווייץ; אחרים משתמשים במספר האירופי עצמו. אין תקן ישראלי אחד, ולכן כדאי לשאול באיזו שיטה מדובר." : "Many jewellers quote the circumference minus 40 (size 14 = 54 mm), as in Italy, Spain and Switzerland; others use the European number itself. There is no single Israeli standard, so ask which scale is meant."}</p></div>
      <div><h3 class="g-h3"><bdi>US</bdi> / ${he ? "קנדה" : "Canada"}</h3><p>${he ? "מבוססת על הקוטר: כל מידה שלמה מוסיפה 0.8128 מ״מ (‎0.032 אינץ׳), ומידה 0 היא 11.63 מ״מ. קיימות גם רבעי מידות." : "Built on the diameter: each whole size adds 0.8128 mm (0.032 in), and size 0 is 11.63 mm. Quarter sizes exist."}</p></div>
      <div><h3 class="g-h3"><bdi>UK</bdi> / ${he ? "אוסטרליה" : "Australia"}</h3><p>${he ? "אותיות לפי <bdi>BS 6820</bdi>: כל אות מוסיפה 1.25 מ״מ להיקף, ו־<bdi>C</bdi> היא 40 מ״מ. חצאי אותיות נפוצים." : "Letters under BS 6820: each letter adds 1.25 mm of circumference, and C is 40 mm. Half letters are common."}</p></div>
    </div>
    ${ringTable(he)}
    <p class="g-small sz-tnote">${he ? "חושב מהנוסחאות שלמעלה; הערכים מעוגלים. טבלאות של יצרנים ומקורות שונים נבדלות מעט — יש קמעונאים בבריטניה שמציבים את <bdi>US 7</bdi> באות <bdi>O</bdi> ולא <bdi>N½</bdi>. כשיש ספק, השוו במילימטרים. השורה המודגשת עוקבת אחר המדידה שלכם." : "Calculated from the formulas above; values rounded. Makers’ and retailers’ charts differ slightly — some UK retailers place US 7 at O rather than N½. When in doubt, compare in millimetres. The highlighted row follows your reading."}</p>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap">
    <p class="g-k">${he ? "שאלות" : "Questions"}</p>
    <h2 class="g-h2">${he ? "שאלות נפוצות על מידות טבעת" : "Ring size questions"}</h2>
    ${faqHTML(faq)}
  </div>
</section>

<div class="g-wrap">
  <div class="g-next sz-next">
    <p class="g-k">${he ? "המשך הפרק" : "Continue"}</p>
    <div class="sz-nextgrid">
      <a href="@/${he ? "he/" : ""}bracelet-size/"><span class="sz-label">${he ? "מידת צמיד" : "Bracelet size"}</span><span>${he ? "מדידת פרק היד והאורך הנכון לצמיד" : "Measure your wrist and find the right length"}</span></a>
      <a href="@/${he ? "he/" : ""}ring-size/printable/"><span class="sz-label">${he ? "להדפסה" : "Printable"}</span><span>${he ? "מודד טבעות בקנה מידה אמיתי" : "A true-scale ring sizer for paper"}</span></a>
      <a href="@/${he ? "he/" : ""}diamonds/find-your-diamond/"><span class="sz-label">${he ? "יהלומים" : "Diamonds"}</span><span>${he ? "מצאו את היהלום שלכם" : "Find your diamond"}</span></a>
    </div>
    <div class="g-acts"><a class="g-btn solid" href="@@/test68/#concierge">${he ? "קביעת פגישה פרטית" : "Book a private viewing"}</a><a class="g-btn" href="@@/test68/#collection">${he ? "גלו את הקולקציה" : "Discover the collection"}</a></div>
  </div>
</div>
</article>`;
  return {
    path: he ? "he/ring-size/" : "ring-size/", lang, alt: he ? "ring-size/" : "he/ring-size/", chapter: "sizing", mod: "sizing",
    title: he ? "מידת טבעת: מודד על המסך וטבלת המרה | SILAVU" : "Find Your Ring Size: On-Screen Sizer & Chart | SILAVU",
    description: he ? "מדדו מידת טבעת על המסך בכיול עם כרטיס או סרגל: קוטר, היקף ומידה ישראלית, אירופית, אמריקאית ובריטית, עם טבלת המרה והנחיות התאמה."
      : "Measure your ring size on screen after a card or ruler calibration: diameter, circumference and Israeli, EU, US and UK sizes, with a full conversion chart.",
    crumbs: [[he ? "מידת טבעת" : "Ring size", he ? "he/ring-size/" : "ring-size/"]],
    og: "models/ring-1400.jpg",
    schema: [article, howto, faqLD(faq)],
    body,
  };
}

/* ---------- BRACELET SIZE ---------- */
function bracelet(lang) {
  const he = lang === "he", L = T[lang];
  const faq = he ? [
    ["כמה סנטימטרים להוסיף להיקף פרק היד?", "ההמלצות המקובלות: כ־1 ס״מ להתאמה צמודה, 1.5 עד 2 ס״מ להתאמה נוחה, ו־2.5 ס״מ ומעלה לצמיד שנופל ברכות. המקורות נבדלים מעט, ולכן אלה נקודות פתיחה ולא כלל."],
    ["איך צריך לשבת צמיד טניס?", "בדרך כלל קרוב לפרק היד — צמוד עד נוח — כך שהאבנים נשארות על החלק העליון ולא מסתובבות מטה או מחליקות על כף היד. בדיקה פשוטה: אצבע אחת נכנסת בין הצמיד לעור."],
    ["ומה עם צמיד קשיח (בנגל)?", "צמיד קשיח צריך לעבור מעל כף היד, ולכן מודדים את כף היד ולא את פרק היד: קפלו את האגודל אל האצבע הקטנה ומדדו סביב החלק הרחב ביותר. ההיקף הפנימי של הצמיד צריך להיות לפחות כזה."],
    ["המידה שלי בין שתי מידות. מה לבחור?", "ברוב המקרים את הגדולה — צמיד קצת ארוך נוח יותר מצמיד שלוחץ. בשרשראות רבות צורף יכול גם לקצר או להוסיף חוליה."],
  ] : [
    ["How much should I add to my wrist measurement?", "Typical guidance: about 1 cm for a snug fit, 1.5–2 cm for a comfortable one and 2.5 cm or more for a bracelet that drapes. Sources differ a little, so treat these as starting points rather than rules."],
    ["How should a tennis bracelet fit?", "Usually close to the wrist, snug to comfortable, so the stones stay on top rather than rolling underneath or sliding onto the hand. A simple check: one finger fits between bracelet and skin."],
    ["What about a rigid bangle?", "A bangle must pass over the hand, so you measure the hand, not the wrist: fold your thumb towards your little finger and measure around the widest part. The bangle’s inside circumference must be at least that."],
    ["I am between two sizes. Which do I choose?", "Usually the larger: a bracelet slightly long is more comfortable than one that pinches. Many chains can also be shortened or given an extra link by a jeweller."],
  ];
  const howto = {
    "@context": "https://schema.org", "@type": "HowTo", name: he ? "איך למדוד מידת צמיד" : "How to measure your bracelet size", publisher: pub, inLanguage: lang,
    step: (he ? ["עטפו את פרק היד, מעל עצם פרק היד, בסרט מדידה רך או ברצועת נייר.", "קראו את ההיקף בס״מ, בלי להדק.", "הוסיפו מרווח לפי ההתאמה הרצויה: כ־1 ס״מ צמוד, 1.5–2 ס״מ נוח, 2.5 ס״מ רפוי."]
      : ["Wrap a soft tape or a strip of paper around the wrist, just above the wrist bone.", "Read the circumference in cm without pulling tight.", "Add ease for the fit you like: about 1 cm snug, 1.5–2 cm comfortable, 2.5 cm loose."]).map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })),
  };
  const body = `<link rel="stylesheet" href="@/assets/sizing.css">
<article class="sz" data-sz="bracelet">
<header class="g-wrap sz-hero">
  <p class="g-k">${he ? "פרק 01 · סטודיו המידות" : "Chapter 01 · The Size Studio"}</p>
  <h1 class="g-h1">${he ? "מצאו את מידת הצמיד" : "Find your bracelet size"}</h1>
  <p class="g-lede">${he ? "מדדו את פרק היד ממש מעל עצם פרק היד, והוסיפו מעט מרווח: כ־1 ס״מ להתאמה צמודה, 1.5–2 ס״מ לנוחה, ו־2.5 ס״מ לצמיד שנופל ברכות. לפרק יד של 16 ס״מ מתאים בדרך כלל צמיד של כ־17.5–18 ס״מ." : "Measure your wrist just above the wrist bone, then add a little ease: about 1 cm for a snug fit, 1.5–2 cm for comfortable and 2.5 cm for a softer drape. A 16 cm wrist usually suits a bracelet of about 17.5–18 cm."}</p>
  <a class="sz-jump" href="#studio">${he ? "למכשיר המדידה" : "Open the instrument"}<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M15 1l4 4-4 4"/></svg></a>
</header>

<section class="sz-studio" id="studio" aria-labelledby="sz-studio-h">
  <div class="g-wrap sz-studio-top">
    <h2 class="sz-label" id="sz-studio-h">${he ? "מדידת פרק היד" : "Wrist measurement"}</h2>
    <div class="sz-calbar" data-calbar><i class="sz-dot" aria-hidden="true"></i><span data-calmsg>${he ? "המכשיר נטען…" : "Preparing the instrument…"}</span><button type="button" class="sz-link" data-calopen>${he ? "כיול" : "Calibrate"}</button></div>
  </div>
  <div class="g-wrap">${calib(L)}</div>
  <div class="sz-bench sz-bench-w">
    <div class="sz-wstage">
      <div class="sz-wdial" aria-hidden="true"><svg data-wsvg></svg></div>
      <div class="sz-seg sz-modes" role="tablist" aria-label="${he ? "שיטת מדידה" : "Method"}">
        <button type="button" role="tab" aria-selected="true" aria-controls="sz-p-type" id="sz-t-type" data-mode="type">${he ? "יש לי מידה" : "I know my wrist"}</button>
        <button type="button" role="tab" aria-selected="false" aria-controls="sz-p-rule" id="sz-t-rule" data-mode="rule">${he ? "מדידה על המסך" : "Measure on screen"}</button>
      </div>
      <div class="sz-pane" id="sz-p-type" role="tabpanel" aria-labelledby="sz-t-type" data-pane="type">
        <label class="sz-field"><span>${he ? "היקף פרק היד" : "Wrist circumference"}</span><span class="sz-inp" dir="ltr"><input type="text" inputmode="decimal" autocomplete="off" data-wrist value="16.0" aria-describedby="sz-w-help"><em>cm</em></span></label>
        <p class="g-small" id="sz-w-help" data-wmsg>${he ? "בין 12 ל־24 ס״מ. מדדו בלי להדק." : "Between 12 and 24 cm. Measure without pulling tight."}</p>
        ${fine(L, "w", he ? "כוונון עדין של היקף פרק היד" : "Fine adjustment of the wrist size")}
      </div>
      <div class="sz-pane" id="sz-p-rule" role="tabpanel" aria-labelledby="sz-t-rule" data-pane="rule" hidden>
        <p class="sz-hint">${he ? "עטפו את פרק היד ברצועת נייר וסמנו היכן היא נפגשת. קפלו אותה לחצי או לרבע, הניחו על הסרגל כשהקצה על ה־0, ומשכו את הסמן אל הקצה השני." : "Wrap a strip of paper around your wrist and mark where it meets. Fold it in half or in quarters, lay it on the ruler with the end on 0, and slide the marker to the other end."}</p>
        <div class="sz-chips" role="radiogroup" aria-label="${he ? "קיפול הרצועה" : "Strip folded"}">
          <button type="button" role="radio" aria-checked="false" data-fold="1">${he ? "לא מקופלת" : "Unfolded"}</button>
          <button type="button" role="radio" aria-checked="true" data-fold="2">${he ? "בחצי · ×2" : "In half · ×2"}</button>
          <button type="button" role="radio" aria-checked="false" data-fold="4">${he ? "ברבע · ×4" : "In quarters · ×4"}</button>
        </div>
        <div class="sz-ruler" data-ruler dir="ltr" role="slider" tabindex="0" aria-label="${he ? "אורך הרצועה המקופלת במילימטרים" : "Folded strip length in millimetres"}"><canvas aria-hidden="true"></canvas><button type="button" class="sz-rgrip" data-rgrip tabindex="-1" aria-hidden="true"><span></span></button></div>
        <p class="sz-rread g-num" data-rread aria-live="polite"></p>
      </div>
    </div>
    <div class="sz-panel">
      <div class="sz-fit sz-fit-top">
        <h3 class="sz-label">${he ? "סוג התכשיט" : "Piece"}</h3>
        <div class="sz-chips" role="radiogroup" aria-label="${he ? "סוג התכשיט" : "Piece"}">
          <button type="button" role="radio" aria-checked="true" data-piece="chain">${he ? "שרשרת או חוליות" : "Chain or link"}</button>
          <button type="button" role="radio" aria-checked="false" data-piece="tennis">${he ? "צמיד טניס" : "Tennis"}</button>
          <button type="button" role="radio" aria-checked="false" data-piece="bangle">${he ? "צמיד קשיח" : "Rigid bangle"}</button>
        </div>
        <h3 class="sz-label">${he ? "התאמה" : "Fit"}</h3>
        <div class="sz-chips" role="radiogroup" aria-label="${he ? "התאמה" : "Fit"}">
          <button type="button" role="radio" aria-checked="false" data-fitp="snug">${he ? "צמוד" : "Snug"}</button>
          <button type="button" role="radio" aria-checked="true" data-fitp="comfort">${he ? "נוח" : "Comfortable"}</button>
          <button type="button" role="radio" aria-checked="false" data-fitp="loose">${he ? "רפוי" : "Loose"}</button>
        </div>
      </div>
      <div class="sz-read">
        <h3 class="sz-label">${he ? "אורך צמיד מומלץ" : "Recommended bracelet length"}</h3>
        <div class="sz-big g-num" dir="ltr"><span data-o="len">17.8</span><em>cm</em></div>
        <p class="sz-sub" data-o="lensub"></p>
        <dl class="sz-sys sz-sys3">
          <div><dt>${he ? "פרק היד" : "Wrist"}</dt><dd class="g-num" dir="ltr" data-o="wr">16.0</dd></div>
          <div><dt>${he ? "מרווח" : "Ease"}</dt><dd class="g-num" dir="ltr" data-o="ease">+1.8</dd></div>
          <div><dt>${he ? "בבונה הצמידים" : "In the builder"}</dt><dd class="g-num" dir="ltr" data-o="bw">16</dd></div>
        </dl>
        <p class="sz-advice" data-advice aria-live="polite"></p>
        <p class="sz-sr" aria-live="polite" data-live></p>
      </div>
      <div class="sz-save">
        <a class="g-btn solid" data-build href="@@/test68/?wrist=16#build">${he ? "עצבו את הצמיד שלכם" : "Design your bracelet"}</a>
        <button type="button" class="g-btn" data-card>${he ? "הורדת כרטיס מידה" : "Download size card"}</button>
        <button type="button" class="g-btn" data-copy>${he ? "העתקת הסיכום" : "Copy summary"}</button>
        <p class="g-small" data-buildnote></p>
        <p class="g-small" data-savemsg aria-live="polite"></p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap sz-split sz-split-r">
    <figure class="sz-fig"><img src="@@/models/bracelet-900.jpg" srcset="@@/models/bracelet-900.jpg 900w, @@/models/bracelet-1400.jpg 1400w" sizes="(max-width: 900px) 100vw, 40vw" width="900" height="1126" loading="lazy" decoding="async" alt="${he ? "אישה בחולצה לבנה, ידה על כתפה, ועל פרק ידה צמיד שרשרת עדין עם קשר מעוצב" : "A woman in a white shirt, hand on her shoulder, wearing a fine chain bracelet with a sculpted knot"}"></figure>
    <div class="g-prose">
      <p class="g-k">${he ? "איך מודדים" : "How to measure"}</p>
      <h2 class="g-h2">${he ? "פרק היד, ממש מעל העצם" : "The wrist, just above the bone"}</h2>
      <p>${he ? "<strong>סרט מדידה רך</strong> הוא הדרך הפשוטה: עטפו מעל עצם פרק היד (בצד כף היד), צמוד לעור אבל בלי להדק, וקראו בס״מ." : "<strong>A soft tape</strong> is the simplest: wrap it just above the wrist bone (on the hand side), flat against the skin without pulling, and read in cm."}</p>
      <p>${he ? "<strong>רצועת נייר</strong> עובדת באותה מידה: עטפו, סמנו היכן היא נפגשת, ומדדו בסרגל — או על המסך, עם הסרגל המכויל שלמעלה. כדי שתיכנס למסך של טלפון, קפלו אותה לחצי או לרבע והמכשיר יכפיל עבורכם." : "<strong>A strip of paper</strong> works as well: wrap, mark where it meets and measure it on a ruler, or on the calibrated ruler above. To fit a phone screen, fold it in half or in quarters and the instrument multiplies for you."}</p>
      <p>${he ? "<strong>מדדו את היד שעליה תענדו</strong>, ופעמיים. כמו אצבעות, גם פרקי ידיים מתרחבים מעט בחום ולקראת הערב." : "<strong>Measure the wrist you will wear it on</strong>, and twice. Like fingers, wrists swell a little in warmth and towards evening."}</p>
      <p class="g-small">${he ? "ההמלצות כאן הן הנחיות כלליות שמבוססות על מדריכי מידות מקובלים בענף, ואינן מדיניות של SILAVU. כל צמיד יושב מעט אחרת לפי עובי החוליות והסוגר." : "The allowances here are general guidance drawn from common industry size guides, not a SILAVU policy. Every bracelet sits a little differently depending on its links and clasp."}</p>
    </div>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap">
    <p class="g-k">${he ? "לפי סוג הצמיד" : "By kind of bracelet"}</p>
    <h2 class="g-h2">${he ? "כל צמיד יושב אחרת" : "Every bracelet sits differently"}</h2>
    <div class="sz-systems">
      <div><h3 class="g-h3">${he ? "שרשרת וחוליות" : "Chain and link"}</h3><p>${he ? "נוח ברוב המקרים: 1.5–2 ס״מ מעל פרק היד. חוליות עבות תופסות יותר מקום מבפנים, ולכן מוסיפים לרוב מעט יותר." : "Comfortable for most: 1.5–2 cm over the wrist. Chunky links take up more room on the inside, so they usually need a little more."}</p></div>
      <div><h3 class="g-h3">${he ? "צמיד טניס" : "Tennis bracelet"}</h3><p>${he ? "שורת אבנים נראית במיטבה כשהיא נשארת למעלה: בדרך כלל 1–1.5 ס״מ מעל פרק היד. אצבע אחת בין הצמיד לעור — וזהו." : "A line of stones looks best when it stays on top: usually 1–1.5 cm over the wrist. One finger between bracelet and skin, no more."}</p></div>
      <div><h3 class="g-h3">${he ? "צמיד קשיח וקאף" : "Bangle and cuff"}</h3><p>${he ? "בנגל צריך לעבור מעל כף היד, ולכן מודדים את כף היד המקופלת. קאף פתוח נמדד לפי פרק היד ולפי הפתח, ונכון למדוד אותו אצל צורף." : "A bangle must pass over the hand, so measure the folded hand. An open cuff depends on both wrist and opening, and is best fitted by a jeweller."}</p></div>
    </div>
    ${wristTable(he)}
    <p class="g-small sz-tnote">${he ? "המרווחים בטבלה (‎+1.0 / ‎+1.8 / ‎+2.5 ס״מ) הם ערכי אמצע מתוך הטווחים המקובלים; מותגים שונים מציעים ערכים מעט שונים. השורה המודגשת עוקבת אחר המדידה שלכם." : "The allowances in the table (+1.0 / +1.8 / +2.5 cm) are middle values from the usual ranges; different houses suggest slightly different figures. The highlighted row follows your measurement."}</p>
  </div>
</section>

<section class="g-sec">
  <div class="g-wrap">
    <p class="g-k">${he ? "שאלות" : "Questions"}</p>
    <h2 class="g-h2">${he ? "שאלות נפוצות על מידות צמיד" : "Bracelet size questions"}</h2>
    ${faqHTML(faq)}
  </div>
</section>

<div class="g-wrap">
  <div class="g-next sz-next">
    <p class="g-k">${he ? "המשך הפרק" : "Continue"}</p>
    <div class="sz-nextgrid">
      <a href="@/${he ? "he/" : ""}ring-size/"><span class="sz-label">${he ? "מידת טבעת" : "Ring size"}</span><span>${he ? "המכשיר למדידת טבעת על המסך" : "The on-screen ring instrument"}</span></a>
      <a href="@/${he ? "he/" : ""}ring-size/printable/"><span class="sz-label">${he ? "להדפסה" : "Printable"}</span><span>${he ? "סרט מדידה לפרק היד ולאצבע" : "Paper strips for wrist and finger"}</span></a>
      <a href="@/${he ? "he/" : ""}jewellery-care/"><span class="sz-label">${he ? "טיפול" : "Care"}</span><span>${he ? "שמירה על התכשיטים לאורך שנים" : "Keeping jewellery beautiful for years"}</span></a>
    </div>
    <div class="g-acts"><a class="g-btn solid" href="@@/test68/#concierge">${he ? "קביעת פגישה פרטית" : "Book a private viewing"}</a></div>
  </div>
</div>
</article>`;
  return {
    path: he ? "he/bracelet-size/" : "bracelet-size/", lang, alt: he ? "bracelet-size/" : "he/bracelet-size/", chapter: "sizing", mod: "sizing",
    title: he ? "מידת צמיד: איך מודדים את היקף פרק היד | SILAVU" : "Bracelet Size Guide: Measure Your Wrist Precisely | SILAVU",
    description: he ? "מדדו את פרק היד בהזנה או בסרגל מכויל על המסך, בחרו התאמה צמודה, נוחה או רפויה, וקבלו אורך צמיד מומלץ — לשרשרת, לצמיד טניס ולצמיד קשיח."
      : "Measure your wrist by typing it in or with a calibrated on-screen ruler, choose a snug, comfortable or loose fit and get the right bracelet length for each style.",
    crumbs: [[he ? "מידת טבעת" : "Sizing", he ? "he/ring-size/" : "ring-size/"], [he ? "מידת צמיד" : "Bracelet size", he ? "he/bracelet-size/" : "bracelet-size/"]],
    og: "models/bracelet-1400.jpg",
    schema: [{ "@context": "https://schema.org", "@type": "Article", headline: he ? "מידת צמיד: מדידת פרק היד ובחירת אורך" : "Bracelet size: measuring the wrist and choosing a length", inLanguage: lang, publisher: pub, author: pub }, howto, faqLD(faq)],
    body,
  };
}

/* ---------- PRINTABLE ---------- */
function printable(lang) {
  const he = lang === "he";
  const body = `<link rel="stylesheet" href="@/assets/sizing.css">
<article class="sz sz-printpage" data-sz="print">
<header class="g-wrap sz-hero sz-noprint">
  <p class="g-k">${he ? "פרק 01 · סטודיו המידות" : "Chapter 01 · The Size Studio"}</p>
  <h1 class="g-h1">${he ? "מודד טבעות להדפסה" : "Printable ring sizer"}</h1>
  <p class="g-lede">${he ? "שני דפים בקנה מידה אמיתי: עיגולי מידה להשוואה מול טבעת שלכם, רצועה לאצבע, רצועה לפרק היד, וקו של 50 מ״מ שמוכיח שהמדפסת לא שינתה את הגודל." : "Two sheets at true scale: sizing circles to compare with a ring you own, a finger strip, a wrist strip, and a 50 mm line that proves your printer did not change the scale."}</p>
  <div class="g-acts"><button type="button" class="g-btn solid" data-print>${he ? "הדפסה" : "Print the sizer"}</button><a class="g-btn" href="@/${he ? "he/" : ""}ring-size/#studio">${he ? "או מדדו על המסך" : "Or measure on screen"}</a></div>
</header>
<section class="g-wrap sz-printhow sz-noprint">
  <ol class="sz-steps sz-steps-4">
    <li><h2 class="g-h3">${he ? "הדפיסו ב־100%" : "Print at 100%"}</h2><p>${he ? "בחלון ההדפסה בחרו ״גודל אמיתי״ או קנה מידה 100%, ובטלו ״התאמה לדף״. נייר <bdi>A4</bdi> או <bdi>Letter</bdi>, לאורך." : "In the print dialogue choose “Actual size” or 100% scale and turn off “Fit to page”. A4 or Letter, portrait."}</p></li>
    <li><h2 class="g-h3">${he ? "בדקו את קו 50 המ״מ" : "Check the 50 mm line"}</h2><p>${he ? "הניחו סרגל על הקו שבראש הדף. אם הוא אינו 50 מ״מ בדיוק, המדפסת הקטינה או הגדילה — הדפיסו שוב. בדף השני כרטיס בנק צריך לכסות את המסגרת בדיוק." : "Lay a ruler on the line at the top. If it is not exactly 50 mm, the print was scaled; print again. On sheet two, a bank card should cover its outline exactly."}</p></li>
    <li><h2 class="g-h3">${he ? "השוו או עטפו" : "Compare or wrap"}</h2><p>${he ? "הניחו טבעת על העיגולים והתאימו לשוליים הפנימיים, או גזרו את הרצועה, עטפו את האצבע וקראו את ההיקף." : "Lay a ring on the circles and match its inner edge, or cut out the strip, wrap your finger and read the circumference."}</p></li>
    <li><h2 class="g-h3">${he ? "וודאו אצל צורף" : "Confirm with a jeweller"}</h2><p>${he ? "נייר מתכופף ומדפסות אינן מושלמות. לטבעת חשובה, מדידה מקצועית היא הצעד האחרון." : "Paper bends and printers are imperfect. For an important ring, a professional sizing is the last step."}</p></li>
  </ol>
</section>
<section class="sz-sheetwrap" aria-label="${he ? "דפי ההדפסה" : "The printable sheets"}">
  <p class="g-small sz-noprint sz-prevnote g-wrap">${he ? "תצוגה מקדימה, מוקטנת להתאמה למסך. הגודל האמיתי נקבע בהדפסה." : "Preview, scaled to fit your screen. True size applies only when printed."}</p>
  ${sheet(he)}
</section>
<div class="g-wrap sz-noprint">
  <div class="g-next sz-next">
    <div class="sz-nextgrid">
      <a href="@/${he ? "he/" : ""}ring-size/"><span class="sz-label">${he ? "מידת טבעת" : "Ring size"}</span><span>${he ? "מכשיר המדידה, טבלת ההמרה והנחיות התאמה" : "The instrument, the chart and fit guidance"}</span></a>
      <a href="@/${he ? "he/" : ""}bracelet-size/"><span class="sz-label">${he ? "מידת צמיד" : "Bracelet size"}</span><span>${he ? "מאורך פרק היד לאורך הצמיד" : "From wrist to bracelet length"}</span></a>
    </div>
    <div class="g-acts"><a class="g-btn solid" href="@@/test68/#concierge">${he ? "קביעת פגישה פרטית" : "Book a private viewing"}</a></div>
  </div>
</div>
</article>`;
  return {
    path: he ? "he/ring-size/printable/" : "ring-size/printable/", lang, alt: he ? "ring-size/printable/" : "he/ring-size/printable/", chapter: "sizing", mod: "sizing",
    title: he ? "מודד טבעות להדפסה בקנה מידה אמיתי | SILAVU" : "Printable Ring Sizer at True Scale (A4 & Letter) | SILAVU",
    description: he ? "הדפיסו מודד טבעות בקנה מידה אמיתי: עיגולי מידה, רצועה לאצבע ולפרק היד, וקו בדיקה של 50 מ״מ שמוודא שההדפסה ב־100% — מותאם לדפי A4 ו־Letter."
      : "Print a true-scale ring sizer: sizing circles, finger and wrist strips and a 50 mm check line to confirm 100% scale. Fits A4 and Letter paper, with clear steps.",
    crumbs: [[he ? "מידת טבעת" : "Ring size", he ? "he/ring-size/" : "ring-size/"], [he ? "מודד להדפסה" : "Printable sizer", he ? "he/ring-size/printable/" : "ring-size/printable/"]],
    og: "models/ring-1400.jpg",
    schema: [{ "@context": "https://schema.org", "@type": "HowTo", name: he ? "איך להדפיס ולהשתמש במודד טבעות" : "How to print and use a ring sizer", publisher: pub, inLanguage: lang,
      step: (he ? ["הדפיסו ב־100% ללא התאמה לדף.", "ודאו בסרגל שקו הבדיקה באורך 50 מ״מ.", "השוו טבעת לעיגולים או עטפו את האצבע ברצועה.", "אשרו את המידה אצל צורף לפני רכישה חשובה."]
        : ["Print at 100% with fit-to-page turned off.", "Check with a ruler that the check line is 50 mm.", "Compare a ring with the circles or wrap the strip around your finger.", "Confirm the size with a jeweller before an important purchase."]).map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) }],
    body,
  };
}

/* Hebrew: an en dash between two numbers is a bidi neutral, so "17.5–18" would read "18–17.5" in RTL; isolate ranges */
const isoRanges = (p) => { if (p.lang === "he") p.body = p.body.replace(/(?<![\w.])(\d+(?:\.\d+)?)–(\d+(?:\.\d+)?)(?![\w.])/g, '<span dir="ltr" class="sz-rng">$1–$2</span>'); return p; };
export default [ring("en"), ring("he"), bracelet("en"), bracelet("he"), printable("en"), printable("he")].map(isoRanges);
