/* SILAVU — The Jewellery Guide, chapter 05: Care. Two pages in two languages:
   jewellery-care/  — the care library (care finder, cleaning ritual, metals, stones, storage, maintenance, FAQ)
   ring-resizing/   — what resizing can and cannot do, by metal and design, with a transparent resizing check
   The rule tables below are the single source of truth: they are printed as visible tables on the page AND embedded
   as JSON for js/care.js, so the interactive answers can never drift from what the reader can check. */

const ORIGIN = "https://jonicoderx.github.io/isracard/guide01/";
const ORG = { "@type": "Organization", name: "SILAVU", url: "https://jonicoderx.github.io/isracard/" };

/* ---------------------------------------------------------------------------------------------------------------
   CARE RULES (GIA "care and cleaning" guidance per gem; GIA 4Cs "Gems and ultrasonic cleaners")
   bath:  "soak"  warm soapy water, soft brush          | "pearl"  soft cloth after wear, occasional soapy-water wipe
          "wipe"  damp cloth with mild soap, no soaking
   ultra / steam: "pro" usually safe, but not a home tool: a professional checks the setting first | "no" avoid
   heat:  true when high heat or sudden temperature change can harm the stone
   ------------------------------------------------------------------------------------------------------------- */
export const STONES = [
  { id: "none", en: "No stones, metal only", he: "ללא אבנים, מתכת בלבד", bath: "soak", ultra: "pro", steam: "pro", heat: false,
    note: { en: "Plain metal is the easiest to care for. A professional ultrasonic clean is fine for solid gold, platinum and silver; at home, soapy water does the same work.", he: "מתכת ללא אבנים היא הפשוטה ביותר לטיפול. ניקוי אולטרסוני מקצועי מתאים לזהב, לפלטינה ולכסף מלאים; בבית, מים וסבון עושים את אותה עבודה." } },
  { id: "diamond", en: "Diamond", he: "יהלום", bath: "soak", ultra: "pro", steam: "pro", heat: false,
    note: { en: "Diamonds attract grease: lotion and skin oil dull them quickly, so clean often. GIA advises against ultrasonic and steam at home because the vibration can loosen stones; professionals check the setting first.", he: "יהלום מושך שומן: קרם ושומני עור מעמעמים אותו מהר, ולכן כדאי לנקות לעתים קרובות. GIA ממליץ לא להשתמש באולטרסוני ובקיטור בבית, כי הרטט עלול לשחרר אבנים; אנשי מקצוע בודקים קודם את השיבוץ." } },
  { id: "diamond-filled", en: "Diamond, fracture-filled or coated", he: "יהלום עם מילוי סדקים או ציפוי", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "Fillings and coatings are not permanent: ultrasonic, steam and heat can damage or remove them. A grading report states whether a diamond is treated.", he: "מילוי וציפוי אינם קבועים: אולטרסוני, קיטור וחום עלולים לפגוע בהם או להסיר אותם. תעודת דירוג מציינת אם היהלום עבר טיפול." } },
  { id: "emerald", en: "Emerald", he: "אמרלד", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "Most emeralds have surface-reaching fractures filled with oil or resin. Vibration can weaken them and steam can draw the filler out; heat can extend fractures. Avoid solvents.", he: "ברוב האמרלדים יש סדקים המגיעים אל פני השטח וממולאים בשמן או בשרף. רטט עלול להחליש אותם, קיטור עלול להוציא את המילוי, וחום עלול להרחיב סדקים. הימנעו מממסים." } },
  { id: "corundum", en: "Ruby or sapphire, untreated or heated", he: "רובי או ספיר, ללא טיפול או בחימום", bath: "soak", ultra: "pro", steam: "pro", heat: false,
    note: { en: "GIA: ultrasonic and steam are usually safe for untreated, heat-treated and lattice-diffused stones. Star rubies and star sapphires are the exception: no ultrasonic.", he: "לפי GIA, אולטרסוני וקיטור בדרך כלל בטוחים לאבנים ללא טיפול, לאבנים שחוממו ולאבנים שעברו דיפוזיה. החריג: רובי וספיר כוכביים, שאין לנקות באולטרסוני." } },
  { id: "corundum-filled", en: "Ruby or sapphire, glass-filled, cavity-filled or dyed", he: "רובי או ספיר עם מילוי זכוכית, מילוי חללים או צביעה", bath: "wipe", ultra: "no", steam: "no", heat: true,
    note: { en: "GIA: clean only with a damp cloth. The lead-glass filling is so sensitive that even lemon juice can change it.", he: "לפי GIA, לנקות רק במטלית לחה. מילוי זכוכית העופרת רגיש עד כדי כך שאפילו מיץ לימון עלול לשנות אותו." } },
  { id: "pearl", en: "Pearl", he: "פנינה", bath: "pearl", ultra: "no", steam: "no", heat: true,
    note: { en: "Pearls react to acids: perfume, hairspray, cosmetics and even perspiration. Put them on last, wipe after each wear, and let a strand dry completely before wearing it again.", he: "פנינים רגישות לחומצות: בושם, ספריי לשיער, איפור ואפילו זיעה. ענדו אותן אחרונות, נגבו אחרי כל ענידה, ותנו למחרוזת להתייבש לגמרי לפני שעונדים שוב." } },
  { id: "opal", en: "Opal, solid", he: "אופל מלא", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "GIA: warm, soapy water is the only safe way to clean opal. Strong light, high heat and sudden temperature changes can cause fine cracks (crazing).", he: "לפי GIA, מים פושרים וסבון הם הדרך הבטוחה היחידה לנקות אופל. אור חזק, חום גבוה ושינויי טמפרטורה חדים עלולים לגרום לסדקים דקים." } },
  { id: "opal-assembled", en: "Opal doublet or triplet", he: "אופל דאבלט או טריפלט", bath: "wipe", ultra: "no", steam: "no", heat: true,
    note: { en: "Assembled opals are thin layers bonded with adhesive. Long immersion can cloud or loosen the bond, so wipe rather than soak.", he: "אופל מורכב עשוי שכבות דקות מודבקות. השריה ממושכת עלולה לעכור את ההדבקה או להפריד אותה, ולכן מנגבים ולא משרים." } },
  { id: "tanzanite", en: "Tanzanite", he: "טנזנייט", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "GIA: ultrasonic and steam are never recommended for tanzanite. Avoid very high heat, sudden temperature changes and hard knocks.", he: "לפי GIA, אין להשתמש באולטרסוני או בקיטור לטנזנייט. הימנעו מחום גבוה, משינויי טמפרטורה חדים וממכות." } },
  { id: "topaz", en: "Topaz", he: "טופז", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "High heat or sudden temperature changes can cause breaks. Coated topaz needs extra care: abrasive cleaners and buffing remove the coating.", he: "חום גבוה או שינויי טמפרטורה חדים עלולים לגרום לשבר. טופז מצופה דורש זהירות נוספת: חומרים שוחקים והברקה מסירים את הציפוי." } },
  { id: "turquoise", en: "Turquoise", he: "טורקיז", bath: "soak", ultra: "no", steam: "no", heat: true,
    note: { en: "Turquoise is porous and can be discoloured by chemicals, cosmetics, skin oils and perspiration. Heat or solvents can damage treated surfaces. Keep the soak brief.", he: "טורקיז נקבובי ועלול להחליף צבע ממגע בכימיקלים, באיפור, בשומני עור ובזיעה. חום או ממסים עלולים לפגוע במשטחים מטופלים. השריה קצרה בלבד." } },
  { id: "aquamarine", en: "Aquamarine", he: "אקוומרין", bath: "soak", ultra: "pro", steam: "pro", heat: true,
    note: { en: "GIA: ultrasonic and steam are usually safe unless the stone has liquid inclusions or fractures, which only a professional can judge. Rare fracture-filled stones: soapy water only.", he: "לפי GIA, אולטרסוני וקיטור בדרך כלל בטוחים, אלא אם יש באבן תכלילים נוזליים או סדקים, ורק איש מקצוע יכול לקבוע זאת. אבנים נדירות עם מילוי סדקים: מים וסבון בלבד." } },
  { id: "unknown", en: "Not sure of the stone or its treatment", he: "לא בטוחים מהי האבן או אם עברה טיפול", bath: "wipe", ultra: "no", steam: "no", heat: true,
    note: { en: "When in doubt, GIA's advice is to avoid ultrasonic cleaning. Treat the piece as the most delicate stone it could be until a jeweller identifies it.", he: "כשיש ספק, GIA ממליץ להימנע מניקוי אולטרסוני. התייחסו לתכשיט כאל האבן העדינה ביותר שהוא עשוי להיות, עד שצורף יזהה אותה." } },
];

export const METALS = [
  { id: "yellow", en: "Yellow gold", he: "זהב צהוב",
    note: { en: "Solid gold tolerates warm soapy water well. Chlorine bleach can pit and damage gold alloys: take pieces off before pools, hot tubs and cleaning with bleach. Buff with a soft jewellery cloth.", he: "זהב מלא עומד היטב במים פושרים עם סבון. אקונומיקה עלולה לחרור ולפגוע בסגסוגות זהב: הסירו תכשיטים לפני בריכה, ג׳קוזי וניקיון עם כלור. הבריקו במטלית רכה לתכשיטים." } },
  { id: "white", en: "White gold", he: "זהב לבן",
    note: { en: "White gold is usually plated with rhodium for its bright white colour. The plating wears where the piece rubs, and the warmer alloy shows through; a jeweller can re-plate it. Avoid abrasive polishes and toothpaste, and chlorine.", he: "זהב לבן מצופה בדרך כלל ברודיום, שמעניק לו את הלובן הבוהק. הציפוי נשחק במקומות שמתחככים, והגוון החם של הסגסוגת נחשף; צורף יכול לצפות מחדש. הימנעו מחומרי הברקה שוחקים, ממשחת שיניים ומכלור." } },
  { id: "rose", en: "Rose gold", he: "זהב אדום",
    note: { en: "Rose gold owes its colour to copper in the alloy, not to a coating, so the colour does not wear off. The copper makes it react to chlorine and harsh chemicals, which can discolour it.", he: "הגוון של זהב אדום מגיע מהנחושת שבסגסוגת ולא מציפוי, ולכן הוא לא נשחק. הנחושת היא גם הסיבה שהוא מגיב לכלור ולכימיקלים חזקים, שעלולים להכתים אותו." } },
  { id: "platinum", en: "Platinum", he: "פלטינה",
    note: { en: "Platinum develops a soft satin patina as fine scratches build up; the metal moves rather than wearing away. Some love the patina; a jeweller can polish it back to a high shine.", he: "על פלטינה נוצרת עם הזמן פטינה סאטינית רכה משריטות זעירות; המתכת נדחקת הצידה ולא נשחקת. יש מי שאוהבים את הפטינה, וצורף יכול להחזיר את הברק המלא בליטוש." } },
  { id: "silver", en: "Sterling silver", he: "כסף סטרלינג",
    note: { en: "Silver tarnishes as it reacts with sulphur in the air. Store it in an anti-tarnish bag or cloth and use a silver cloth. Avoid liquid silver dips on gem-set pieces: they are harsh on porous and treated stones.", he: "כסף מתכהה בתגובה לגופרית שבאוויר. שמרו אותו בשקית או בבד נגד השחרה, והבריקו במטלית לכסף. הימנעו מטבילה בנוזלי ניקוי לכסף בתכשיטים משובצים: הם קשים לאבנים נקבוביות ומטופלות." } },
];

