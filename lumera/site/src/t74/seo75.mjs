/* what a search engine and a shared link see (25 Dec 2026). Nothing here changes how a page looks.
   Every fact comes from the page itself: no price, rating, stock or measurement is added.
   - landings():  a page of its own for each collection and each kind of piece, made from the jewellery page (they were only a filter before,
                  with no address a search engine could keep)
   - seo75():     title, description, sharing picture, structured data, one h1, the pictures' words and sizes, the first picture asked for early
   - hygiene():   on the preview host nothing may be indexed, the older pages at the root included
   The real domain's version of all this is put together by tools/prod.mjs */
import fs from "node:fs";
import path from "node:path";

export const SITE = "https://silavu.com/";
const PUB = new URL("../../public/", import.meta.url), I = { en: 0, he: 1, ar: 2 }, OG = ["en_US", "he_IL", "ar_AE"], LOC = ["en-US", "he", "ar"];
const esc = s => s.replace(/&(?!(?:amp|quot|lt|gt|#\d+);)/g, "&amp;").replace(/"/g, "&quot;"), un = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const text = s => un(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const need = (m, w) => { if (!m) throw new Error("seo75: " + w); return m; };

/* ---------- the words ---------- */
const COL = {
  icon: ["ICON", ["ICON Collection · Diamond Knot Jewelry in 18K Gold · SILAVU", "Our knot. Always. The ICON collection by SILAVU: a diamond knot ring, pendant necklace, stud earrings and a gold knot bracelet in 18K white, yellow and rose gold."],
    ["קולקציית ICON · תכשיטי הקשר ביהלומים · SILAVU", "הקשר שלנו. לתמיד. קולקציית ICON של SILAVU: טבעת, שרשרת תליון ועגילים ביהלומים וצמיד זהב, בזהב 18K לבן, צהוב וורוד."],
    ["مجموعة ICON · مجوهرات عقدة الألماس · SILAVU", "عقدتنا. إلى الأبد. مجموعة ICON من SILAVU: خاتم وعقد وأقراط مرصّعة بالألماس وسوار من الذهب، بالذهب الأبيض والأصفر والوردي عيار 18."]],
  duet: ["DUET", ["DUET Collection · Pear Diamond Jewelry in 18K Gold · SILAVU", "Two, almost touching. Pear-shaped diamonds that face each other in a ring, a bracelet, a necklace and earrings, in 18K white, yellow and rose gold."],
    ["קולקציית DUET · תכשיטי יהלומי טיפה · SILAVU", "שניים, כמעט נוגעים. יהלומים בצורת טיפה שפונים זה אל זה בטבעת, בצמיד, בשרשרת ובעגילים, בזהב 18K לבן, צהוב וורוד."],
    ["مجموعة DUET · مجوهرات بألماس على شكل قطرة · SILAVU", "اثنتان، تكادان تتلامسان. ألماسات على شكل قطرة تتقابل في خاتم وسوار وعقد وأقراط، بالذهب الأبيض والأصفر والوردي عيار 18."]],
  tria: ["TRIA", ["TRIA Collection · Three-Diamond Jewelry in 18K Gold · SILAVU", "Three shapes. One story. A round, an emerald-cut and a pear diamond in smooth gold bezels: a ring, a bracelet, a necklace and drop earrings in 18K gold."],
    ["קולקציית TRIA · תכשיטים בשלושה יהלומים · SILAVU", "שלוש צורות. סיפור אחד. יהלום עגול, אמרלד וטיפה במסגרות זהב חלקות: טבעת, צמיד, שרשרת ועגילים תלויים בזהב 18K."],
    ["مجموعة TRIA · مجوهرات بثلاث ألماسات · SILAVU", "ثلاثة أشكال. قصة واحدة. ألماسة مستديرة وأخرى بقصّة الزمرد وثالثة على شكل قطرة في إطارات ذهبية ملساء: خاتم وسوار وعقد وأقراط متدلية."]],
  sillage: ["SILLAGE", ["SILLAGE Collection · Marquise Diamond Jewelry · SILAVU", "A trail of light. Two flowing gold curves, seven graduated round diamonds and a marquise diamond: a ring, a bracelet, a necklace and earrings in 18K gold."],
    ["קולקציית SILLAGE · תכשיטי יהלום מרקיזה · SILAVU", "שובל של אור. שני קימורי זהב, שבעה יהלומים עגולים בגדלים משתנים ויהלום מרקיזה: טבעת, צמיד, שרשרת ועגילים בזהב 18K."],
    ["مجموعة SILLAGE · مجوهرات بألماس ماركيز · SILAVU", "أثر من نور. منحنيان ذهبيان وسبع ألماسات مستديرة متدرّجة الحجم وألماسة بقصّة ماركيز: خاتم وسوار وعقد وأقراط من الذهب عيار 18."]],
  eclipse: ["ÉCLIPSE", ["ÉCLIPSE Collection · Diamond Circle Jewelry · SILAVU", "One open circle, half in diamonds. The ÉCLIPSE collection by SILAVU: a ring, a bracelet, a necklace and earrings in 18K white, yellow and rose gold."],
    ["קולקציית ÉCLIPSE · תכשיטי עיגול יהלומים · SILAVU", "עיגול אחד פתוח, חציו יהלומים. קולקציית ÉCLIPSE של SILAVU: טבעת, צמיד, שרשרת ועגילים בזהב 18K לבן, צהוב וורוד."],
    ["مجموعة ÉCLIPSE · مجوهرات بدائرة من الألماس · SILAVU", "دائرة واحدة مفتوحة، نصفها ألماس. مجموعة ÉCLIPSE من SILAVU: خاتم وسوار وعقد وأقراط بالذهب الأبيض والأصفر والوردي عيار 18."]],
};
/* a kind of piece: its name on the path, its heading, the line under it, title, description. The line repeats what the jewellery page says of all the pieces */
const CAT = {
  bracelets: [["Bracelets", "SILAVU <em>Bracelets</em>", "Bracelets in 18K gold, each signed by SILAVU and made to order by hand in Dubai.", "Diamond and Gold Bracelets in 18K Gold · SILAVU", "Diamond bracelets in 18K white, yellow and rose gold: ICON, DUET, TRIA, SILLAGE, ÉCLIPSE and the CADENCE tennis bracelet, each made to order by SILAVU."],
    ["צמידים", "צמידי <em>SILAVU</em>", "צמידים בזהב 18K, כל אחד חתום SILAVU ומיוצר לפי הזמנה בעבודת יד בדובאי.", "צמידי יהלומים וצמידי זהב 18K · SILAVU", "צמידי יהלומים בזהב 18K לבן, צהוב וורוד: ICON, DUET, TRIA, SILLAGE, ÉCLIPSE וצמיד הטניס CADENCE. כל צמיד נוצר לפי הזמנה."],
    ["الأساور", "أساور <em>SILAVU</em>", "أساور في ذهب عيار 18، تحمل كل قطعة منها توقيع SILAVU وتُصنع يدويًا عند الطلب في دبي.", "أساور الألماس والذهب عيار 18 · SILAVU", "أساور من الألماس بالذهب الأبيض والأصفر والوردي عيار 18: ICON وDUET وTRIA وSILLAGE وÉCLIPSE وسوار التنس CADENCE، تُصنع عند الطلب."]],
  necklaces: [["Necklaces", "SILAVU <em>Necklaces</em>", "Necklaces in 18K gold, each signed by SILAVU and made to order by hand in Dubai.", "Diamond Necklaces in 18K Gold · SILAVU", "Diamond necklaces on a fine 18K gold chain: the ICON knot pendant, DUET, TRIA, SILLAGE and ÉCLIPSE, in white, yellow and rose gold. Made to order."],
    ["שרשראות", "שרשראות <em>SILAVU</em>", "שרשראות בזהב 18K, כל אחת חתומה SILAVU ומיוצרת לפי הזמנה בעבודת יד בדובאי.", "שרשראות יהלומים בזהב 18K · SILAVU", "שרשראות יהלומים עדינות בזהב 18K: תליון הקשר של ICON, וכן DUET, TRIA, SILLAGE ו־ÉCLIPSE, בזהב לבן, צהוב וורוד. נוצרות לפי הזמנה."],
    ["العقود", "عقود <em>SILAVU</em>", "عقود في ذهب عيار 18، تحمل كل قطعة منها توقيع SILAVU وتُصنع يدويًا عند الطلب في دبي.", "عقود الألماس من الذهب عيار 18 · SILAVU", "عقود من الألماس على سلسلة رفيعة من الذهب عيار 18: قلادة عقدة ICON وDUET وTRIA وSILLAGE وÉCLIPSE، بالذهب الأبيض والأصفر والوردي."]],
  earrings: [["Earrings", "SILAVU <em>Earrings</em>", "Earrings in 18K gold, each pair signed by SILAVU and made to order by hand in Dubai.", "Diamond Earrings in 18K Gold: Studs and Drops · SILAVU", "Diamond earrings in 18K white, yellow and rose gold: ICON knot studs, DUET pear diamonds, TRIA drops, SILLAGE and ÉCLIPSE. Each pair is made to order."],
    ["עגילים", "עגילי <em>SILAVU</em>", "עגילים בזהב 18K, כל זוג חתום SILAVU ומיוצר לפי הזמנה בעבודת יד בדובאי.", "עגילי יהלומים בזהב 18K, צמודים ותלויים · SILAVU", "עגילי יהלומים בזהב 18K לבן, צהוב וורוד: ICON הצמודים, יהלומי הטיפה של DUET, עגילי TRIA התלויים, SILLAGE ו־ÉCLIPSE. כל זוג נוצר לפי הזמנה."],
    ["الأقراط", "أقراط <em>SILAVU</em>", "أقراط في ذهب عيار 18، يحمل كل زوج منها توقيع SILAVU ويُصنع يدويًا عند الطلب في دبي.", "أقراط الألماس من الذهب عيار 18 · SILAVU", "أقراط من الألماس بالذهب الأبيض والأصفر والوردي عيار 18: أقراط ICON الثابتة وDUET وTRIA المتدلية وSILLAGE وÉCLIPSE. كل زوج يُصنع عند الطلب."]],
  engagement: [["Engagement rings", "Engagement <em>rings</em>", "Engagement rings in 18K gold, each signed by SILAVU and made to order by hand in Dubai.", "Diamond Engagement Rings in 18K Gold · SILAVU", "Engagement rings by SILAVU: VOW, an oval diamond solitaire, and PROMISE, a single baguette diamond in a sculpted band. White, yellow or rose 18K gold."],
    ["טבעות אירוסין", "טבעות <em>אירוסין</em>", "טבעות אירוסין בזהב 18K, כל אחת חתומה SILAVU ומיוצרת לפי הזמנה בעבודת יד בדובאי.", "טבעות אירוסין עם יהלום בזהב 18K · SILAVU", "טבעות האירוסין של SILAVU: VOW, סוליטר עם יהלום אובלי, ו־PROMISE, יהלום בגט יחיד בחישוק פיסולי. בזהב 18K לבן, צהוב או ורוד."],
    ["خواتم الخطوبة", "خواتم <em>الخطوبة</em>", "خواتم خطوبة في ذهب عيار 18، يحمل كل خاتم توقيع SILAVU ويُصنع يدويًا عند الطلب في دبي.", "خواتم خطوبة بالألماس من الذهب عيار 18 · SILAVU", "خواتم الخطوبة من SILAVU: ‏VOW سوليتير بألماسة بيضاوية، وPROMISE بألماسة باغيت واحدة في حلقة نحتية. ذهب أبيض أو أصفر أو وردي عيار 18."]],
};
const JEWELRY = ["Jewelry", "תכשיטים", "المجوهرات"];
/* pages by their path without the language: [title, description] per language; "" keeps the page's own */
const HOME = [["SILAVU · Fine Jewelry, Made to Be Lived In", "SILAVU is a private fine jewelry house. Diamond rings, necklaces, earrings and bracelets in 18K white, yellow and rose gold, made to be lived in."],
  ["SILAVU · תכשיטי יוקרה, שנולדו להיענד", "SILAVU, בית פרטי לתכשיטי יוקרה. טבעות, שרשראות, עגילים וצמידי יהלומים בזהב 18K לבן, צהוב וורוד, שנולדו להיענד."],
  ["SILAVU · مجوهرات راقية، صُنعت لترافق حياتكم", "SILAVU، دار خاصة للمجوهرات الراقية. خواتم وعقود وأقراط وأساور من الألماس بالذهب الأبيض والأصفر والوردي عيار 18، صُنعت لترافق حياتكم."]];
const PAGE = {
  "about/": [["", "SILAVU is a private fine jewelry house founded by graphic designer Ariel Silas. Our jewelry is hand-finished in Dubai and made to be lived in."], ["", "SILAVU, בית פרטי לתכשיטי יוקרה שייסד המעצב הגרפי אריאל סיילס. התכשיטים שלנו מקבלים גימור יד בדובאי ונולדו להיענד."], ["", "SILAVU دار خاصة للمجوهرات الراقية أسّسها مصمّم الغرافيك Ariel Silas. مجوهراتنا تُشطَّب يدويًا في دبي وصُنعت لترافق حياتكم."]],
  "jewellery/": [["", "The SILAVU collection in 18K gold: diamond rings, bracelets, necklaces and earrings from ICON, DUET, TRIA, SILLAGE and ÉCLIPSE, each made to order."], ["", "קולקציית SILAVU בזהב 18K: טבעות, צמידים, שרשראות ועגילי יהלומים של ICON, DUET, TRIA, SILLAGE ו־ÉCLIPSE. כל תכשיט נוצר לפי הזמנה."], ["", "مجموعة SILAVU من الذهب عيار 18: خواتم وأساور وعقود وأقراط من الألماس ضمن ICON وDUET وTRIA وSILLAGE وÉCLIPSE، تُصنع عند الطلب."]],
  "jewellery/rings/": [["Diamond Rings in White, Yellow and Rose Gold · SILAVU", ""], ["טבעות יהלומים בזהב לבן, צהוב וורוד · SILAVU", ""], ["خواتم ألماس بالذهب الأبيض والأصفر والوردي · SILAVU", ""]],
  "guide/": [["Jewelry Guide: Ring Size, Diamonds, Gold and Care · SILAVU", "The SILAVU jewelry guide: find your ring or bracelet size step by step, and read about diamonds, gemstones, gold and care in plain words."], ["", ""], ["دليل المجوهرات: المقاسات والألماس والذهب والعناية · SILAVU", ""]],
  "guide/gemstones/": [["Gemstones Guide: Hardness, Everyday Wear and Cleaning · SILAVU", ""], ["", ""], ["", ""]],
  "guide/jewellery-care/": [["How to Clean Jewelry at Home: Gold, Diamonds, Pearls · SILAVU", "Choose your stone and metal and see what is safe: soap and water, ultrasonic, steam or heat. Six simple steps for cleaning gold, diamonds and pearls at home."], ["איך מנקים תכשיטים בבית: זהב, יהלומים ופנינים · SILAVU", ""], ["كيف تنظّفون المجوهرات في المنزل: الذهب والألماس · SILAVU", ""]],
  "guide/diamonds/": [["", ""], ["", ""], ["كيف تختارون الألماس: الأشكال والقيراط والمعايير الأربعة · SILAVU", ""]],
  "guide/bracelet-size/": [["", "Find your bracelet size at home: measure around the wrist and see the length that sits comfortably, for a chain bracelet and for a tennis bracelet."], ["", "איך מודדים מידת צמיד בבית: מודדים סביב פרק היד ורואים איזה אורך יושב בנוחות, לצמיד שרשרת ולצמיד טניס."], ["", "اعرفوا مقاس السوار في المنزل: قيسوا حول المعصم واعرفوا الطول المريح، لسوار السلسلة ولسوار التنس."]],
  "guide/ring-size/": [["", ""], ["", "שתי דרכים למצוא בבית את מידת הטבעת: להניח על המסך טבעת שמתאימה לכם, או למדוד את האצבע עם רצועת נייר."], ["", "طريقتان لمعرفة مقاس الخاتم في المنزل: ضعوا على الشاشة خاتمًا يناسبكم، أو قيسوا الإصبع بشريط من الورق."]],
};
/* pieces whose own words run past what a search result shows, or fall far short of it; the geometry stays exactly as the page tells it */
const LONG = {
  "vow-oval-diamond-ring": ["An oval diamond solitaire engagement ring in 18K white, yellow or rose gold, made to order by SILAVU.", "טבעת אירוסין סוליטר עם יהלום אובלי, בזהב 18K לבן, צהוב או ורוד. נוצרת לפי הזמנה.", "خاتم خطوبة سوليتير تتوسطه ألماسة بيضاوية، بالذهب الأبيض أو الأصفر أو الوردي عيار 18. يُصنع عند الطلب."],
  "sillage-diamond-ring": ["Two flowing gold curves with an open space between them: seven graduated round diamonds along the lower one and a marquise diamond in the opening."],
  "sillage-diamond-bracelet": ["A slender rigid bracelet that parts into two curves at the front, with seven graduated round diamonds and an angled marquise diamond in the opening."],
  "sillage-diamond-necklace": ["A slender pendant of two gold curves on a fine chain, with seven graduated round diamonds and an angled marquise diamond in the opening."],
  "sillage-diamond-earrings": ["Earrings that sit close to the lobe, drawn in two gold curves with seven graduated round diamonds and a marquise diamond in each opening."],
  "eclipse-diamond-ring": ["An open gold circle on a slender band: nine graduated round diamonds along its left side and a larger round diamond in a gold bezel inside."],
  "eclipse-diamond-bracelet": ["An open gold circle on a fine chain: sixteen graduated round diamonds along its left side and a larger round diamond in a gold bezel inside."],
  "eclipse-diamond-necklace": ["An open gold circle held at two points by a fine chain: sixteen graduated round diamonds and a larger round diamond in a gold bezel inside."],
  "eclipse-diamond-earrings": ["A mirrored pair of open gold circles, flat on the lobe, each with nine graduated round diamonds and a larger round diamond in a gold bezel."],
};
const IN18 = [" in 18K Gold", " בזהב 18K", " من الذهب عيار 18"], HAS = [/\bgold\b/i, /זהב/, /ذهب/], ANY = ["In 18K white, yellow or rose gold.", "בזהב 18K לבן, צהוב או ורוד.", "بالذهب الأبيض أو الأصفر أو الوردي عيار 18."], ASK = ["Price on request.", "מחיר לפי בקשה.", "السعر عند الطلب."];
const METAL = { w: [" in 18K white gold", " בזהב לבן 18K", " من الذهب الأبيض عيار 18"], y: [" in 18K yellow gold", " בזהב צהוב 18K", " من الذهب الأصفر عيار 18"], r: [" in 18K rose gold", " בזהב ורוד 18K", " من الذهب الوردي عيار 18"] }, WORN = [", worn", ", בענידה", "، أثناء الارتداء"], COMMA = [", ", ", ", "، "];
const CARD = { home: ["A black panther with amber eyes behind a woman's hands, which wear five SILAVU white gold diamond rings", "פנתרה שחורה עם עיני ענבר מאחורי ידיים של אישה, ועליהן חמש טבעות יהלומים של SILAVU בזהב לבן", "نمر أسود بعينين كهرمانيتين خلف يدي امرأة تزيّنهما خمسة خواتم ألماس من SILAVU بالذهب الأبيض"], jewellery: ["A woman in a white jacket wears the SILAVU DUET necklace with two pear diamonds", "אישה בז׳קט לבן עונדת את שרשרת DUET של SILAVU עם שני יהלומי טיפה", "امرأة بسترة بيضاء ترتدي عقد DUET من SILAVU بألماستين على شكل قطرة"] };

/* ---------- small tools ---------- */
const sizes = new Map();
/* a picture's own width and height, from its file's first bytes */
function size(rel) { if (sizes.has(rel)) return sizes.get(rel); let r = null; const f = new URL(rel, PUB);
  if (fs.existsSync(f)) { const b = fs.readFileSync(f);
    if (b.toString("latin1", 0, 4) === "RIFF") { const k = b.toString("latin1", 12, 16); r = k === "VP8X" ? [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)] : k === "VP8L" ? (v => [1 + (v & 0x3fff), 1 + (v >>> 14 & 0x3fff)])(b.readUInt32LE(21)) : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; }
    else if (b[0] === 0x89) r = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b[0] === 0xff) for (let i = 2; i < b.length;) { if (b[i] !== 0xff) { i++; continue; } const m = b[i + 1]; if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { r = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; } i += 2 + b.readUInt16BE(i + 2); } }
  sizes.set(rel, r); return r; }
const markup = (x, f) => x.split(/(<(?:script|style|svg|noscript)\b[\s\S]*?<\/(?:script|style|svg|noscript)>)/).map((s, i) => i % 2 ? s : f(s)).join("");
/* each piece's name and what it is, in its own page's words: "SILAVU VOW · Oval Diamond Engagement Ring" */
export function catalog(from) { const C = { en: {}, he: {}, ar: {} };
  for (const l of ["en", "he", "ar"]) { const d = path.join(from, l === "en" ? "" : l, "jewellery"); if (!fs.existsSync(d)) continue;
    for (const s of fs.readdirSync(d)) { const f = path.join(d, s, "index.html"); if (!fs.existsSync(f)) continue; const x = fs.readFileSync(f, "utf8"), m = x.match(/<main class="rg"[^>]*\bdata-p="[^"]*\/([a-z]+)-"/); if (!m) continue;
      const [name, kind] = un(x.match(/<title[^>]*>([^<]*)<\/title>/)[1]).split(" · "), img = x.match(/<main class="rg"[^>]*\bdata-g="(\w)"/)[1];
      C[l][m[1]] = { id: m[1], slug: s, name, kind, g: img, plain: /<main class="rg"[^>]*\bdata-s=/.test(x) }; } }
  return C; }
const low = (k, l) => l === "en" ? k[0].toLowerCase() + k.slice(1).replace(/\b(?!Pavé|SILAVU)[A-Z](?=[a-zé])/g, c => c.toLowerCase()) : k;
const phrase = (p, l) => `${p.name}${COMMA[I[l]]}${low(p.kind, l)}`;

const setMeta = (x, attr, name, v) => { const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`, "g"); if (re.test(x)) return x.replace(re, (m, a, b) => a + esc(v) + b); return x.replace(/<meta name="twitter:card"/, () => `<meta ${attr}="${name}" content="${esc(v)}">\n<meta name="twitter:card"`); };
function head(x, l, { title, desc, img, alt }) { const n = I[l];
  if (title) { x = x.replace(/<title([^>]*)>[^<]*<\/title>/, (m, a) => `<title${/data-en=/.test(a) ? ` data-en="${esc(HOME[l === "ar" ? 2 : 0][0])}" data-he="${esc(HOME[1][0])}"` : a}>${esc(title)}</title>`); for (const [a, k] of [["property", "og:title"], ["name", "twitter:title"]]) x = setMeta(x, a, k, title); }
  if (desc) for (const [a, k] of [["name", "description"], ["property", "og:description"], ["name", "twitter:description"]]) x = setMeta(x, a, k, desc);
  if (img) { x = x.replace(/\s*<meta (?:property|name)="(?:og:image(?::[\w]+)?|twitter:image(?::alt)?)"[^>]*>/g, ""); const w = `<meta property="og:image" content="${img}">\n<meta property="og:image:type" content="image/jpeg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="${esc(alt)}">\n`; x = x.replace(/<meta name="twitter:card"[^>]*>/, m => `${w}${m}\n<meta name="twitter:image" content="${img}">\n<meta name="twitter:image:alt" content="${esc(alt)}">`); }
  /* every page names the other two languages the same way */
  x = x.replace(/\s*<meta property="og:locale:alternate"[^>]*>/g, "").replace(/<meta property="og:locale" content="[^"]*">/, () => `<meta property="og:locale" content="${OG[n]}">${OG.filter((o, i) => i !== n).map(o => `\n<meta property="og:locale:alternate" content="${o}">`).join("")}`);
  return x; }

/* ---------- the pages of the collections and of the kinds of piece ---------- */
export const LANDINGS = [...Object.keys(COL), ...Object.keys(CAT)];
export function landings(x, l, chrome) { const n = I[l], out = [];
  /* the page stands one folder deeper than the jewellery page, and takes the menu's script of that depth */
  x = x.replace(/(["'(=,\s])((?:\.\.\/)+)(?=\w)/g, "$1../$2"); const was = need(x.match(/<script src="[^"]*\/(chrome\w+\.js)"/), "the menu's script")[1]; x = x.replace(was, chrome);
  for (const key of LANDINGS) { const col = COL[key], cat = CAT[key]; let y = x; const put = (re, to, w) => { need(re.test(y), key + ": " + w); y = y.replace(re, to); };
    const name = col ? col[0] : cat[n][0], fits = li => col ? li.includes(` data-col="${key}"`) : new RegExp(` data-cat="[^"]*\\b${key}\\b`).test(li);
    let count = 0; const slugs = [];
    y = y.replace(/<li class="c" data-id="[^"]*"[^>]*>[\s\S]*?<\/li>/g, li => { const open = li.match(/^<li[^>]*>/)[0]; if (!fits(open)) return li.replace(/^<li class="c"/, '<li hidden class="c"'); slugs.push(li.match(/jewellery\/([\w-]+)\//)[1]); return count++ || col ? li : li.replace(' loading="lazy"', ' fetchpriority="high"'); });
    y = y.replace(/(<li class="oth f74"[\s\S]*?<img [^>]*?) fetchpriority="high"/, '$1 loading="lazy"').replace(/<li class="(?=(?:ed|oth|art|c mk)\b)/g, '<li hidden class="'); if (col) put(new RegExp(`(<section class="set g" data-col="${key}") hidden`), "$1", "the set");
    /* one heading, the page's own; the others are for the filter and stay hidden */
    if (col) { put(/<div data-h="">/, '<div data-h="" hidden>', "the heading"); y = y.replace(/<div data-h="">|<div data-h="" hidden>[\s\S]*?<\/div>/, m => m.replace(/<(\/?)h1\b/g, "<$1h2")); put(new RegExp(`(<div data-h="${key}" class="h74") hidden>`), "$1>", "the banner"); }
    else put(/<div data-h="">([\s\S]*?)<\/div>/, (m, a) => `<div data-h="@"><h1>${cat[n][1]}</h1><p>${cat[n][2]}</p></div><div data-h="" hidden>${a.replace(/<(\/?)h1\b/g, "<$1h2")}</div>`, "the heading");
    y = y.replace(/<div data-h="(\w+)" class="h74"[\s\S]*?<\/p><\/div><\/div>/g, (m, k) => k === key ? m.replace(' loading="lazy"', ' fetchpriority="high"') : m.replace(/<(\/?)h1\b/g, "<$1h2"));
    put(/(<nav class="cr"[^>]*><a href="((?:\.\.\/)+)[^"]*"[^>]*>SILAVU<\/a><i><\/i>)<b[^>]*>([^<]*)<\/b>/, (m, a, up, b) => `${a}<a href="../">${b}</a><i></i><b${col ? ' dir="ltr"' : ""}>${name}</b>`, "the path");
    if (!col) y = y.replace(/(<button type="button" data-f="" aria-pressed=")true/, "$1false").replace(`data-f="${key}" aria-pressed="false"`, `data-f="${key}" aria-pressed="true"`); else y = y.replace(/(<button type="button" data-f="" aria-pressed=")true/, "$1false");
    y = y.replace(/<span class="rgn">\d+<\/span>/g, `<span class="rgn">${count}</span>`); if (count < 4) put(/<ul class="gr\b/, '<ul class="few gr', "the row");
    /* the filter starts from this page's own choice; every other choice is written on the address as before */
    put(/c0=U\.get\("c"\)\|\|"",k0=U\.get\("collection"\)\|\|"";/, `c0=U.get("c")||"",k0=U.get("collection")||"";if(!c0&&!k0){c0="${cat ? key : ""}";k0="${col ? key : ""}"}`, "the filter");
    put(/if\(F\.cat\|\|F\.col\)\{apply\(\);var cb/, "{apply();var cb", "the filter's first run");
    put(/if\(F\.col\)u\.searchParams\.set\("collection",F\.col\);else if\(F\.cat\)u\.searchParams\.set\("c",F\.cat\);/, `if(F.col!=="${col ? key : ""}"||F.cat!=="${cat ? key : ""}"){if(F.col)u.searchParams.set("collection",F.col);else u.searchParams.set("c",F.cat||"all")}`, "the filter's address");
    if (cat) put(/x\.hidden=x\.getAttribute\("data-h"\)!==F\.col/, `x.hidden=x.getAttribute("data-h")!==(F.col||(F.cat==="${key}"?"@":""))`, "the filter's heading");
    y = y.replace('new URLSearchParams(location.search).get("c")||""', `new URLSearchParams(location.search).get("c")||(/[?&]collection=/.test(location.search)?"":"${cat ? key : "col"}")`);
    y = y.replace(/<\/head>/, () => `<style>${l === "ar" ? HEAD2.replace("Assistant", '"IBM Plex Sans Arabic"') : HEAD2}</style></head>`);
    /* the address, the languages, the words */
    y = y.replace(/(https:\/\/silavu\.com\/(?:he\/|ar\/)?jewellery\/)(?=")/g, `$1${key}/`);
    out.push([key, y, { key, name, slugs, title: (col ? col[n + 1] : cat[n].slice(3))[0], desc: (col ? col[n + 1] : cat[n].slice(3))[1] }]); }
  return out; }
/* the general heading, shown when a reader lets go of the page's own filter, looks as it does on the jewellery page */
const HEAD2 = 'html body .rg .in>[data-h=""]>h2{font:300 clamp(28px,3.8vw,54px)/1.12 Jost,Assistant,sans-serif;letter-spacing:var(--t1);text-transform:uppercase;margin:0 0 16px;color:var(--ink)}html body .rg .in>[data-h=""]>h2 em{font-style:normal;color:var(--em)}@media(max-width:760px){html body .rg .in>[data-h=""]>h2{font-size:28px}}';
/* links that asked the jewellery page for one collection or kind now lead to its own page */
export const toLandings = x => x.replace(/jewellery\/\?collection=(icon|duet|tria|sillage|eclipse)(?=["'#])/g, "jewellery/$1/").replace(/jewellery\/\?c=(rings|bracelets|necklaces|earrings|engagement)(?=["'#])/g, "jewellery/$1/");

/* ---------- structured data ---------- */
const ORG = { "@id": SITE + "#organization" }, WEB = { "@id": SITE + "#website" };
/* the knot, as the house's own icon file has it */
const LOGO = { "@type": "ImageObject", url: SITE + "icon-512.png", width: 512, height: 512 };
const orgMini = { "@type": "Organization", ...ORG, name: "SILAVU", url: SITE, logo: LOGO };
const crumbs = (url, list) => ({ "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: list.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
const list = (ps, L) => ({ "@type": "ItemList", numberOfItems: ps.length, itemListElement: ps.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${L}jewellery/${p.slug}/`, name: `${p.name} · ${p.kind}` })) });

export function seo75(x, { rel, next, C, HOST, src, land }) {
  if (!/<title/.test(x) || /http-equiv="refresh"/.test(x)) return x;
  const l = (x.match(/<html[^>]*?\blang="(\w\w)/) || [])[1] || "en", n = I[l], L = l === "en" ? "" : l + "/", key = rel.replace(/^(?:he|ar)\//, "").replace(/index\.html$/, ""), url = need(x.match(/<link rel="canonical" href="([^"]*)"/), rel + ": canonical")[1];
  if (url !== SITE + L + key) throw new Error(`seo75: ${rel} names ${url} as its address`);
  const slug = (key.match(/^jewellery\/([\w-]+)\/$/) || [])[1], P = Object.values(C[l]).find(p => p.slug === slug), all = C[l], og = k => `${HOST}p74/o/${k}.jpg`;
  const old = { title: un(need(x.match(/<title[^>]*>([^<]*)<\/title>/), "title")[1]), desc: un(need(x.match(/<meta name="description" content="([^"]*)"/), "description")[1]) };
  /* 1. title, description, sharing picture */
  let m = { title: old.title.replace(/ \| SILAVU$/, " · SILAVU"), desc: old.desc };
  if (land) Object.assign(m, { title: land.title, desc: land.desc, img: COL[land.key] || CAT[land.key] ? og(land.key) : "", alt: `SILAVU ${land.name}` });
  else if (next) Object.assign(m, { title: HOME[n][0], desc: HOME[n][1], img: og("home"), alt: CARD.home[n] });
  else if (P) { let t = `${P.name} · ${P.kind}`; if (!HAS[n].test(P.kind) && (t + IN18[n]).length <= 62) t += IN18[n]; else if (l === "en" && /^Gold /.test(P.kind)) t = `${P.name} · 18K ${P.kind}`;
    let d = old.desc.replace(ASK[n], "").trim(); if (LONG[slug] && LONG[slug][n]) d = LONG[slug][n]; const add = s => { if ((d + " " + s).length <= 158) d += " " + s; };
    if (!/18/.test(d)) add(ANY[n]); add(ASK[n]);
    Object.assign(m, { title: t, desc: d, img: `${HOST}p74/s/${slug}-white.jpg`, alt: phrase(P, l) + METAL.w[n] }); }
  else { const o = (PAGE[key] || [])[n] || ["", ""]; if (o[0]) m.title = o[0]; if (o[1]) m.desc = o[1];
    if (key === "jewellery/") Object.assign(m, { img: og("jewellery"), alt: CARD.jewellery[n] }); else if (key === "jewellery/rings/") Object.assign(m, { img: og("rings"), alt: phrase(all.duet, l) + METAL.w[n] + WORN[n] });
    else if (/^guide\//.test(key)) Object.assign(m, { img: og("guide"), alt: phrase(all.muse, l) + METAL.w[n] + WORN[n] }); else if (key === "design-your-tennis-bracelet/") Object.assign(m, { img: `${HOST}p74/s/${all.cadence.slug}-white.jpg`, alt: phrase(all.cadence, l) + METAL.w[n] }); }
  x = head(x, l, m);

  /* 2. one h1 */
  if (key === "jewellery/" || land) x = x.replace(/<div data-h="\w+" class="h74" hidden>[\s\S]*?<\/p><\/div><\/div>/g, s => s.replace(/<(\/?)h1\b/g, "<$1h2"));
  if (/^guide\/(?:ring|bracelet)-size\//.test(key)) x = x.replace(/<section class="sc"[^>]* hidden>[\s\S]*?<\/section>/g, s => s.replace(/<(\/?)h1\b/g, "<$1h2"));
  if (next) x = x.replace(/(<div class="hi75"[^>]*><h1>)[^<]*/, (q, a) => a + HOME[n][0]);

  /* 3. what each picture shows, and its size */
  const up = next ? "" : need(x.match(/(?:href|src)="((?:\.\.\/)+)p7[34]\//), "the way up")[1];
  x = markup(x, s => s.replace(/<img\b[^>]*>/g, t => { const at = k => (t.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1], u = (at("src") || at("data-src") || at("data-l") || at("data-s73") || (at("srcset") || at("data-srcset") || "").split(" ")[0] || "").replace(/^(?:\.\.\/)+/, "").split("?")[0];
    const g = u.match(/^p7[34]\/[gmz]\/([a-z]+)(?:-(plain))?(?:-([wyr])-(\w+))?-\d+\.webp$/), p = g && all[g[1]];
    if (p && at("alt") === "") { const v = g[4] || "worn", kind = g[2] ? { ...p, kind: PLAIN[n] } : p; t = t.replace(/\salt=""/, ` alt="${esc(phrase(kind, l) + (v === "worn" ? WORN[n] : ""))}"`); }
    if (P && p === P && g[3] && at("data-alt-he") !== undefined) { const v = at("alt").split(COMMA[n]).slice(1).join(COMMA[n]), w = at("data-alt-he").split(", ").slice(1).join(", "), H = C.he[g[1]]; t = t.replace(/\salt="[^"]*"/, ` alt="${esc(phrase(P, l) + METAL[g[3]][n] + COMMA[n] + v)}"`).replace(/\sdata-alt-he="[^"]*"/, ` data-alt-he="${esc(phrase(H, "he") + METAL[g[3]][1] + ", " + w)}"`); }
    if (u && !/\swidth="/.test(t)) { const z = size(u); if (z) t = t.replace(/^<img/, `<img width="${z[0]}" height="${z[1]}"`); }
    return t; }));
  /* a change of gold changes the words with it */
  if (P) { need(x.includes("n.alt=o.alt;"), "the gallery's words"); x = x.replace("n.alt=o.alt;", 'n.alt=alt75(o.alt,g,M.getAttribute("data-s"));').replace(/<\/head>/, () => `<script>${ALT(l, P)}</script></head>`); }
  else if (/id="rg73js"/.test(x)) x = x.replace('im=new Image;im.alt="";', "im=new Image;im.alt=old.alt;");
  /* until a picture has arrived its words are not painted over the page */
  x = x.replace(/<\/head>/, () => "<style>img{color:transparent}</style></head>");

  /* 4. the first picture is asked for before the page's long style sheets are read */
  { const pic = next ? need(x.match(/<div class="cz75"><picture>[\s\S]*?<\/picture>/), "the hero")[0] : land && COL[land.key] ? need(x.match(new RegExp(`<div data-h="${land.key}" class="h74">[\\s\\S]*?</picture>`)), "the banner")[0] : key === "jewellery/" ? need(x.match(/<li class="oth f74"[\s\S]*?<\/picture>/), "the first film")[0] : P || land ? need(x.match(/<img\b[^>]*fetchpriority="high"[^>]*>/), "the first picture")[0] : "";
    if (pic) { const s = pic.match(/<source[^>]*media="([^"]*)"[^>]*srcset="([^"]*)"(?:[^>]*sizes="([^"]*)")?/), i = pic.match(/<img\b[^>]*>/)[0], a = k => (i.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1], link = (set, sz, md) => `<link rel="preload" as="image" fetchpriority="high"${/\s\d+w/.test(set) ? ` imagesrcset="${set}" imagesizes="${sz || "100vw"}"` : ` href="${set}"`}${md ? ` media="${md}"` : ""}>`;
      const w = s ? link(s[2], s[3], s[1]) + "\n" + link(a("srcset") || a("src"), a("sizes"), OTHER[s[1]] || need(0, "no opposite for " + s[1])) : link(a("srcset") || a("src"), a("sizes"));
      /* the home page's addresses are counted from its <base>, so there the line stands after it */
      x = next ? x.replace(/<link rel="preload" as="font"/, q => `${w}\n${q}`) : x.replace(/<meta name="viewport"[^>]*>/, q => `${q}\n${w}`); } }

  /* the letters' code comes first of all, before any script */
  x = x.replace(/<meta charset="utf-8">\s*/i, "").replace(/<head>/, () => '<head><meta charset="utf-8">');

  /* 5. structured data */
  const LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, page = { "@type": "WebPage", "@id": url, url, name: m.title, description: m.desc, inLanguage: LOC[n], isPartOf: WEB, publisher: ORG };
  const graph = g => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`, set = g => { x = x.replace(LD, ""); x = x.replace(/<\/head>/, () => graph(g) + "</head>"); };
  const was = [...x.matchAll(LD)].flatMap(q => { const j = JSON.parse(q[1]); return j["@graph"] || [j]; }), pick = t => was.find(o => o["@type"] === t), home = ["SILAVU", SITE + L], shop = [JEWELRY[n], `${SITE}${L}jewellery/`];
  if (next) { const ps = [...new Set([...x.slice(x.indexOf("<main")).split("</main>")[0].matchAll(/jewellery\/([\w-]+)\/["#]/g)].map(q => q[1]))].map(s => Object.values(all).find(p => p.slug === s)).filter(Boolean), o = need(pick("Organization"), "organization");
    set([{ ...o, "@id": ORG["@id"], logo: LOGO, image: og("home"), description: HOME[0][1], email: "concierge@silavu.com", founder: { "@type": "Person", name: "Ariel Silas" }, contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: "+972534308866", email: "concierge@silavu.com", availableLanguage: ["English", "Hebrew", "Arabic"] } },
      { ...need(pick("WebSite"), "website"), inLanguage: ["en", "he", "ar"] }, { ...page, about: ORG, primaryImageOfPage: { "@type": "ImageObject", url: og("home"), width: 1200, height: 630 } }, { ...list(ps, L), "@id": url + "#jewellery", name: "SILAVU" }]); }
  else if (P) { const o = need(pick("Product"), "product"), dl = need(x.match(/<dl class="sp">[\s\S]*?<\/dl>/), "the piece's facts")[0], facts = [...dl.matchAll(/<div([^>]*)><dt[^>]*>([\s\S]*?)<\/dt><dd[^>]*>([\s\S]*?)<\/dd>/g)].filter(q => !/class="vp"/.test(q[1])).map(q => [text(q[2]), text(q[3]), q[3]]), ref = facts.find(f => /^SLV·/.test(f[1])), views = (o.image || []).map(i => i.match(/-w-(\w+)-1254\.webp$/)).filter(Boolean).map(q => q[1]), pics = g => views.map(v => `${HOST}${src(P.id, g, v)}-1254.webp`);
    const gold = g => METAL[g][n].replace(/^ (?:in |من )?/, "").replace(/^ב(?=זהב)/, ""), name = o.name;
    set([orgMini, { "@type": "ProductGroup", "@id": url + "#product", productGroupID: ref ? ref[1] : slug, name, url, description: m.desc, image: pics("w"), category: o.category, brand: { "@type": "Brand", name: "SILAVU" }, manufacturer: ORG, variesBy: ["https://schema.org/material"],
      additionalProperty: facts.filter(f => !/<span data-is/.test(f[2]) && !/^SLV·/.test(f[1])).map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
      hasVariant: ["w", "y", "r"].map(g => ({ "@type": "Product", "@id": `${url}#${{ w: "white", y: "yellow", r: "rose" }[g]}`, name: `${name}${COMMA[n]}${gold(g)}`, material: gold(g), image: pics(g)[0], url, inProductGroupWithID: ref ? ref[1] : slug })) },
      { ...page, mainEntity: { "@id": url + "#product" }, breadcrumb: { "@id": url + "#breadcrumb" }, primaryImageOfPage: { "@type": "ImageObject", url: m.img, width: 1200, height: 630 } }, crumbs(url, trail(x, l, L, home, shop, o.name, url))]); }
  else if (land) { const ps = land.slugs.map(s => Object.values(all).find(p => p.slug === s)); set([orgMini, { ...page, "@type": "CollectionPage", breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: list(ps, L) }, crumbs(url, [home, shop, [land.name, url]])]); }
  else if (key === "guide/" || /^guide\/(?:ring|bracelet)-size\/$/.test(key)) { const g = GUIDE[n], own = key === "guide/" ? [] : [[text(m.title.replace(" · SILAVU", "")), url]]; set([orgMini, { ...page, "@type": key === "guide/" ? "CollectionPage" : "WebPage", breadcrumb: { "@id": url + "#breadcrumb" } }, crumbs(url, [home, [g, `${SITE}${L}guide/`], ...own]), ...was.filter(o => o["@type"] === "FAQPage")]); }
  else if (/^guide\//.test(key)) set([orgMini, ...was.map(o => JSON.parse(JSON.stringify(o).split(HOST + "test75/").join(SITE).split(HOST + "test74/").join(SITE))).map(o => o["@type"] === "BreadcrumbList" ? { ...o, "@id": url + "#breadcrumb" } : o["@type"] === "Article" ? { ...o, headline: m.title.replace(" · SILAVU", ""), description: m.desc, inLanguage: LOC[n], image: m.img, author: ORG, publisher: ORG, mainEntityOfPage: url } : o)]);
  else if (was.length) { set([orgMini, ...was.map(o => o["@id"] === url ? { ...o, name: m.title, ...(o.description ? { description: m.desc } : {}), inLanguage: LOC[n], ...(m.img && o.primaryImageOfPage ? { primaryImageOfPage: { "@type": "ImageObject", url: m.img, width: 1200, height: 630 } } : {}) } : o)]); }
  return x; }

const GUIDE = ["The guide", "המדריך", "الدليل"], PLAIN = ["Polished knot ring", "טבעת הקשר המלוטשת", "خاتم العقدة المصقول"];
const OTHER = { "(max-width:760px),(max-aspect-ratio:1/1)": "(min-width:760.02px) and (min-aspect-ratio:1001/1000)", "(max-width:760px),(max-width:1100px) and (orientation:portrait)": "(min-width:760.02px) and (orientation:landscape),(min-width:1100.02px)" };
/* the path a reader sees on the page is the one that is described */
function trail(x, l, L, home, shop, name, url) { const nav = need(x.match(/<nav class="cr"[\s\S]*?<\/nav>/), "the path")[0], mid = [...nav.matchAll(/<a [^>]*href="[^"]*jewellery\/([\w-]*)\/?"[^>]*>([\s\S]*?)<\/a>/g)].filter(q => q[1]).map(q => [text(q[2]), `${SITE}${L}jewellery/${q[1]}/`]); return [home, shop, ...mid, [name, url]]; }
const ALT = (l, P) => { const W = [["white gold", "yellow gold", "rose gold"], ["בזהב לבן", "בזהב צהוב", "בזהב ורוד"], ["الذهب الأبيض", "الذهب الأصفر", "الذهب الوردي"]][I[l]], K = P.plain ? [low(P.kind, l), low(PLAIN[I[l]], l)] : 0; return `function alt75(t,g,s){var W=${JSON.stringify(W)},K=${JSON.stringify(K)},n=W["wyr".indexOf(g)];for(var i=0;i<3;i++)if(t.indexOf(W[i])>-1){t=t.replace(W[i],n);break}if(K)t=s==="p"?t.replace(K[0],K[1]):t.replace(K[1],K[0]);return t}`; };

/* ---------- the deeper chapters of the guide ---------- */
/* they were written beside the earlier home: their ways out lead to the present one, and their addresses are written the way the whole site writes them (/he/guide/…) */
export function chapters(dir, HOST) { let n = 0; const go = d => { if (fs.existsSync(d)) for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) go(p); else if (e.name.endsWith(".html")) { const x = fs.readFileSync(p, "utf8"), y = toLandings(x./* their pictures were named through a folder that is not there */replace(/https:\/\/silavu\.com\/guide(?:01)?\/\.\.\/(guide01\/)?/g, (m, g) => HOST + (g ? "guide73/" : "")).replace(/https:\/\/silavu\.com\/guide\/(he|ar)\//g, SITE + "$1/guide/").replace(/((?:\.\.\/)+)test73\/((?:he|ar)\/)?(?=["'#?])/g, "$1test75/$2").replace(/((?:\.\.\/)+)test73\/((?:[\w-]+\/)+)(?=["'#?])/g, "$1test74/$2"))
    /* and the guide's front page and its main chapters are the new ones */
    .replace(/(<a\b[^>]*\shref=")((?:\.\.\/)*(?:[\w-]+\/)*)(?=["#])/g, (m, a, u) => { const at = path.relative(dir, path.resolve(path.dirname(p), u || ".")).replace(/\\/g, "/"), q = u && at.match(/^((?:he|ar)?)\/?(|ring-size|bracelet-size|gold|gold-price|gold-calculator|diamonds|gemstones|jewellery-care)$/); return q ? `${a}${path.relative(path.dirname(p), path.join(dir, "..")).replace(/\\/g, "/")}/test74/${q[1] ? q[1] + "/" : ""}guide/${q[2] ? q[2].replace(/^gold-\w+/, "gold") + "/" : ""}` : m; }); if (y !== x) { fs.writeFileSync(p, y); n++; } } } }; go(dir); return n; }

/* ---------- the preview host ---------- */
/* the pages at the root are an older version of the house's site; on the preview host they must not stand in a search result beside silavu.com */
export function hygiene(outDir) { let n = 0; const go = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (d === outDir && /^(?:test|guide\d|admin)/.test(e.name)) continue; go(p); } else if (e.name.endsWith(".html")) { const x = fs.readFileSync(p, "utf8"), y = x.replace(/<meta name="robots" content="index,[^"]*">/, '<meta name="robots" content="noindex,nofollow">'); if (y !== x) { fs.writeFileSync(p, y); n++; } } } }; go(outDir); return n; }
