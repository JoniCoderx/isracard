/* Editorial corrections for test73 and guide73 (owner's final polish, 20 Dec; native English and Hebrew reviews of all
   customer-facing copy). Corrections of form and of plain mistranslation only: nothing here adds a product fact.
   Hebrew replacements are plain text and safe anywhere (no identifier is written in Hebrew). The few English ones are
   whole sentences. American spelling and punctuation are in us73.mjs. */
import fs from "node:fs";
import path from "node:path";

/* [from, to] — order matters: the specific phrase before the general word */
const HE = [
  /* "inclusions" is תכלילים (the guide wrote "generalizations" on the shape pages and "interiors" elsewhere) */
  ["הכללות קטנות מוסתרות", "תכלילים קטנים מוסתרים"], ["הכללות קטנות", "תכלילים קטנים"], ["הכללה תיראה ראשונה", "תכליל ייראה ראשון"], ["הכללה שמגיעה", "תכליל שמגיע"],
  ["כל הכללה ממוסגרת", "כל תכליל ממוסגר"], ["הכללה בולטת", "תכליל בולט"], ["הכללה מתחת לשולחן", "תכליל מתחת לשולחן"], ["מהכללה ליד", "מתכליל ליד"],
  ["ההכללות יושבות", "התכלילים יושבים"], ["הכללות שמגיעות", "תכלילים שמגיעים"], ["הופך הכללות לפחות בולטות", "הופך תכלילים לפחות בולטים"], ["הכללות", "תכלילים"],
  ["פנימיות זעירות, קשות", "תכלילים זעירים, קשים"], ["פנימיות קטנות שנמצאות", "תכלילים קטנים שנמצאים"], ["פנימיות קטנות", "תכלילים קטנים"], ["פנימיות ברורות שעלולות", "תכלילים ברורים שעלולים"],
  ["פנימיות ברורות הפוגעות", "תכלילים ברורים הפוגעים"], ["פנימיות ברורות", "תכלילים ברורים"], ["פנימיות בולטות", "תכלילים בולטים"], ["הפנימיות המוצגות הן", "התכלילים המוצגים הם"],
  ["פנימיות מייצגות", "תכלילים מייצגים"], ["פנימיות נבלעות", "תכלילים נבלעים"], ["פנימיות נראות", "תכלילים נראים"], ["פנימיות זעירות", "תכלילים זעירים"], ["פנימיות", "תכלילים"],
  /* spelling, grammar, agreement */
  ["מי שקונה ממכם", "מי שקונה מכם"], ["וענודים אחרונות", "ועונדים אחרונות"], ["קישקוש", "קשקוש"], ["את החוד כדאי להגן", "על החוד כדאי להגן"], ["מלאמרלד ולאקוומרין", "מאשר לאמרלד ולאקוומרין"],
  ["יותר אש מליהלום?", "יותר אש מאשר ליהלום?"], ["אף אחד מהם לא כדאי לקנות", "את אף אחד מהם לא כדאי לקנות"], ["כדי לראות את זה צריך WebGL, וכבוי בדפדפן הזה", "כדי לראות את זה צריך WebGL, והוא כבוי בדפדפן הזה"],
  ["צמוד עם סגר פרפר", "צמודים, עם סגר פרפר"], ["בזווית שלושת־רבעי", "בזווית שלושה רבעים"], ["באבנים וינטג׳ רבות", "באבני וינטג׳ רבות"], ["לעתים", "לעיתים"], ["סאטינית", "סאטנית"],
  ["שיבוץ פווה", "שיבוץ פאווה"], ["בינלאומית", "בין־לאומית"], ["החריטה זעירה ואינה נראית לעין ואינה פוגעת", "החריטה זעירה, אינה נראית לעין ואינה פוגעת"],
  ["הקלידו את הכתובת בעצמכם, ולא דרך קישור", "הקלידו את הכתובת בעצמכם, ואל תיכנסו דרך קישור"], ["בכקראט אחד", "בקראט אחד"],
  /* the site speaks to "you" in the plural; SILAVU is feminine, the laboratories masculine, throughout */
  ["כייל שוב אחרי", "כיילו שוב אחרי"], ["איזו צורת יהלום מתאימה לך?", "איזו צורת יהלום מתאימה לכם?"], ["נבחר במיוחד בשבילך", "נבחר במיוחד בשבילכם"],
  ["אינו מציע שירות שינוי מידה", "אינה מציעה שירות שינוי מידה"], ["הפסיקה לתת להם דרגות צבע וניקיון", "הפסיק לתת להם דרגות צבע וניקיון"], ["האם IGI מחמירה פחות", "האם IGI מחמיר פחות"],
  ["מדרגת אבנים שגדלו במעבדה", "מדרג אבנים שגדלו במעבדה"], ["מדרגת אותם", "מדרג אותם"],
  /* mistranslations that changed the meaning */
  ["למה כדאי שהתקציב ילך?", "לאן כדאי שהתקציב ילך?"], ["איך האבן מטפלת באור", "איך האבן מתנהגת באור"], ["גבול כן:", "מגבלה שכדאי להכיר:"], ["גרדר", "מדרג"],
  ["התעודה מציינת ליטוש וסימטריה", "התעודה מציינת פוליש וסימטריה"], ["לצורות פנסי", "לצורות מיוחדות"], ["מדויק בדרך כלל לחלקיק מילימטר", "מדויק בדרך כלל עד כדי שבריר מילימטר"],
  ["על יהלומים, הסגנון הפך", "ביהלומים, הסגנון הפך"], ["אזמרגדים", "אמרלדים"], ["אזמרגד", "אמרלד"], ["ערך חוזר", "ערך במכירה חוזרת"], ["גם זירקון קובי אינו יהלום", "גם זירקוניה קובית אינה יהלום"],
  ["זירקון קובי", "זירקוניה קובית"], ["זירקוניה מעוקבת", "זירקוניה קובית"], ["נבט (Navette)", "נאווט (Navette)"], ["שמה האחר, נבט", "שמה האחר, נאווט"], ["הנקרא גם נבט", "הנקרא גם נאווט"],
  ["מעט יותר חום מעגול", "מעט יותר חמימות מעגול"], ["וגם הנבחרת ביותר", "וגם המבוקשת ביותר"], ["צופן מיוחד", "מכשיר צפייה מיוחד"],
  ["דווקא המוכרות שלו עלולה להרגיש פחות אישית מצורה מיוחדת.", "דווקא משום שהוא מוכר כל כך, הוא עלול להרגיש פחות אישי מצורה מיוחדת."],
  ["וזה מקובל כשהדבר מגולה", "וזה מקובל כשיש לכך גילוי נאות"], ["מה שחשוב הוא שהטיפול יגולה.", "מה שחשוב הוא שיינתן גילוי נאות על הטיפול."], ["כמעט אינו נפגש בתכשיטים", "כמעט אינו נמצא בתכשיטים"],
  ["פנינים מחוקות הן חרוזי", "חיקויי פנינים הם חרוזי"], ["לפני התרבות, הן היו", "לפני שהחלו לתרבת פנינים, הן היו"], ["לשבוצים באמרלדים", "למשובצים באמרלדים"], ["כשבוצים בפרידוט", "כמשובצים בפרידוט"],
  ["מחזיק היטב בשימוש", "מחזיק מעמד היטב בשימוש"], ["תקן התכשיטים העדינים באירופה", "תקן תכשיטי היוקרה באירופה"], ["תכשיטים עדינים באירופה ובאמירויות", "תכשיטי יוקרה באירופה ובאמירויות"],
  ["רומנטי ווינטג',", "רומנטי ובעל אופי וינטג׳,"], ["רומנטי ווינטג׳,", "רומנטי ובעל אופי וינטג׳,"],
  /* one name for one thing */
  ["טבעת חצי איטרניטי", "טבעת חצי נצח"], ["טבעות איטרניטי", "טבעות נצח"], ["טבעת איטרניטי", "טבעת נצח"], ["ספירים פנטזיה", "ספירי פנסי"], ["בצבעי פנטזיה", "בצבעי פנסי"], ["לתיאום צפייה פרטית", "לתיאום פגישה פרטית"],
  ["בבונה הצמידים", "במעצב הצמידים"], ["מוצג בבונה", "ההדמיה מוצגת"], ["לראות אותו בבונה", "לראות אותו במעצב"], ["זהב אדום", "זהב ורוד"], ["אובאלי", "אובל"], ["באגט", "בגט"], ["טריליאן", "טריליון"],
  ["עגול בריליאנט", "בריליאנט עגול"], ["מחיר לפי פנייה", "מחיר לפי בקשה"], ["פנייה על העיצוב שלי", "פנייה לגבי העיצוב שלי"], ["פנייה על התכשיט", "פנייה לגבי התכשיט"],
  ["השאירו אימייל ואישור יחזור אליכם מיד.", "השאירו אימייל, ואישור יישלח אליכם מיד."], ["חתימת SILAVU משורטטת בחול המדבר", "חתימת SILAVU מצוירת בחול המדבר"],
  ["יחס אורך-רוחב", "יחס אורך לרוחב"], ["בתלת-ממד", "בתלת־ממד"], ["משתים-עשרה", "משתים־עשרה"], ["מידות ב- 1.00", "מידות ב־1.00"],
  /* the designer offers the shape, the stone size, the metal and the wrist size; there is no carat choice */
  ["בחרו את האבנים, הקראט, המידה והמתכת", "בחרו את צורת האבנים, את גודלן ואת המתכת"], ["אתם בוחרים את החיתוך, את הקראטים ואת המתכת", "אתם בוחרים את צורת האבנים, את גודלן ואת המתכת"],
  /* SILAVU offers natural and lab-grown diamonds (owner): the note said it sells none */
  ["הערת שקיפות: <bdi>SILAVU</bdi> אינו מוכר יהלומי מעבדה. העמוד הוא מידע בלבד", "הערת שקיפות: העמוד הוא מידע בלבד"],
  /* final consistency pass (owner, 20 Dec) */
  /* ring resizing: one neutral line, no promise either way */
  ["ניקוי, בדיקות ושינוי מידה", "ניקוי ובדיקות"],
  ["העמוד מתאר נוהג מקובל, לשם מידע בלבד; <bdi>SILAVU</bdi> אינה מציעה שירות שינוי מידה.", "העמוד מתאר נוהג מקובל, לשם מידע בלבד. לבירור בנוגע למידות טבעות והתאמתן, ניתן לפנות לשירות האישי שלנו."],
  ["העמוד מתאר נוהג מקובל, לשם מידע בלבד; <bdi>SILAVU</bdi> אינו מציע שירות שינוי מידה.", "העמוד מתאר נוהג מקובל, לשם מידע בלבד. לבירור בנוגע למידות טבעות והתאמתן, ניתן לפנות לשירות האישי שלנו."],
  /* cut (ליטוש) is the stone's facet design and make; polish (פוליש) is the finish of its facet surfaces (GIA). "חיתוך" stays for cutting metal */
  ["בחיתוך רדיאנט", "בליטוש רדיאנט"], ["חיתוך האמרלד", "ליטוש האמרלד"], ["חיתוך המדרגות", "ליטוש המדרגות"], ["בחיתוך אמרלד", "בליטוש אמרלד"], ["חיתוך אמרלד פותח", "ליטוש אמרלד פותח"],
  ["ועל החיתוך כדי לזהור", "ועל הליטוש כדי לזהור"], ["ולכן החיתוך צריך לאזן", "ולכן הליטוש צריך לאזן"], ["בחיתוך מדרגות", "בליטוש מדרגות"], ["החיתוך עוסק בצבע", "הליטוש עוסק בצבע"],
  ["ובחיתוך קבושון", "ובליטוש קבושון"], ["את החיתוך ואת הצבע", "את הליטוש ואת הצבע"], ["בחיתוך בגט", "בליטוש בגט"],
  /* one way to measure the wrist, as the sizing guide defines it (the builder said "below the bone") */
  ["סביב פרק היד, ממש מתחת לעצם", "סביב פרק היד, ממש מעל העצם, בצד כף היד"],
  /* face-up size: the two models in the guide disagreed; where they differ the prose no longer gives a figure */
  ["גדול בכ־8%", "גדול במעט"], ["אובל מציג כ־4% יותר שטח", "אובל מציג מעט יותר שטח"], ["בכ־15–20%", "במידה ניכרת"],
  /* approved editorial round (Dec 2026) */
  ["תכשיט צריך להרגיש טוב כמו שהוא נראה.", "תכשיט צריך להיות יפה למראה ונעים לענידה."],
  ["שרשרת עדינה מזהב לבן 18K, עם חתימת SILAVU", "צמיד שרשרת עדין מזהב לבן 18K, עם חתימת SILAVU"],
  ["טבעת נצח מזהב ורוד 18K של ספירים ורודים", "טבעת נצח מזהב ורוד 18K, משובצת ספירים ורודים"],
  ["ועגילים של יהלומים בזהב 18K", "ועגילים משובצי יהלומים בזהב 18K"],
  ["העיצוב שלכם נחתם בתוך קישור.", "העיצוב שלכם נשמר בקישור."], ["ויוכל לקבוע פגישה פרטית איתו.", "ויוכל לקבוע פגישה פרטית כדי לראות אותו."],
  ["שריינו את התכשיט", "לפרטים על התכשיט"],
  ["לגלות את הקולקציה", "גלו את הקולקציה"], ["לגלות את התכשיטים", "גלו את התכשיטים"],
  ["צמיד השורה של הבית", "צמיד הטניס של הבית"], ["שיקול שכדאי לשקול", "עניין שכדאי לשקול"], ["באיזה תכשיט היהלום יחיה?", "באיזה תכשיט ישובץ היהלום?"],
  ["יהלומי בגט, ושלושה יהלומים עגולים בין כל אחד.", "יהלומי בגט, ובין כל שניים מהם שלושה יהלומים עגולים."],
  ["יהלומי בגט, שלושה יהלומי בריליאנט עגולים בין כל אחד", "יהלומי בגט, ובין כל שניים מהם שלושה יהלומי בריליאנט עגולים"],
  ["תכשיטי יהלומים וצמידים בעיצוב אישי, מעוצבים סביבכם ומוגמרים בעבודת יד.", "תכשיטי יהלומים בעיצוב אישי ובגימור עבודת יד."],
  ["אשמח לפנות לגבי VOW:", "אשמח לקבל פרטים על VOW:"], ["הסדנה: טבעת ICON", "הסטודיו: טבעת ICON"],
];
const HE_RX = [
  [/(?<![א-ת])מרקיז(?![א-תה])/g, "מרקיזה"], [/(?<![א-ת])וודאו(?![א-ת])/g, "ודאו"],
  /* Hebrew typography: gershayim in abbreviations (ס״מ, מ״מ, ק״מ, ארה״ב, מק״ט), maqaf after a prefix (ב־SILAVU, כ־150) */
  [/([א-ת])\\?"([א-ת])(?![א-ת]*=)/g, "$1״$2"], [/([א-ת])&quot;([א-ת])/g, "$1״$2"], [/(?<![A-Za-z0-9])([בכלמהושׁ]{1,2})[-\u2011](?=[A-Za-z0-9]|<bdi)/g, "$1־"], [/„([^“”"<>]{1,80})[“”]/g, "״$1״"],
];
const EN = [
  ["Cleaning, checks and resizing", "Cleaning and checks"],
  ["this page describes common practice for information only; SILAVU does not offer ring resizing.", "this page describes common practice, for information only. For ring sizing and adjustment inquiries, please contact our private concierge."],
  ["around your wrist just below the wrist bone", "around your wrist just above the wrist bone, on the hand side"],
  ["about 8% larger", "slightly larger"], ["roughly 8% larger", "slightly larger"], ["an oval shows about 4% more surface", "an oval shows slightly more surface"], ["the oval shows about 4% more surface", "the oval shows slightly more surface"],
  ["roughly 15–20% smaller", "noticeably smaller"],
  ["A note of transparency: SILAVU does not sell lab-grown diamonds. This page is information only", "A note of transparency: this page is information only"],
  ["Choose the stones, the carat, the size and the metal", "Choose the diamond shape, the stone size and the metal"], ["you choose the cut, the carats and the metal", "you choose the diamond shape, the stone size and the metal"],
];
/* Hebrew pages only: text left in English, and labels a screen reader would read out in English */
const HE_PAGE = [
  [/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")Discover the SILAVU knot, the signature shared by MOMENT, ICON and SOUL\. Our jewel(?:le)?ry is hand-finished in Dubai\.(")/g,
    "$1גלו את הקשר של SILAVU, החתימה המשותפת ל־MOMENT, ל־ICON ול־SOUL. התכשיטים שלנו מקבלים גימור בעבודת יד בדובאי.$2"],
  [/placeholder="\+971 · \+972 · email"/g, 'placeholder="+971 · +972 · אימייל"'],
];
/* in running text only (never inside a tag or a script): straight quotes around a Hebrew word, a straight geresh after a Hebrew letter */
const HE_TEXT = [[/(\d)\s?mm(?![\w²³\/])/g, "$1 מ״מ"], [/(\d)\s?cm(?![\w²³\/])/g, "$1 ס״מ"], [/^(\s*)mm(\s*)$/, "$1מ״מ$2"], [/^(\s*)cm(\s*)$/, "$1ס״מ$2"], [/g\/cm³/g, "גרם/סמ״ק"], [/"([א-ת][^"]{0,40})"/g, "״$1״"], [/([א-ת])'(?=[א-ת\s,.;:)?!]|$)/g, "$1׳"]];
const textNodes = (h, fn) => h.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]+>)/).map((x, i) => i % 2 ? x : fn(x)).join("");
/* a number is never left at the end of a line without its unit (running text of every page) */
const UNIT = [[/(\d) (mm²|mm|cm|ct|carats?|karat|grams?)(?![\w-])/g, "$1\u00a0$2"], [/(\d) (מ״מ|ס״מ|ק״מ|קראט|גרם)/g, "$1\u00a0$2"]];
const CERT = [/(aria-label=")(\d{1,2})(?=[A-Za-zא-ת])/g, "$1$2. "];
export function editText(s, { he = false, html = false, cert = false } = {}) {
  for (const [a, b] of HE) if (s.includes(a)) s = s.split(a).join(b);
  for (const [re, to] of HE_RX) s = s.replace(re, to);
  for (const [a, b] of EN) if (s.includes(a)) s = s.split(a).join(b);
  if (html && he) { for (const [re, to] of HE_PAGE) s = s.replace(re, to); s = textNodes(s, (t) => { for (const [re, to] of HE_TEXT) t = t.replace(re, to); return t; }); }
  if (html && cert) s = s.replace(CERT[0], CERT[1]);
  if (html) s = textNodes(s, (t) => { for (const [re, to] of UNIT) t = t.replace(re, to); return t; });
  return s;
}
/* approved English wording, applied after the American-English pass (so the strings are the ones a reader sees) */
const EN_POST = [
  ["The photograph is drawn on here, on your device. It is not uploaded.", "Your photo stays on your device. Nothing is uploaded."],
  ["Double-tap a stone to go close", "Double-tap a stone for a closer look"],
  ["and a specialist answers about your design.", "and a specialist will reply about your design."],
  ["watch your bracelet drawn in three dimensions as you choose", "watch your bracelet take shape in 3D as you choose"],
  ["A line of diamonds designed to her wrist", "A line of diamonds made for her wrist"],
  ["The knuckle decides the way on.", "Your ring should slide comfortably over your knuckle."],
  ["Are fake GIA reports a thing?", "Do fake GIA reports exist?"],
  ["in an ultrasonic?", "in an ultrasonic cleaner?"], ["avoid ultrasonic and steam.", "avoid ultrasonic and steam cleaners."],
  ["Excellent cut makes middling color and clarity look good; poor cut dulls", "An excellent cut makes middling color and clarity look good; a poor cut dulls"],
  ["away from the basin’s drain", "away from the sink drain"], ["by the bed or the basin, away from the drain", "by the bed or the sink, away from the drain"],
  ["Made by hand by skilled craftsmen", "Handcrafted by skilled artisans"], ["skilled craftsmen in Dubai", "skilled artisans in Dubai"],
  ["with three round diamonds between each.", "with three round diamonds between each pair."],
  ["three round brilliants between each\"", "three round brilliants between each pair\""], ["three round brilliants between each<", "three round brilliants between each pair<"],
  /* the button opens a general inquiry about the piece, nothing is reserved */
  ["Reserve this piece", "Inquire about this piece"],
  /* measurements are illustrative estimates, no unverified spread is quoted */
  ["Real stones vary with their proportions, often by 5–10%.", "These are illustrative estimates; actual dimensions vary with each stone’s proportions and cut."],
  ["real stones vary with their proportions, often by 5–10%.", "these are illustrative estimates, and actual dimensions vary with each stone’s proportions and cut."],
];
const RX_POST = [[/אבנים אמיתיות משתנות לפי הפרופורציות שלהן, לא פעם ב[־-](?:<bdi>)?5–10%(?:<\/bdi>)?\./g, "אלה הערכות להמחשה בלבד; המידות בפועל משתנות לפי הפרופורציות והליטוש של כל אבן."]];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
/* test73 only (21 Dec 2026): the inquiry no longer promises a confirmation email (its delivery is not verified), and the
   English metadata names American English, as the copy is */
const T73_POST = [
  [/Your inquiry goes straight to the SILAVU concierge\. Leave an email and a confirmation comes back to you at once\./g, "Your inquiry goes straight to the SILAVU concierge, who will reply personally."],
  [/הפנייה נשלחת ישירות לקונסיירז[׳'] של SILAVU\. השאירו אימייל, ואישור יישלח אליכם מיד\./g, "הפנייה נשלחת ישירות לקונסיירז׳ של SILAVU, ונחזור אליכם באופן אישי."],
  [/\+\((\w+)\.cv\?" "\+\w+\("A confirmation is on its way to","אישור נשלח אליכם אל"\)\+"[^"]*"\+\1\.cv\+"[^"]*":""\)/g, ""],
];
const T73_META = [
  [/(<meta property="og:locale(?::alternate)?" content=")en_GB(")/g, "$1en_US$2"],
  [/("inLanguage":\s*\[?\s*")en-GB(")/g, "$1en-US$2"],
];
export function postDir(dir) {
  let n = 0; if (!fs.existsSync(dir)) return 0; const t73 = path.basename(dir) === "test73";
  for (const f of walk(dir)) { if (!/\.(html|js)$/.test(f)) continue; const a = fs.readFileSync(f, "utf8"); let b = a;
    for (const [x, y] of EN_POST) if (b.includes(x)) b = b.split(x).join(y);
    for (const [re, to] of RX_POST) b = b.replace(re, to);
    if (t73) { for (const [re, to] of T73_POST) b = b.replace(re, to); if (f.endsWith(".html")) for (const [re, to] of T73_META) b = b.replace(re, to); }
    if (a !== b) { fs.writeFileSync(f, b); n++; } }
  return n;
}
export function editDir(dir) {
  let n = 0; if (!fs.existsSync(dir)) return 0;
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of walk(dir)) { const html = f.endsWith(".html"); if (!html && !f.endsWith(".js")) continue;
    const rel = path.relative(dir, f).split(path.sep).join("/"), a = fs.readFileSync(f, "utf8");
    const b = editText(a, { html, he: /(^|\/)he\//.test(rel), cert: /diamonds\/certificates\//.test(rel) }); if (a !== b) { fs.writeFileSync(f, b); n++; } }
  return n;
}