/* RESIZING RULES (Jewelers Mutual, "How to resize a ring"; trade practice). level: 0 usually straightforward,
   1 possible with care, 2 needs a specialist's assessment, 3 usually not resizable in the usual way */
export const RZ_METALS = [
  { id: "gold", en: "Yellow or rose gold", he: "זהב צהוב או אדום", level: 0,
    note: { en: "Gold is cut, joined and re-finished routinely; a well-made join should be invisible.", he: "זהב נחתך, מולחם ומלוטש באופן שגרתי; חיבור עשוי היטב אמור להיות בלתי נראה." } },
  { id: "white", en: "White gold", he: "זהב לבן", level: 0,
    note: { en: "Resizes like any gold, then usually needs fresh rhodium plating so the join and the band match.", he: "מוגדל ומוקטן כמו כל זהב, ובדרך כלל צריך אחר כך ציפוי רודיום חדש כדי שהחיבור והטבעת יתאימו בגוון." } },
  { id: "platinum", en: "Platinum", he: "פלטינה", level: 1,
    note: { en: "Very resizable, but it melts at a far higher temperature than gold and needs platinum-specific tools and skill.", he: "ניתנת לשינוי מידה בהחלט, אבל נמסה בטמפרטורה גבוהה בהרבה מזהב ודורשת כלים ומיומנות ייעודיים לפלטינה." } },
  { id: "silver", en: "Sterling silver", he: "כסף סטרלינג", level: 0,
    note: { en: "Silver resizes readily; it is softer, so thin bands can lose shape if stretched.", he: "כסף ניתן לשינוי מידה בקלות; הוא רך יותר, ולכן טבעת דקה עלולה לאבד צורה אם מותחים אותה." } },
  { id: "hard", en: "Titanium, tungsten, cobalt, stainless steel or ceramic", he: "טיטניום, טונגסטן, קובלט, פלדת אל־חלד או קרמיקה", level: 3,
    note: { en: "These cannot be cut and soldered like precious metals; the usual answer is a new ring in the right size.", he: "אי אפשר לחתוך ולהלחים אותם כמו מתכות יקרות; הפתרון המקובל הוא טבעת חדשה במידה הנכונה." } },
  { id: "plated", en: "Gold-plated or vermeil", he: "ציפוי זהב או ורמייל", level: 3,
    note: { en: "Cutting and heating breaks the plating over the base metal; most jewellers decline to resize plated rings.", he: "חיתוך וחימום פוגעים בציפוי שמעל מתכת הבסיס; רוב הצורפים לא משנים מידה לטבעות מצופות." } },
];
export const RZ_DESIGNS = [
  { id: "plain", en: "Plain band", he: "טבעת חלקה", level: 0,
    note: { en: "The simplest case. A plain band can sometimes be stretched by about half a size without cutting.", he: "המקרה הפשוט ביותר. טבעת חלקה אפשר לעתים למתוח בכחצי מידה בלי לחתוך." } },
  { id: "solitaire", en: "Solitaire or stones on top only", he: "סוליטר או אבנים בחלק העליון בלבד", level: 0,
    note: { en: "The work happens at the base of the shank, away from the stones. Heat-sensitive stones may be protected or removed first, and the setting is checked afterwards.", he: "העבודה נעשית בתחתית הטבעת, הרחק מהאבנים. אבנים רגישות לחום מוגנות או מוסרות קודם, והשיבוץ נבדק בסוף." } },
  { id: "pave", en: "Pavé or channel-set shoulders", he: "פאווה או שיבוץ תעלה בכתפיים", level: 1,
    note: { en: "Reshaping the band flexes the settings, so small stones near the work can loosen; the change is usually kept small and every stone re-checked.", he: "עיצוב מחדש של הטבעת מכופף את השיבוצים, ולכן אבנים קטנות סמוך לאזור העבודה עלולות להשתחרר; בדרך כלל מסתפקים בשינוי קטן ובודקים כל אבן." } },
  { id: "half", en: "Half eternity band", he: "טבעת חצי איטרניטי", level: 1,
    note: { en: "Usually resizable within a small range, because the lower half is plain metal.", he: "בדרך כלל ניתן לשנות מידה בטווח קטן, כי החצי התחתון הוא מתכת חלקה." } },
  { id: "full", en: "Full eternity band", he: "טבעת איטרניטי מלאה", level: 3,
    note: { en: "Stones run all the way round, so there is no plain metal to cut or add to. Options are usually a remake in the new size, or an inner sizing fitting for a slightly large ring.", he: "האבנים מקיפות את כל הטבעת, כך שאין מתכת חלקה לחתוך או להוסיף לה. האפשרויות הן בדרך כלל ייצור מחדש במידה החדשה, או התקן הקטנה פנימי לטבעת גדולה מעט." } },
  { id: "tension", en: "Tension setting", he: "שיבוץ במתח", level: 3,
    note: { en: "The band's own spring holds the stone. Cutting or reshaping it changes that grip, so tension rings are generally not resized; ask the maker.", he: "קפיץ הטבעת עצמה הוא שמחזיק את האבן. חיתוך או עיצוב מחדש משנים את האחיזה, ולכן בדרך כלל לא משנים מידה לטבעות מתח; כדאי לפנות ליצרן." } },
  { id: "pattern", en: "Engraved or patterned all the way round", he: "חריטה או דוגמה לכל היקף הטבעת", level: 2,
    note: { en: "Possible, but the pattern is interrupted at the join and may need re-engraving; inside engraving can lose letters.", he: "אפשרי, אבל הדוגמה נקטעת בנקודת החיבור ועשויה לדרוש חריטה מחדש; חריטה פנימית עלולה לאבד אותיות." } },
];
// how far: in US sizes (1 US size ≈ 0.8 mm of inside diameter, ≈ 2.5 mm of circumference)
export const RZ_STEPS = [
  { id: "0.5", en: "½ size", he: "חצי מידה", v: 0.5 },
  { id: "1", en: "1 size", he: "מידה אחת", v: 1 },
  { id: "1.5", en: "1½ sizes", he: "מידה וחצי", v: 1.5 },
  { id: "2", en: "2 sizes", he: "שתי מידות", v: 2 },
  { id: "3", en: "3 sizes or more", he: "שלוש מידות ומעלה", v: 3 },
];

// Hebrew text isolates Latin acronyms with <bdi>; strip() removes markup again for JSON-LD
const BDI = (s) => s.replace(/\bGIA\b/g, "<bdi>GIA</bdi>");
const T = (lang) => (en, he) => (lang === "he" ? BDI(he) : en);
const strip = (s) => String(s).replace(/<[^>]+>/g, "");
for (const a of [STONES, METALS]) for (const o of a) o.note.he = BDI(o.note.he);
const arrow = `<svg class="g-arrow" viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h19M14 1l5 4-5 4"/></svg>`;

function bathWord(b, t) {
  return { soak: t("Warm soapy water, soft brush", "מים פושרים וסבון, מברשת רכה"), wipe: t("Damp cloth only, no soaking", "מטלית לחה בלבד, ללא השריה"), pearl: t("Soft cloth; occasional soapy wipe", "מטלית רכה; ניגוב בסבון מדי פעם") }[b];
}
function machWord(m, t) { return m === "pro" ? t("Professional only", "רק אצל איש מקצוע") : t("Avoid", "להימנע"); }

/* a fine chain for the storage drawing: oval links laid along a cubic curve, alternately face-on and edge-on */
function chain(p, n) {
  const at = (t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
  let out = "";
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = at(Math.max(0, t - 0.01)), b = at(Math.min(1, t + 0.01)), c = at(t), ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    out += `<ellipse class="lk" cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" rx="5.2" ry="${i % 2 ? 1.2 : 3}" transform="rotate(${ang.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})"/>`;
  }
  return out;
}

/* ------------------------------------------------------------------------------------------------ the care library */
function careBody(lang) {
  const t = T(lang), he = lang === "he", P = he ? "he/" : "";
  const L = (o) => (he ? o.he : o.en);
  const stoneRows = STONES.filter((s) => s.id !== "none").map((s) => `<tr><th scope="row">${L(s)}</th><td data-l="${t("Wash", "רחצה")}">${bathWord(s.bath, t)}</td><td data-l="${t("Ultrasonic", "אולטרסוני")}" class="${s.ultra}">${machWord(s.ultra, t)}</td><td data-l="${t("Steam", "קיטור")}" class="${s.steam}">${machWord(s.steam, t)}</td><td data-l="${t("Heat", "חום")}">${s.heat ? t("Sensitive", "רגישה") : t("Tolerant", "עמידה")}</td></tr>`).join("");
  const metalRows = METALS.map((m) => `<tr><th scope="row">${L(m)}</th><td class="wrap" data-l="">${L(m.note)}</td></tr>`).join("");
  const opt = (arr, name, def) => arr.map((o) => `<label class="cf-opt"><input type="radio" name="${name}" value="${o.id}"${o.id === def ? " checked" : ""}><span>${L(o)}</span></label>`).join("");
  const data = { stones: STONES, metals: METALS };

  const steps = [
    [t("Prepare a warm bath", "מכינים אמבט פושר"), t("Fill a bowl with warm, never hot, water and add a few drops of mild washing-up liquid. Use a bowl, not the sink: a ring dropped near a drain is easily lost.", "ממלאים קערה במים פושרים, לא חמים, ומוסיפים כמה טיפות של סבון כלים עדין. עובדים בקערה ולא בכיור: טבעת שנשמטה ליד פתח ניקוז הולכת לאיבוד בקלות.")],
    [t("Let it soak", "משרים"), t("Leave the piece for a few minutes to loosen lotion and skin oil. Skip this step for pearls, assembled opals and filled stones: they are wiped, never soaked.", "משאירים את התכשיט כמה דקות, כדי לרכך שאריות קרם ושומני עור. מדלגים על השלב לפנינים, לאופל מורכב ולאבנים עם מילוי: אותם מנגבים ולא משרים.")],
    [t("Brush, gently", "מברישים בעדינות"), t("Use a very soft brush, such as a baby toothbrush, behind and under the stones, where most of the dullness hides. No toothpaste, no powders.", "מברשת רכה מאוד, למשל מברשת שיניים לתינוקות, מאחורי האבנים ומתחתן, במקום שבו מסתתרת רוב העמימות. בלי משחת שיניים ובלי אבקות.")],
    [t("Rinse clean", "שוטפים"), t("Rinse in a second bowl of clean warm water, so no soap film is left on the stones.", "שוטפים בקערה שנייה של מים פושרים נקיים, כדי שלא תישאר על האבנים שכבת סבון.")],
    [t("Pat dry", "מייבשים"), t("Pat dry with a soft, lint-free cloth and let the piece air-dry fully before you put it away. Pearl strands dry flat, never hung.", "סופגים במטלית רכה שאינה משאירה סיבים, ונותנים לתכשיט להתייבש לגמרי באוויר לפני שמאחסנים. מחרוזת פנינים מתייבשת שטוחה, לא תלויה.")],
    [t("Look closely", "מתבוננים מקרוב"), t("Hold the piece to your ear and tap it gently: a rattle means a loose stone. Look for bent or flattened prongs and test the clasp. Anything doubtful goes to a jeweller before you wear it again.", "מקרבים את התכשיט לאוזן ומקישים קלות: רעש קישקוש מעיד על אבן רופפת. מחפשים שיניים כפופות או שחוקות ובודקים את הסוגר. כל ספק עובר לצורף לפני הענידה הבאה.")],
  ];

  const storage = [
    ["rings", t("Rings, each in its own slot", "טבעות, כל אחת בחריץ משלה"), t("Diamond is the hardest natural material and scratches other diamonds, gems and metal. Keep set rings apart from each other, in soft-lined slots.", "יהלום הוא החומר הטבעי הקשה ביותר, והוא שורט יהלומים אחרים, אבני חן ומתכת. שמרו טבעות משובצות בנפרד זו מזו, בחריצים מרופדים.")],
    ["chains", t("Chains laid flat, clasp fastened", "שרשראות שטוחות, סוגר סגור"), t("A fastened clasp stops fine chains from knotting. Lay them flat or hang them singly; never pile them together.", "סוגר סגור מונע משרשראות דקות להסתבך. הניחו אותן שטוחות או תלו כל אחת לחוד; לעולם לא בערמה.")],
    ["pearls", t("Pearls flat, in a soft pouch", "פנינים שטוחות, בכיס רך"), t("Store pearls flat so the silk does not stretch, away from harder pieces, and never in a sealed plastic bag: they need a little air.", "שמרו פנינים שטוחות כדי שחוט המשי לא יימתח, הרחק מתכשיטים קשים יותר, ולא בשקית ניילון אטומה: הן צריכות מעט אוויר.")],
    ["diamonds", t("Diamond pieces apart", "תכשיטי יהלום בנפרד"), t("Earrings and pendants with diamonds each get a compartment of their own, so stones never touch.", "עגילים ותליונים עם יהלומים מקבלים כל אחד תא משלו, כך שהאבנים לעולם לא נוגעות זו בזו.")],
    ["silver", t("Silver in anti-tarnish cloth", "כסף בבד נגד השחרה"), t("Silver keeps its colour far longer in an anti-tarnish bag or cloth, away from rubber bands and wool, which contain sulphur.", "כסף שומר על צבעו זמן רב יותר בשקית או בבד נגד השחרה, הרחק מגומיות ומצמר, שמכילים גופרית.")],
  ];

  const faq = [
    [t("Can I clean my jewellery with toothpaste?", "אפשר לנקות תכשיטים במשחת שיניים?"), t("No. Toothpaste is an abrasive: it leaves fine scratches on gold and platinum, wears rhodium plating from white gold and can dull softer stones. Warm water, a drop of mild soap and a soft brush do the job without harm.", "לא. משחת שיניים היא חומר שוחק: היא משאירה שריטות עדינות בזהב ובפלטינה, שוחקת את ציפוי הרודיום של זהב לבן ועלולה לעמעם אבנים רכות. מים פושרים, טיפת סבון עדין ומברשת רכה עושים את העבודה בלי נזק.")],
    [t("Is an ultrasonic cleaner safe for a diamond ring?", "האם מנקה אולטרסוני בטוח לטבעת יהלום?"), t("For an untreated diamond in a sound setting, ultrasonic cleaning is usually safe, which is why jewellers use it. GIA still advises against it at home: the vibration can loosen stones, and professionals check every setting before and after. Fracture-filled or coated diamonds should never go into one.", "ליהלום ללא טיפול בשיבוץ תקין, ניקוי אולטרסוני בדרך כלל בטוח, ולכן צורפים משתמשים בו. ובכל זאת GIA ממליץ לא לעשות זאת בבית: הרטט עלול לשחרר אבנים, ואנשי מקצוע בודקים כל שיבוץ לפני הניקוי ואחריו. יהלום עם מילוי סדקים או ציפוי אסור להכניס למכשיר כזה.")],
    [t("Can I wear my rings in the pool or the sea?", "אפשר להיכנס עם טבעות לבריכה או לים?"), t("It is wiser not to. Chlorine can pit and discolour gold alloys over time, and cold water shrinks fingers, so rings slip off more easily. Sand and salt are also abrasive. Take pieces off before swimming.", "עדיף שלא. כלור עלול לחרור ולהכתים סגסוגות זהב לאורך זמן, ובמים קרים האצבעות מתכווצות וטבעות נשמטות בקלות רבה יותר. גם חול ומלח שוחקים. הסירו תכשיטים לפני שחייה.")],
    [t("Why does my white gold ring look yellowish?", "למה טבעת הזהב הלבן שלי נראית צהבהבה?"), t("White gold is usually plated with rhodium, a bright white metal. The plating gradually wears where the ring rubs, revealing the warmer white-gold alloy beneath. Nothing is wrong with the gold: a jeweller can re-plate it. How long plating lasts varies widely, from months to several years, with wear and skin chemistry.", "זהב לבן מצופה בדרך כלל ברודיום, מתכת לבנה ובוהקת. הציפוי נשחק בהדרגה במקומות שהטבעת מתחככת, וחושף את הגוון החם יותר של סגסוגת הזהב הלבן שמתחת. אין בעיה בזהב עצמו: צורף יכול לצפות אותו מחדש. משך החיים של הציפוי משתנה מאוד, מחודשים ועד כמה שנים, לפי השחיקה וכימיית העור.")],
    [t("How often should settings be checked?", "באיזו תדירות כדאי לבדוק את השיבוצים?"), t("GIA's general guidance is about every six months for pieces you wear often, such as an engagement ring or a daily bracelet, and sooner after any knock. Prongs wear down slowly and invisibly; a check costs little compared with a lost stone.", "ההנחיה הכללית של GIA היא בערך פעם בחצי שנה לתכשיטים שעונדים הרבה, כמו טבעת אירוסין או צמיד יומיומי, ומוקדם יותר אחרי כל מכה. השיניים נשחקות לאט ובאופן בלתי נראה; בדיקה עולה מעט לעומת אבן שאבדה.")],
    [t("Should I take my rings off to sleep or exercise?", "כדאי להוריד טבעות לשינה או לאימון?"), t("Yes, ideally. Gripping weights or equipment presses the band out of round and strains prongs, and in sleep rings catch on fabric. A dish by the bed or the basin, away from the drain, makes it a habit.", "כן, רצוי. אחיזה במשקולות ובמכשירים מעוותת את עיגול הטבעת ומעמיסה על השיניים, ובשינה טבעות נתפסות בבדים. צלוחית ליד המיטה או הכיור, הרחק מהניקוז, הופכת את זה להרגל.")],
  ];

  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: strip(t("Jewellery care: cleaning, storage and maintenance by metal and gemstone", "טיפול בתכשיטים: ניקוי, אחסון ותחזוקה לפי מתכת ואבן חן")), inLanguage: lang, url: ORIGIN + P + "jewellery-care/", image: "https://jonicoderx.github.io/isracard/noir42/05-atelier-1120.webp", author: ORG, publisher: ORG },
    { "@context": "https://schema.org", "@type": "HowTo", name: t("How to clean fine jewellery at home", "איך לנקות תכשיטים יקרים בבית"), inLanguage: lang, totalTime: "PT15M",
      supply: [t("Mild washing-up liquid", "סבון כלים עדין"), t("Two bowls of warm water", "שתי קערות מים פושרים"), t("Lint-free cloth", "מטלית שאינה משאירה סיבים")].map((n) => ({ "@type": "HowToSupply", name: n })),
      tool: [{ "@type": "HowToTool", name: t("Very soft brush", "מברשת רכה מאוד") }],
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: strip(s[0]), text: strip(s[1]), url: ORIGIN + P + "jewellery-care/#step-" + (i + 1) })) },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: faq.map((q) => ({ "@type": "Question", name: strip(q[0]), acceptedAnswer: { "@type": "Answer", text: strip(q[1]) } })) },
  ];

  const body = `<link rel="stylesheet" href="@/assets/care.css">
<article class="cr" data-page="care">
<script type="application/json" id="cr-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>

<header class="cr-hero g-wrap">
  <div class="cr-hero-t">
    <p class="g-k">${t("Chapter 05 · Care", "פרק 05 · טיפול")}</p>
    <h1 class="g-h1">${t("Jewellery care,<br>by metal and by stone", "טיפול בתכשיטים,<br>לפי מתכת ולפי אבן")}</h1>
    <p class="g-lede"><strong>${t("The short answer:", "התשובה הקצרה:")}</strong> ${t("almost every fine piece can be cleaned with warm water, a drop of mild soap and a very soft brush. What changes from piece to piece is what to avoid: ultrasonic and steam cleaners for filled, oiled, porous or organic gems; chlorine for gold; abrasives for plated white gold. The finder below gives the exact answer for your piece.", "כמעט כל תכשיט יקר אפשר לנקות במים פושרים, טיפת סבון עדין ומברשת רכה מאוד. מה שמשתנה מתכשיט לתכשיט הוא ממה להימנע: מנקה אולטרסוני וקיטור לאבנים ממולאות, משומנות, נקבוביות או אורגניות; כלור לזהב; חומרים שוחקים לזהב לבן מצופה. הכלי שלמטה נותן תשובה מדויקת לתכשיט שלכם.")}</p>
    <nav class="cr-toc" aria-label="${t("On this page", "בעמוד הזה")}">
      <a href="#finder">${t("Care finder", "מאתר הטיפול")}</a><a href="#ritual">${t("The cleaning ritual", "טקס הניקוי")}</a><a href="#by-stone">${t("By gemstone", "לפי אבן")}</a><a href="#by-metal">${t("By metal", "לפי מתכת")}</a><a href="#storage">${t("Storage", "אחסון")}</a><a href="#maintenance">${t("Repairs & inspections", "תיקונים ובדיקות")}</a><a href="@/${P}ring-resizing/">${t("Ring resizing", "שינוי מידת טבעת")}</a>
    </nav>
  </div>
  <figure class="cr-hero-f">
    <img src="@@/noir42/05-atelier-1120.webp" srcset="@@/noir42/05-atelier-640.webp 640w, @@/noir42/05-atelier-1120.webp 1120w" sizes="(min-width: 900px) 40vw, 100vw" width="1120" height="1400" alt="${t("A jeweller's bench seen from above: a loupe, tweezers, a pencil sketch of a diamond-set SILAVU bracelet and a dish of loose diamonds", "שולחן עבודה של צורף במבט מלמעלה: לופה, פינצטה, סקיצה בעיפרון של צמיד SILAVU משובץ יהלומים וצלוחית יהלומים")}" fetchpriority="high">
  </figure>
</header>

<section class="g-sec cr-finder" id="finder" aria-labelledby="cf-h">
  <div class="g-wrap">
    <div class="cf-head">
      <p class="g-k">${t("The care finder", "מאתר הטיפול")}</p>
      <h2 class="g-h2" id="cf-h">${t("Choose the metal and the stone.", "בחרו מתכת ואבן.")}</h2>
      <p class="g-prose">${t("The answer is computed from the two rule tables further down this page, drawn from GIA's care guidance for each gem. A piece with several kinds of stone follows the most delicate one.", "התשובה מחושבת משתי טבלאות הכללים שבהמשך העמוד, המבוססות על הנחיות הטיפול של GIA לכל אבן. תכשיט עם כמה סוגי אבנים מטופל לפי העדינה שבהן.")}</p>
    </div>
    <form class="cf" id="cf" onsubmit="return false">
      <fieldset class="cf-set"><legend>${t("Metal", "מתכת")}</legend><div class="cf-opts">${opt(METALS, "cf-metal", "white")}</div></fieldset>
      <fieldset class="cf-set"><legend>${t("Stone", "אבן")}</legend><div class="cf-opts cf-stones">${opt(STONES, "cf-stone", "diamond")}</div></fieldset>
      <div class="cf-out" aria-live="polite" id="cf-out">
        <p class="cf-for" id="cf-for"></p>
        <dl class="cf-verdict">
          <div><dt>${t("Wash", "רחצה")}</dt><dd id="cf-bath"></dd></div>
          <div><dt>${t("Ultrasonic", "אולטרסוני")}</dt><dd id="cf-ultra"></dd></div>
          <div><dt>${t("Steam", "קיטור")}</dt><dd id="cf-steam"></dd></div>
          <div><dt>${t("Heat & sudden temperature change", "חום ושינויי טמפרטורה")}</dt><dd id="cf-heat"></dd></div>
        </dl>
        <h3 class="g-h3">${t("Your method", "השיטה שלכם")}</h3>
        <ol class="cf-steps" id="cf-steps"></ol>
        <h3 class="g-h3">${t("Cautions", "אזהרות")}</h3>
        <ul class="cf-notes" id="cf-notes"></ul>
      </div>
    </form>
    <noscript><p class="g-small">${t("The finder needs JavaScript; the full rule tables below give the same answers.", "המאתר דורש JavaScript; טבלאות הכללים המלאות שלמטה נותנות את אותן תשובות.")}</p></noscript>
  </div>
</section>

<section class="g-sec cr-ritual" id="ritual" aria-labelledby="rt-h">
  <div class="g-wrap rt">
    <div class="rt-intro">
      <p class="g-k">${t("The cleaning ritual", "טקס הניקוי")}</p>
      <h2 class="g-h2" id="rt-h">${t("Six calm steps, about fifteen minutes.", "שישה צעדים רגועים, כרבע שעה.")}</h2>
      <p class="g-prose">${t("For solid gold, platinum and silver set with diamonds, rubies, sapphires and most other durable gems. Check the finder first for pearls, opals, emeralds and treated stones.", "לזהב, פלטינה וכסף מלאים, משובצים ביהלומים, ברובי, בספיר וברוב אבני החן העמידות. לפנינים, לאופל, לאמרלד ולאבנים מטופלות, בדקו קודם במאתר.")}</p>
    </div>
    <div class="rt-stage" aria-hidden="true">
      <svg class="rt-svg" viewBox="0 0 400 300" data-s="1">
        <g class="rt-cloth"><path d="M70 236c40-10 80 6 130 0s90-12 130 0l-6 26c-40-10-84 4-126 2s-80-10-122 0z"/><path class="f" d="M92 244c34-6 70 6 108 2M210 246c36-4 70-10 104-2"/></g>
        <g class="rt-bowl"><path d="M96 170h208c-6 52-46 82-104 82S102 222 96 170z"/><path class="w" d="M108 184c30 8 60-6 92 0s64 8 92 0"/><path class="w f" d="M128 204c24 6 48-4 72 0s44 6 64 0"/></g>
        <g class="rt-drop"><path d="M200 60c10 16 16 24 16 32a16 16 0 0 1-32 0c0-8 6-16 16-32z"/></g>
        <g class="rt-rinse"><path d="M168 40v24M200 30v34M232 40v24M184 74v14M216 74v14"/></g>
        <g class="rt-ring"><g class="rt-ring-i"><ellipse cx="0" cy="0" rx="34" ry="34"/><ellipse class="f" cx="0" cy="0" rx="28" ry="28"/><path class="st" d="M-14 -34l6-12h16l6 12-14 10z"/><path class="f" d="M-8 -46l8 22 8-22M-14 -34h28"/></g></g>
        <g class="rt-brush"><path d="M246 120l92-46"/><path d="M228 118l22-12 8 14-22 12z"/><path class="f" d="M232 128l-6 8M238 125l-6 8M244 122l-6 8M250 119l-6 8"/></g>
        <g class="rt-loupe"><circle cx="246" cy="128" r="40"/><circle class="f" cx="246" cy="128" r="34"/><path d="M276 156l46 46"/></g>
      </svg>
      <p class="rt-count g-num"><span id="rt-n">1</span> / 6</p>
    </div>
    <ol class="rt-steps" id="rt-steps">
      ${steps.map((s, i) => `<li id="step-${i + 1}" data-i="${i + 1}"><button type="button" class="rt-b" aria-controls="rt-steps"><span class="rt-i g-num">${String(i + 1).padStart(2, "0")}</span><span class="rt-name">${s[0]}</span></button><p>${s[1]}</p></li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="g-sec" id="by-stone" aria-labelledby="bs-h">
  <div class="g-wrap">
    <p class="g-k">${t("By gemstone", "לפי אבן חן")}</p>
    <h2 class="g-h2" id="bs-h">${t("What each stone tolerates", "במה כל אבן עומדת")}</h2>
    <div class="g-prose">
      <p>${t("Hardness is only half the story. A diamond resists scratching better than anything, yet a fracture-filled diamond can be spoiled by the steam a solid one shrugs off. What matters for cleaning is <strong>treatment, porosity and inclusions</strong>: oils and resins in emeralds, glass in some rubies, the layered nacre of pearls, the water held inside opal.", "קשיות היא רק חצי מהסיפור. יהלום עמיד בפני שריטות יותר מכל חומר אחר, ובכל זאת יהלום עם מילוי סדקים עלול להיפגע מקיטור שיהלום ללא טיפול לא מרגיש בו. מה שקובע בניקוי הוא <strong>טיפולים, נקבוביות ותכלילים</strong>: שמן ושרף באמרלד, זכוכית בחלק מאבני הרובי, שכבות הנקר בפנינה, המים שבתוך האופל.")}</p>
      <p>${t("The rule table the finder uses, in full. &ldquo;Professional only&rdquo; means the method is usually safe for the stone, but best left to a jeweller who checks the setting before and after; GIA does not recommend these machines for home use.", "טבלת הכללים המלאה שבה משתמש המאתר. ״רק אצל איש מקצוע״ פירושו שהשיטה בדרך כלל בטוחה לאבן, אבל עדיף להשאיר אותה לצורף שבודק את השיבוץ לפני ואחרי; GIA לא ממליץ על המכשירים האלה לשימוש ביתי.")}</p>
    </div>
    <div class="g-table-wrap cr-tw"><table class="g-table cr-table" id="cr-stones">
      <caption class="g-small">${t("Cleaning rules by gemstone, after GIA", "כללי ניקוי לפי אבן חן, על פי GIA")}</caption>
      <thead><tr><th scope="col">${t("Stone", "אבן")}</th><th scope="col">${t("Wash", "רחצה")}</th><th scope="col">${t("Ultrasonic", "אולטרסוני")}</th><th scope="col">${t("Steam", "קיטור")}</th><th scope="col">${t("Heat", "חום")}</th></tr></thead>
      <tbody>${stoneRows}</tbody></table></div>
    <div class="cr-gems">
      <figure class="cr-plate"><img src="@@/img/blush-macro-900.jpg" srcset="@@/img/blush-macro-640.jpg 640w, @@/img/blush-macro-900.jpg 900w" sizes="(min-width: 900px) 30vw, 80vw" width="900" height="900" loading="lazy" decoding="async" alt="${t("Close-up of a rose-gold eternity band set all the way round with pink emerald-cut stones in claw settings", "תקריב של טבעת איטרניטי מזהב אדום, משובצת לכל היקפה באבנים ורודות בחיתוך אמרלד בשיבוץ שיניים")}"><figcaption class="g-small">${t("Coloured stones in claw settings: soap and a soft brush reach under every stone.", "אבנים צבעוניות בשיבוץ שיניים: סבון ומברשת רכה מגיעים אל מתחת לכל אבן.")}</figcaption></figure>
      <div class="cr-gem-notes">
        <h3 class="g-h3">${t("Diamond", "יהלום")}</h3><p>${t("Tough to scratch but easy to dull: diamonds attract grease, so a weekly soak keeps their light. A sharp blow on a thin edge can still chip one.", "קשה לשרוט, קל לעמעם: יהלום מושך שומן, ולכן השריה שבועית שומרת על הברק. מכה חדה בשוליים דקים עדיין יכולה לסדוק אותו.")}</p>
        <h3 class="g-h3">${t("Emerald", "אמרלד")}</h3><p>${t("Warm soapy water and gentle scrubbing only. Most emeralds are filled with oil or resin, so keep them away from ultrasonic, steam, heat and solvents. Over years, a filler can be refreshed by a specialist.", "רק מים פושרים, סבון וקרצוף עדין. רוב האמרלדים ממולאים בשמן או בשרף, ולכן הרחיקו אותם מאולטרסוני, מקיטור, מחום וממסים. לאורך השנים מומחה יכול לחדש את המילוי.")}</p>
        <h3 class="g-h3">${t("Pearl and opal", "פנינה ואופל")}</h3><p>${t("Pearls are organic; opal holds water within its structure. Neither goes near a machine. Pearls are wiped after wear and put on last; opal dislikes heat, strong light and sudden temperature changes.", "פנינה היא חומר אורגני; אופל מכיל מים בתוך המבנה שלו. אף אחת מהן לא מתקרבת למכשיר. פנינים מנגבים אחרי ענידה וענודים אחרונות; אופל לא אוהב חום, אור חזק ושינויי טמפרטורה חדים.")}</p>
        <h3 class="g-h3">${t("Ruby and sapphire", "רובי וספיר")}</h3><p>${t("Untreated and heated stones are among the most durable gems in jewellery. Glass-filled ones are not: a damp cloth only, and no contact with acids, not even lemon juice.", "אבנים ללא טיפול או שעברו חימום הן מהעמידות ביותר בתכשיטים. אבנים עם מילוי זכוכית אינן כאלה: מטלית לחה בלבד, וללא מגע בחומצות, אפילו לא מיץ לימון.")}</p>
        <h3 class="g-h3">${t("Softer stones", "אבנים רכות יותר")}</h3><p>${t("Tanzanite, topaz, turquoise and opal are sensitive to heat and to knocks. Turquoise is porous, so cosmetics and skin oils can stain it; coated topaz loses its coating to abrasives.", "טנזנייט, טופז, טורקיז ואופל רגישים לחום ולמכות. טורקיז נקבובי, ולכן איפור ושומני עור עלולים להכתים אותו; טופז מצופה מאבד את הציפוי מחומרים שוחקים.")}</p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec" id="by-metal" aria-labelledby="bm-h">
  <div class="g-wrap cr-metal">
    <div>
      <p class="g-k">${t("By metal", "לפי מתכת")}</p>
      <h2 class="g-h2" id="bm-h">${t("Five metals, five temperaments", "חמש מתכות, חמישה אופיים")}</h2>
      <p class="g-prose">${t("All five are happy in warm soapy water. Their differences show in what wears, what tarnishes and what chlorine does to them. For karats and alloys in depth, see the <a href=\"@/" + P + "gold/\">Gold chapter</a>.", "כל החמש מרגישות טוב במים פושרים וסבון. ההבדלים ביניהן הם במה שנשחק, במה שמשחיר ובמה שכלור עושה להן. להרחבה על קראטים וסגסוגות, ראו את <a href=\"@/" + P + "gold/\">פרק הזהב</a>.")}</p>
      <div class="cr-swatches" aria-hidden="true"><i style="--c:#d8b56d"></i><i style="--c:#e9e6df"></i><i style="--c:#d6a08a"></i><i style="--c:#cfd0d0"></i><i style="--c:#c4c6c8"></i></div>
    </div>
    <div class="g-table-wrap cr-tw"><table class="g-table cr-table cr-mt" id="cr-metals">
      <caption class="g-small">${t("Care notes by metal", "הערות טיפול לפי מתכת")}</caption>
      <thead><tr><th scope="col">${t("Metal", "מתכת")}</th><th scope="col">${t("What to know", "מה חשוב לדעת")}</th></tr></thead>
      <tbody>${metalRows}</tbody></table></div>
  </div>
</section>

<section class="g-sec cr-store" id="storage" aria-labelledby="st-h">
  <div class="g-wrap">
    <p class="g-k">${t("Safe storage", "אחסון בטוח")}</p>
    <h2 class="g-h2" id="st-h">${t("Nothing touches anything.", "שום דבר לא נוגע בשום דבר.")}</h2>
    <p class="g-prose">${t("Most damage happens not when jewellery is worn but when it is put away: pieces tossed together in a drawer scratch, tangle and chip one another. One principle covers almost everything. Choose a compartment below to see why.", "רוב הנזק לא נגרם בזמן הענידה אלא כשמניחים את התכשיטים: תכשיטים שנזרקים יחד למגירה נשרטים, מסתבכים ונסדקים זה מזה. עיקרון אחד מכסה כמעט הכול. בחרו תא כדי לראות למה.")}</p>
    <div class="st">
      <svg class="st-svg" viewBox="0 0 640 400" role="img" aria-labelledby="st-svg-t"><title id="st-svg-t">${t("A jewellery box seen from above, with separate compartments for rings, chains, pearls, diamond pieces and silver", "קופסת תכשיטים במבט מלמעלה, עם תאים נפרדים לטבעות, לשרשראות, לפנינים, לתכשיטי יהלום ולכסף")}</title>
        <rect class="st-box" x="10" y="10" width="620" height="380" rx="10"/>
        <g class="st-c" data-k="rings"><rect x="30" y="30" width="270" height="150" rx="4"/>${[0, 1, 2, 3, 4].map((i) => `<path class="f" d="M${60 + i * 50} 52v106"/><ellipse class="rg" cx="${60 + i * 50}" cy="105" rx="15" ry="22"/>`).join("")}<path class="st-gem" d="M110 78l5-7h10l5 7-10 8zM210 78l5-7h10l5 7-10 8z"/></g>
        <g class="st-c" data-k="chains"><rect x="30" y="200" width="380" height="170" rx="4"/>${chain([[58, 250], [150, 330], [290, 330], [384, 250]], 30)}${chain([[58, 286], [140, 352], [250, 350], [322, 300]], 24)}<path class="st-gem" d="M384 236l7-9 7 9-7 9z"/><circle class="f" cx="58" cy="250" r="6"/><circle class="f" cx="58" cy="286" r="5"/></g>
        <g class="st-c" data-k="pearls"><rect x="430" y="200" width="180" height="170" rx="40"/>${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return `<circle class="pl" cx="${(520 + Math.cos(a) * 55).toFixed(1)}" cy="${(285 + Math.sin(a) * 45).toFixed(1)}" r="7"/>`; }).join("")}</g>
        <g class="st-c" data-k="diamonds">${[0, 1].map((r) => [0, 1].map((c) => `<rect x="${320 + c * 60}" y="${30 + r * 76}" width="50" height="66" rx="3"/><path class="st-gem" d="M${335 + c * 60} ${58 + r * 76}l5-7h10l5 7-10 9z"/>`).join("")).join("")}</g>
        <g class="st-c" data-k="silver"><rect x="450" y="30" width="160" height="150" rx="4"/><path class="f" d="M470 60h120v100H470z"/><path class="f" d="M470 60l60 40 60-40"/></g>
      </svg>
      <ul class="st-keys" role="list">
        ${storage.map((s, i) => `<li><button type="button" class="st-k" data-k="${s[0]}" aria-pressed="${i === 0}"><span class="st-kn">${s[1]}</span><span class="st-kt">${s[2]}</span></button></li>`).join("\n        ")}
      </ul>
    </div>
    <div class="cr-cols">
      <div><h3 class="g-h3">${t("Travelling", "בנסיעות")}</h3><p class="g-prose">${t("A small padded case with separate sleeves, carried in hand luggage. Fasten every clasp before packing.", "נרתיק קטן ומרופד עם תאים נפרדים, בתיק היד. סגרו כל סוגר לפני האריזה.")}</p></div>
      <div><h3 class="g-h3">${t("Day to day", "ביום־יום")}</h3><p class="g-prose">${t("One dish in the same place every time, away from the basin's drain and the edge of the counter. Habit is the best safe.", "צלוחית אחת, תמיד באותו מקום, הרחק מפתח הניקוז ומקצה השיש. ההרגל הוא הכספת הטובה ביותר.")}</p></div>
      <div><h3 class="g-h3">${t("Light and heat", "אור וחום")}</h3><p class="g-prose">${t("Keep pearls, opal and amber out of strong sun and away from radiators; long exposure can dry or fade them.", "הרחיקו פנינים, אופל וענבר משמש חזקה ומגופי חימום; חשיפה ממושכת עלולה לייבש אותם או לדהות את צבעם.")}</p></div>
    </div>
  </div>
</section>

<section class="g-sec cr-maint" id="maintenance" aria-labelledby="mt-h">
  <div class="g-wrap">
    <p class="g-k">${t("Repairs, maintenance and inspections", "תיקונים, תחזוקה ובדיקות")}</p>
    <h2 class="g-h2" id="mt-h">${t("What wears, and when to look.", "מה נשחק, ומתי לבדוק.")}</h2>
    <div class="mt">
      <div class="mt-figs">
      <figure class="cr-plate mt-f"><img src="@@/img/ring-macro-900.jpg" srcset="@@/img/ring-macro-640.jpg 640w, @@/img/ring-macro-900.jpg 900w" sizes="(min-width: 900px) 34vw, 90vw" width="900" height="900" loading="lazy" decoding="async" alt="${t("Macro view of a white-gold ring with rows of small pavé diamonds held by tiny beads of metal", "תקריב של טבעת זהב לבן עם שורות של יהלומי פאווה קטנים, המוחזקים בחרוזי מתכת זעירים")}"><figcaption class="g-small">${t("In pavé, each diamond is held by tiny beads of metal. They wear slowly, and evenly enough that it goes unnoticed.", "בשיבוץ פאווה כל יהלום מוחזק בחרוזי מתכת זעירים. הם נשחקים לאט, ובאופן אחיד מספיק כדי שלא יורגש.")}</figcaption></figure>
        <figure class="cr-plate mt-clasp"><img src="@@/img/knot-clasp-900.jpg" srcset="@@/img/knot-clasp-640.jpg 640w, @@/img/knot-clasp-900.jpg 900w" sizes="(min-width: 900px) 26vw, 70vw" width="900" height="900" loading="lazy" decoding="async" alt="${t("A white-gold chain bracelet with a lobster clasp and an engraved SILAVU tag", "צמיד שרשרת מזהב לבן עם סוגר לובסטר ותגית SILAVU חרוטה")}"><figcaption class="g-small">${t("A lobster clasp should close with a crisp snap on its own.", "סוגר לובסטר אמור להיסגר מעצמו בנקישה חדה.")}</figcaption></figure>
      </div>
      <dl class="mt-list">
        <div><dt>${t("Prongs and claws", "שיניים ותפסנים")}</dt><dd>${t("The metal tips that hold a stone thin with years of wear, and can bend on a knock. Signs: a stone that turns, a catch on fabric, a tip that looks flat. A jeweller can re-tip or rebuild them.", "קצות המתכת שמחזיקים את האבן נעשים דקים עם שנים של ענידה, ועלולים להתכופף ממכה. סימנים: אבן שמסתובבת, נתפסת בבד, או קצה שנראה שטוח. צורף יכול לחדש או לבנות אותם מחדש.")}</dd></div>
        <div><dt>${t("Rhodium on white gold", "רודיום על זהב לבן")}</dt><dd>${t("Plating life varies from months to several years. When a warmer tone shows on the palm side of a ring, it is time to re-plate; it is routine work.", "משך החיים של הציפוי נע בין חודשים לכמה שנים. כשגוון חם מופיע בצד הפנימי של כף היד, זה הזמן לצפות מחדש; זו עבודה שגרתית.")}</dd></div>
        <div><dt>${t("Clasps and links", "סוגרים וחוליות")}</dt><dd>${t("The spring in a lobster clasp weakens and jump rings open slowly. If a clasp no longer snaps shut by itself, have it replaced before the bracelet falls.", "הקפיץ שבסוגר לובסטר נחלש וטבעות חיבור נפתחות לאט. אם הסוגר כבר לא נסגר מעצמו בנקישה, החליפו אותו לפני שהצמיד נופל.")}</dd></div>
        <div><dt>${t("Pearl strands", "מחרוזות פנינים")}</dt><dd>${t("Silk stretches and frays with wear. Strands worn often are commonly restrung about once a year, ideally knotted between pearls so that a break loses only one.", "חוט משי נמתח ונשחק עם הענידה. מחרוזות שעונדים הרבה נוהגים להשחיל מחדש בערך פעם בשנה, רצוי עם קשר בין פנינה לפנינה, כך שבקריעה הולכת לאיבוד רק אחת.")}</dd></div>
        <div><dt>${t("Inspections", "בדיקות תקופתיות")}</dt><dd>${t("General guidance from GIA: have pieces you wear often checked about every six months, and clean them frequently. Rarely worn pieces: before you wear them for an occasion.", "ההנחיה הכללית של GIA: לבדוק תכשיטים שעונדים הרבה בערך פעם בחצי שנה, ולנקות אותם לעתים קרובות. תכשיטים שנענדים לעתים רחוקות: לפני שעונדים אותם לאירוע.")}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="g-sec" id="protect" aria-labelledby="pr-h">
  <div class="g-wrap cr-protect">
    <div>
      <p class="g-k">${t("Protection", "הגנה")}</p>
      <h2 class="g-h2" id="pr-h">${t("Last on, first off.", "אחרונים לענוד, ראשונים להוריד.")}</h2>
      <p class="g-prose">${t("Put jewellery on after perfume, hairspray and lotion have settled, and take it off before anything that involves a grip, a chemical or a ball. Diamonds and sapphires resist scratching, but a hard knock on a thin edge or a claw can still chip or loosen a stone.", "עונדים תכשיטים אחרי שהבושם, הספריי והקרם נספגו, ומורידים אותם לפני כל פעילות שכוללת אחיזה, כימיקלים או כדור. יהלום וספיר עמידים בפני שריטות, אבל מכה חזקה בשוליים דקים או בשן עדיין יכולה לסדוק אבן או לרופף אותה.")}</p>
    </div>
    <div>
      <h3 class="g-h3">${t("Common mistakes", "טעויות נפוצות")}</h3>
      <ul class="cr-list">
        <li>${t("Cleaning with toothpaste, baking soda or kitchen scourers: all abrasive.", "ניקוי במשחת שיניים, בסודה לשתייה או בסקוץ׳: כולם שוחקים.")}</li>
        <li>${t("Bleach, chlorine pools and hot tubs with gold on.", "אקונומיקה, בריכות כלור וג׳קוזי עם תכשיטי זהב.")}</li>
        <li>${t("Home ultrasonic machines for emeralds, pearls, opals or any stone of unknown treatment.", "מכשירי אולטרסוני ביתיים לאמרלד, לפנינים, לאופל או לכל אבן שהטיפול בה לא ידוע.")}</li>
        <li>${t("Rinsing over an open drain.", "שטיפה מעל פתח ניקוז פתוח.")}</li>
        <li>${t("Sleeping, gardening or lifting weights in rings.", "שינה, גינון או הרמת משקולות עם טבעות.")}</li>
        <li>${t("Storing everything together in one pouch.", "אחסון של הכול יחד בכיס אחד.")}</li>
        <li>${t("Ignoring a stone that turns or a clasp that no longer clicks.", "התעלמות מאבן שמסתובבת או מסוגר שכבר לא נוקש.")}</li>
      </ul>
    </div>
  </div>
</section>

<section class="g-sec" id="faq" aria-labelledby="fq-h">
  <div class="g-wrap cr-faq">
    <div><p class="g-k">${t("Questions", "שאלות")}</p><h2 class="g-h2" id="fq-h">${t("Practical answers", "תשובות מעשיות")}</h2></div>
    <div class="g-faq">${faq.map((q) => `<details><summary>${q[0]}</summary><div><p>${q[1]}</p></div></details>`).join("")}</div>
  </div>
</section>

<section class="g-next">
  <div class="g-wrap cr-next">
    <p class="g-k">${t("Something specific?", "משהו ספציפי?")}</p>
    <h2 class="g-h2">${t("For a piece that needs more than soap and water, ask a specialist.", "לתכשיט שצריך יותר ממים וסבון, שאלו מומחה.")}</h2>
    <p class="g-prose">${t("This page is general guidance. For anything about a particular piece, its stones or its repair, speak to a jewellery specialist.", "העמוד הזה הוא הדרכה כללית. לכל שאלה על תכשיט מסוים, על האבנים שבו או על תיקונו, דברו עם מומחה תכשיטים.")}</p>
    <div class="g-acts"><a class="g-btn solid" href="@@/test69/#concierge">${t("Speak to a Jewellery Specialist", "שיחה עם מומחה תכשיטים")} ${arrow}</a><a class="g-btn" href="@/${P}ring-resizing/">${t("Ring resizing", "שינוי מידת טבעת")} ${arrow}</a><a class="g-btn" href="@/${P}ring-size/">${t("Find your ring size", "מצאו את מידת הטבעת")} ${arrow}</a></div>
  </div>
</section>

<footer class="g-wrap cr-src">
  <h2 class="g-k">${t("Sources", "מקורות")}</h2>
  <ul>
    <li><a href="https://www.gia.edu/diamond-care-cleaning" rel="noopener">GIA, Diamond care and cleaning</a></li>
    <li><a href="https://www.gia.edu/emerald-care-cleaning" rel="noopener">GIA, Emerald care and cleaning</a></li>
    <li><a href="https://www.gia.edu/ruby-care-cleaning" rel="noopener">GIA, Ruby care and cleaning</a> · <a href="https://www.gia.edu/sapphire-care-cleaning" rel="noopener">GIA, Sapphire care and cleaning</a></li>
    <li><a href="https://www.gia.edu/pearl-care-cleaning" rel="noopener">GIA, Pearl care and cleaning</a> · <a href="https://www.gia.edu/opal-care-cleaning" rel="noopener">GIA, Opal care and cleaning</a></li>
    <li><a href="https://www.gia.edu/tanzanite-care-cleaning" rel="noopener">GIA, Tanzanite</a> · <a href="https://www.gia.edu/topaz-care-cleaning" rel="noopener">Topaz</a> · <a href="https://www.gia.edu/turquoise-care-cleaning" rel="noopener">Turquoise</a> · <a href="https://www.gia.edu/aquamarine-care-cleaning" rel="noopener">Aquamarine care and cleaning</a></li>
    <li><a href="https://4cs.gia.edu/en-us/blog/gems-ultrasonic-cleaners/" rel="noopener">GIA 4Cs, Gems and ultrasonic cleaners</a></li>
    <li><a href="https://www.gia.edu/gia-news-research-tips-caring-jewelry" rel="noopener">GIA, Tips on caring for jewellery</a> ${t("(storage, chlorine bleach, six-monthly checks)", "(אחסון, אקונומיקה, בדיקה חצי־שנתית)")}</li>
    <li><a href="https://www.bluenile.com/blog/diamonds-jewelry/rhodium-plating-guide" rel="noopener">Blue Nile, Rhodium plating guide</a> ${t("(plating life; retailer guidance)", "(משך חיי הציפוי; הנחיה של קמעונאי)")}</li>
  </ul>
  <p class="g-small">${t("Written for general information and checked against the sources above in December 2026. Treatments are not always visible: a gemmological report is the reliable way to know what a stone has been through.", "נכתב למידע כללי ונבדק מול המקורות שלמעלה בדצמבר 2026. טיפולים לא תמיד נראים לעין: תעודה גמולוגית היא הדרך האמינה לדעת מה עבר על האבן.")}</p>
</footer>
</article>`;
  return { body, ld };
}

/* ------------------------------------------------------------------------------------------------- ring resizing */
function rzBody(lang) {
  const t = T(lang), he = lang === "he", P = he ? "he/" : "";
  const L = (o) => (he ? o.he : o.en);
  const lv = (n) => [t("Usually straightforward", "בדרך כלל פשוט"), t("Possible, with care", "אפשרי, בזהירות"), t("A specialist should assess", "דורש הערכה של מומחה"), t("Usually not resizable", "בדרך כלל לא ניתן")][n];
  const opt = (arr, name, def) => arr.map((o) => `<label class="cf-opt"><input type="radio" name="${name}" value="${o.id}"${o.id === def ? " checked" : ""}><span>${L(o)}</span></label>`).join("");
  const data = { metals: RZ_METALS, designs: RZ_DESIGNS, steps: RZ_STEPS, levels: [0, 1, 2, 3].map(lv) };
  const faq = [
    [t("How many sizes can a ring be changed?", "בכמה מידות אפשר לשנות טבעת?"), t("As a general rule, about two sizes up or down. Beyond that, the band can lose its shape and the setting can be weakened, and a remake is often the better answer. A plain band can sometimes be stretched by about half a size without cutting.", "ככלל אצבע, בערך שתי מידות למעלה או למטה. מעבר לזה הטבעת עלולה לאבד את צורתה והשיבוץ עלול להיחלש, ולעתים קרובות ייצור מחדש הוא הפתרון הטוב יותר. טבעת חלקה אפשר לעתים למתוח בכחצי מידה בלי לחתוך.")],
    [t("Is it easier to make a ring smaller or larger?", "קל יותר להקטין טבעת או להגדיל?"), t("Smaller, generally. A jeweller removes a small section from the base of the band and joins it; no metal has to be added. Going larger means inserting a piece of matching metal, or stretching a plain band slightly.", "להקטין, בדרך כלל. הצורף מסיר קטע קטן מתחתית הטבעת ומחבר; אין צורך להוסיף מתכת. הגדלה פירושה הוספת קטע ממתכת תואמת, או מתיחה קלה של טבעת חלקה.")],
    [t("Can an eternity ring be resized?", "אפשר לשנות מידה לטבעת איטרניטי?"), t("A half eternity usually can, within a small range, because its lower half is plain metal. A full eternity, with stones all the way round, usually cannot be resized conventionally: the options are typically a remake in the new size or, for a ring slightly too large, an inner sizing fitting.", "טבעת חצי איטרניטי בדרך כלל כן, בטווח קטן, כי החצי התחתון שלה הוא מתכת חלקה. טבעת איטרניטי מלאה, עם אבנים לכל ההיקף, בדרך כלל לא ניתנת לשינוי מידה רגיל: האפשרויות הן לרוב ייצור מחדש במידה החדשה, או התקן הקטנה פנימי לטבעת שגדולה מעט.")],
    [t("Will resizing damage the stones?", "שינוי המידה יפגע באבנים?"), t("Done properly, it should not. Heat travels through metal, so heat-sensitive stones such as emerald, opal, pearl or tanzanite may be protected or removed first, and every setting is checked afterwards. Ask what the jeweller intends for your particular stones.", "כשעושים זאת נכון, לא. חום עובר דרך המתכת, ולכן אבנים רגישות לחום כמו אמרלד, אופל, פנינה או טנזנייט עשויות להיות מוגנות או מוסרות קודם, וכל שיבוץ נבדק בסוף. שאלו את הצורף מה הוא מתכנן לאבנים הספציפיות שלכם.")],
    [t("Are there alternatives to resizing?", "יש חלופות לשינוי מידה?"), t("For a ring that is only slightly loose, especially one that slides round because of a heavy top, a jeweller can fit sizing beads, a sizing bar or a spring insert inside the band. These are semi-permanent and leave the band itself uncut.", "לטבעת שרק מעט רופפת, במיוחד כזו שמסתובבת בגלל חלק עליון כבד, צורף יכול להתקין בתוך הטבעת חרוזי הקטנה, פס הקטנה או קפיץ. אלה פתרונות חצי־קבועים שלא דורשים לחתוך את הטבעת עצמה.")],
    [t("Should I resize before or after the wedding?", "לשנות מידה לפני החתונה או אחריה?"), t("Fingers change with temperature, time of day and season, so measure more than once before deciding, ideally at the end of the day when fingers are larger. Our <a href=\"@/" + P + "ring-size/\">ring size guide</a> explains how.", "האצבעות משתנות לפי הטמפרטורה, השעה והעונה, ולכן מדדו יותר מפעם אחת לפני שמחליטים, רצוי בסוף היום, כשהאצבעות גדולות יותר. <a href=\"@/" + P + "ring-size/\">מדריך מידות הטבעת</a> מסביר איך.")],
  ];
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: strip(t("Ring resizing: what is possible by metal and design", "שינוי מידת טבעת: מה אפשרי לפי מתכת ועיצוב")), inLanguage: lang, url: ORIGIN + P + "ring-resizing/", image: "https://jonicoderx.github.io/isracard/img/blush-macro-1254.jpg", author: ORG, publisher: ORG },
    { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang, mainEntity: faq.map((q) => ({ "@type": "Question", name: strip(q[0]), acceptedAnswer: { "@type": "Answer", text: strip(q[1]) } })) },
  ];
  const rows = (arr) => arr.map((o) => `<tr><th scope="row">${L(o)}</th><td data-l=""><span class="rz-lv l${o.level}">${lv(o.level)}</span></td><td class="wrap" data-l="">${L(o.note)}</td></tr>`).join("");

  const body = `<link rel="stylesheet" href="@/assets/care.css">
<article class="cr" data-page="resize">
<script type="application/json" id="rz-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>

<header class="cr-hero rz-hero g-wrap">
  <div class="cr-hero-t">
    <p class="g-k">${t("Chapter 05 · Care", "פרק 05 · טיפול")}</p>
    <h1 class="g-h1">${t("Ring resizing", "שינוי מידת טבעת")}</h1>
    <p class="g-lede"><strong>${t("The short answer:", "התשובה הקצרה:")}</strong> ${t("most gold, platinum and silver rings can be made about two sizes smaller or larger by a skilled jeweller. Full eternity bands, tension settings and rings in titanium, tungsten or ceramic usually cannot be resized in the usual way; engraved and pavé bands need more care.", "את רוב הטבעות מזהב, פלטינה וכסף צורף מיומן יכול להקטין או להגדיל בכשתי מידות. טבעות איטרניטי מלאות, שיבוצי מתח וטבעות מטיטניום, טונגסטן או קרמיקה בדרך כלל לא ניתנות לשינוי מידה רגיל; טבעות חרוטות וטבעות פאווה דורשות זהירות רבה יותר.")}</p>
  </div>
  <figure class="rz-diagram" aria-hidden="true">
    <svg viewBox="0 0 300 300" class="rz-svg" data-dir="down">
      <g class="rz-ring"><circle cx="150" cy="150" r="96"/><circle class="f" cx="150" cy="150" r="80"/><path class="st" d="M132 54l8-16h20l8 16-18 14z"/></g>
      <path class="rz-seg rz-rm" d="M136 244a96 96 0 0 0 28 0l-2-16a80 80 0 0 1-24 0z"/>
      <path class="rz-seg rz-add" d="M136 244a96 96 0 0 0 28 0l-2-16a80 80 0 0 1-24 0z"/>
    </svg>
    <figcaption class="g-small" id="rz-cap">${t("Smaller: a short section is removed at the base of the band and the ends are joined.", "הקטנה: קטע קצר מוסר מתחתית הטבעת והקצוות מחוברים.")}</figcaption>
  </figure>
</header>

<section class="g-sec cr-finder" id="check" aria-labelledby="rz-h">
  <div class="g-wrap">
    <div class="cf-head">
      <p class="g-k">${t("The resizing check", "בדיקת שינוי מידה")}</p>
      <h2 class="g-h2" id="rz-h">${t("Describe the ring.", "תארו את הטבעת.")}</h2>
      <p class="g-prose">${t("The answer combines the metal, the design and the size of the change, using the rule tables below; the most limiting factor decides. It is general information, not a quote: only a jeweller holding the ring can confirm.", "התשובה משלבת את המתכת, העיצוב וגודל השינוי, לפי טבלאות הכללים שלמטה; הגורם המגביל ביותר קובע. זה מידע כללי ולא הצעת מחיר: רק צורף שמחזיק את הטבעת ביד יכול לאשר.")}</p>
    </div>
    <form class="cf rz" id="rz" onsubmit="return false">
      <fieldset class="cf-set"><legend>${t("Metal", "מתכת")}</legend><div class="cf-opts">${opt(RZ_METALS, "rz-metal", "gold")}</div></fieldset>
      <fieldset class="cf-set"><legend>${t("Design", "עיצוב")}</legend><div class="cf-opts">${opt(RZ_DESIGNS, "rz-design", "solitaire")}</div></fieldset>
      <fieldset class="cf-set rz-row"><legend>${t("Change", "שינוי")}</legend>
        <div class="cf-opts rz-dir"><label class="cf-opt"><input type="radio" name="rz-dir" value="down" checked><span>${t("Smaller", "הקטנה")}</span></label><label class="cf-opt"><input type="radio" name="rz-dir" value="up"><span>${t("Larger", "הגדלה")}</span></label></div>
        <div class="cf-opts">${opt(RZ_STEPS, "rz-step", "1")}</div>
        <p class="g-small">${t("In US sizes; one US size is about 0.8 mm of inside diameter, roughly two UK letters. See the <a href=\"@/" + P + "ring-size/\">ring size guide</a> for conversions.", "במידות אמריקאיות; מידה אמריקאית אחת היא כ־<bdi>0.8 mm</bdi> בקוטר הפנימי, בערך שתי אותיות בשיטה הבריטית. להמרות, ראו את <a href=\"@/" + P + "ring-size/\">מדריך מידות הטבעת</a>.")}</p>
      </fieldset>
      <div class="cf-out rz-out" aria-live="polite" id="rz-out">
        <p class="rz-verdict"><span class="rz-lv" id="rz-lv"></span></p>
        <p class="rz-why" id="rz-why"></p>
        <h3 class="g-h3">${t("What changes", "מה משתנה")}</h3>
        <ul class="cf-notes" id="rz-notes"></ul>
      </div>
    </form>
  </div>
</section>

<section class="g-sec" id="rules" aria-labelledby="rr-h">
  <div class="g-wrap">
    <p class="g-k">${t("The rules", "הכללים")}</p>
    <h2 class="g-h2" id="rr-h">${t("By metal, by design, by how far", "לפי מתכת, לפי עיצוב, לפי גודל השינוי")}</h2>
    <div class="g-table-wrap cr-tw"><table class="g-table cr-table"><caption class="g-small">${t("Metal", "מתכת")}</caption><thead><tr><th scope="col">${t("Metal", "מתכת")}</th><th scope="col">${t("In general", "באופן כללי")}</th><th scope="col">${t("Why", "למה")}</th></tr></thead><tbody>${rows(RZ_METALS)}</tbody></table></div>
    <div class="g-table-wrap cr-tw"><table class="g-table cr-table"><caption class="g-small">${t("Design", "עיצוב")}</caption><thead><tr><th scope="col">${t("Design", "עיצוב")}</th><th scope="col">${t("In general", "באופן כללי")}</th><th scope="col">${t("Why", "למה")}</th></tr></thead><tbody>${rows(RZ_DESIGNS)}</tbody></table></div>
    <div class="g-table-wrap cr-tw"><table class="g-table cr-table"><caption class="g-small">${t("Distance", "גודל השינוי")}</caption><thead><tr><th scope="col">${t("Change", "שינוי")}</th><th scope="col">${t("In general", "באופן כללי")}</th><th scope="col">${t("Why", "למה")}</th></tr></thead><tbody>
      <tr><th scope="row">${t("Up to 2 sizes", "עד שתי מידות")}</th><td data-l=""><span class="rz-lv l0">${lv(0)}</span></td><td class="wrap" data-l="">${t("Within the range jewellers commonly work in.", "בטווח שבו צורפים עובדים בדרך כלל.")}</td></tr>
      <tr><th scope="row">${t("More than 2 sizes", "יותר משתי מידות")}</th><td data-l=""><span class="rz-lv l2">${lv(2)}</span></td><td class="wrap" data-l="">${t("The band can distort and the setting weaken; a remake may be the better answer.", "הטבעת עלולה להתעוות והשיבוץ להיחלש; ייצור מחדש עשוי להיות הפתרון הטוב יותר.")}</td></tr>
    </tbody></table></div>
  </div>
</section>

<section class="g-sec" id="what-changes" aria-labelledby="wc-h">
  <div class="g-wrap rz-wc">
    <figure class="cr-plate"><img src="@@/img/blush-macro-900.jpg" srcset="@@/img/blush-macro-640.jpg 640w, @@/img/blush-macro-900.jpg 900w" sizes="(min-width: 900px) 34vw, 90vw" width="900" height="900" loading="lazy" decoding="async" alt="${t("A rose-gold full eternity band, set all the way round with pink emerald-cut stones", "טבעת איטרניטי מלאה מזהב אדום, משובצת לכל היקפה באבנים ורודות בחיתוך אמרלד")}"><figcaption class="g-small">${t("A full eternity band: with stones all the way round, there is no plain metal to cut or extend.", "טבעת איטרניטי מלאה: כשהאבנים מקיפות את כל הטבעת, אין מתכת חלקה לחתוך או להאריך.")}</figcaption></figure>
    <div>
      <p class="g-k">${t("What actually happens", "מה קורה בפועל")}</p>
      <h2 class="g-h2" id="wc-h">${t("A small cut, a careful join.", "חיתוך קטן, חיבור קפדני.")}</h2>
      <div class="g-prose">
        <p>${t("To go <strong>smaller</strong>, a jeweller cuts the base of the shank, removes a short section, closes the gap and solders it, then rounds, files and polishes until the join disappears. To go <strong>larger</strong>, a matching piece of metal is inserted instead, or a plain band is stretched slightly on a mandrel.", "כדי <strong>להקטין</strong>, הצורף חותך את תחתית הטבעת, מסיר קטע קצר, סוגר את הרווח ומלחים, ואחר כך מעגל, משייף ומלטש עד שהחיבור נעלם. כדי <strong>להגדיל</strong>, מוסיפים במקום זאת קטע ממתכת תואמת, או מותחים מעט טבעת חלקה על מוט מידות.")}</p>
        <p>${t("What can change: the band is a little thinner where it was stretched; the proportions of shoulders shift slightly over larger changes; white gold needs re-plating; engraving inside may be shortened. Wide bands feel tighter than narrow ones at the same size, worth remembering before choosing the new size.", "מה עשוי להשתנות: הטבעת מעט דקה יותר במקום שנמתח; בשינויים גדולים הפרופורציות של הכתפיים זזות מעט; זהב לבן צריך ציפוי מחדש; חריטה פנימית עשויה להתקצר. טבעת רחבה מרגישה צרה יותר מטבעת דקה באותה מידה, וכדאי לזכור זאת לפני שבוחרים מידה חדשה.")}</p>
        <p>${t("Resizing is also a good moment to have the prongs checked and the piece cleaned; see <a href=\"@/" + P + "jewellery-care/#maintenance\">repairs and inspections</a>.", "שינוי מידה הוא גם הזדמנות טובה לבדוק את השיניים ולנקות את התכשיט; ראו <a href=\"@/" + P + "jewellery-care/#maintenance\">תיקונים ובדיקות</a>.")}</p>
      </div>
    </div>
  </div>
</section>

<section class="g-sec" id="faq" aria-labelledby="fq-h">
  <div class="g-wrap cr-faq">
    <div><p class="g-k">${t("Questions", "שאלות")}</p><h2 class="g-h2" id="fq-h">${t("Resizing, answered", "שינוי מידה: תשובות")}</h2></div>
    <div class="g-faq">${faq.map((q) => `<details><summary>${q[0]}</summary><div><p>${q[1]}</p></div></details>`).join("")}</div>
  </div>
</section>

<section class="g-next">
  <div class="g-wrap cr-next">
    <p class="g-k">${t("About your ring", "לגבי הטבעת שלכם")}</p>
    <h2 class="g-h2">${t("Every ring is its own case. A specialist can tell you what yours allows.", "כל טבעת היא מקרה בפני עצמו. מומחה יכול לומר לכם מה אפשרי בשלכם.")}</h2>
    <div class="g-acts"><a class="g-btn solid" href="@@/test69/#concierge">${t("Speak to a Jewellery Specialist", "שיחה עם מומחה תכשיטים")} ${arrow}</a><a class="g-btn" href="@/${P}ring-size/">${t("Find your ring size", "מצאו את מידת הטבעת")} ${arrow}</a><a class="g-btn" href="@/${P}jewellery-care/">${t("The care library", "ספריית הטיפול")} ${arrow}</a></div>
  </div>
</section>

<footer class="g-wrap cr-src">
  <h2 class="g-k">${t("Sources", "מקורות")}</h2>
  <ul>
    <li><a href="https://www.jewelersmutual.com/the-jewelry-box/how-to-resize-a-ring" rel="noopener">Jewelers Mutual, How to resize a ring</a> ${t("(methods, the two-size rule, rings that cannot be resized)", "(שיטות, כלל שתי המידות, טבעות שאינן ניתנות לשינוי)")}</li>
    <li><a href="https://4cs.gia.edu/en-us/blog/how-to-determine-ring-size/" rel="noopener">GIA 4Cs, How to determine ring size</a></li>
    <li><a href="https://www.gia.edu/emerald-care-cleaning" rel="noopener">GIA, Emerald</a> · <a href="https://www.gia.edu/opal-care-cleaning" rel="noopener">Opal</a> · <a href="https://www.gia.edu/tanzanite-care-cleaning" rel="noopener">Tanzanite care</a> ${t("(heat sensitivity)", "(רגישות לחום)")}</li>
    <li><a href="https://www.bluenile.com/blog/diamonds-jewelry/rhodium-plating-guide" rel="noopener">Blue Nile, Rhodium plating guide</a></li>
  </ul>
  <p class="g-small">${t("General information, checked in December 2026. What is possible for a particular ring depends on its construction and condition; this page describes common practice for information only; SILAVU does not offer ring resizing.", "מידע כללי, נבדק בדצמבר 2026. מה שאפשרי לטבעת מסוימת תלוי במבנה ובמצב שלה; העמוד מתאר נוהג מקובל, לשם מידע בלבד; <bdi>SILAVU</bdi> אינו מציע שירות שינוי מידה.")}</p>
</footer>
</article>`;
  return { body, ld };
}

const pages = [];
for (const lang of ["en", "he"]) {
  const he = lang === "he", P = he ? "he/" : "", O = he ? "" : "he/";
  const c = careBody(lang), r = rzBody(lang);
  pages.push({
    path: P + "jewellery-care/", lang, alt: O + "jewellery-care/", chapter: "care", mod: "care",
    title: he ? "טיפול בתכשיטים: ניקוי זהב, יהלומים ואבני חן | SILAVU" : "Jewellery Care: Cleaning Gold, Diamonds & Gems | SILAVU",
    description: he ? "איך לנקות ולאחסן תכשיטים לפי מתכת ולפי אבן, על פי הנחיות GIA: מאתר טיפול אינטראקטיבי, טקס ניקוי בשישה שלבים, אחסון בטוח, תיקונים ובדיקות תקופתיות."
      : "How to clean and store fine jewellery by metal and gemstone, after GIA: an interactive care finder, a six-step cleaning ritual, storage, repairs and checks.",
    crumbs: [[he ? "טיפול" : "Care", P + "jewellery-care/"]],
    og: "@@/noir42/05-atelier-1120.webp", schema: c.ld, body: c.body,
  });
  pages.push({
    path: P + "ring-resizing/", lang, alt: O + "ring-resizing/", chapter: "care", mod: "care",
    title: he ? "שינוי מידת טבעת: מה אפשרי לפי מתכת ועיצוב | SILAVU" : "Ring Resizing: What's Possible by Metal & Design | SILAVU",
    description: he ? "באיזו מידה אפשר להקטין או להגדיל טבעת? כלל שתי המידות, טבעות איטרניטי, שיבוצי מתח, חריטות ומתכות קשות, ובדיקה אינטראקטיבית שמתאימה לטבעת שלכם."
      : "How far can a ring be resized? The two-size rule, eternity bands, tension settings, engraved bands and hard metals, with an interactive check for your own ring.",
    crumbs: [[he ? "טיפול" : "Care", P + "jewellery-care/"], [he ? "שינוי מידת טבעת" : "Ring resizing", P + "ring-resizing/"]],
    og: "@@/img/blush-macro-1254.jpg", schema: r.ld, body: r.body,
  });
}
export default pages;
