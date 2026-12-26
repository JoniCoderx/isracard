/* the owner, 26 Dec: the way to one's size stands where one chooses, inside every ring and every bracelet, and not on the home page.
   A line under the gold: what to measure, and how. Once measured (p74/guide75.js keeps it on the device), the line says the size itself (p74/view75.js) */
const I = {
  ring: '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="28" r="14"/><path d="M12.500 28h23M15 25.500 12.500 28l2.500 2.500M33 25.500l2.500 2.500-2.500 2.500"/><path d="M20 8.500h8l3 3.500-7 7-7-7z"/></svg>',
  wrist: '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M3 17c8-.5 15 0 21 1.500C29 17 33 15.500 37 16c4 .5 7 2.500 8 5M3 33c7 .5 13 0 19-1.500 4-1 7 0 10 2.500 2 1.500 4 .5 3-1.500-1-2.500-3-4-5-5.500 5 0 9 .5 12 0 3-.5 4-2.500 3-5"/><path d="M19 17c-2.500 4-2.500 11 0 15M24 18.500c-2.500 4-2.500 9 0 12.500"/></svg>',
};
const T = {
  en: { ring: ["What is my ring size?", "At home, in a minute: lay a ring on the phone, or use a strip of paper."], wrist: ["What is my bracelet size?", "One measurement around the wrist."], has: "Your size", cm: "cm" },
  he: { ring: ["מה מידת הטבעת שלי?", "בבית, בדקה: מניחים טבעת על הטלפון, או מודדים עם רצועת נייר."], wrist: ["מה מידת הצמיד שלי?", "מדידה אחת סביב פרק היד."], has: "המידה שלכם", cm: "ס״מ" },
  ar: { ring: ["ما مقاس خاتمي؟", "في البيت، خلال دقيقة: ضعوا خاتمًا على الهاتف، أو استخدموا شريطًا من الورق."], wrist: ["ما مقاس سواري؟", "قياس واحد حول المعصم."], has: "مقاسكم", cm: "سم" },
};
const CSS = `.sz75.sz75{display:flex;align-items:center;gap:16px;margin:14px 0 0;padding:13px 16px;min-height:76px;box-sizing:border-box;border:1px solid var(--line);border-radius:13px;color:var(--ink)!important;text-decoration:none!important;transition:border-color .16s ease;-webkit-tap-highlight-color:transparent}
.sz75 svg{flex:none;width:42px;height:42px;fill:none;stroke:currentColor;stroke-width:1.100;stroke-linecap:round;stroke-linejoin:round}.sz75 span{flex:1 1 auto;display:grid;gap:3px;min-width:0}.sz75 b{font-weight:400;font-size:16.500px;line-height:1.25}.sz75 small{font-size:14.500px;line-height:1.35;color:var(--mut);text-wrap:pretty}.sz75 svg.aw{width:19px;height:19px;stroke-width:1.300}html[dir=rtl] .sz75 svg.aw{transform:scaleX(-1)}
@media(hover:hover){.sz75.sz75:hover{border-color:var(--ink)}}.sz75.sz75:focus-visible{outline:2px solid var(--ink);outline-offset:3px}`;
export function size75(x, rel) {
  const m = rel.match(/^(he\/|ar\/)?jewellery\/([\w-]+)\/index\.html$/); if (!m) return x;
  const kind = /class="rs73"/.test(x) ? "ring" : /-bracelet$/.test(m[2]) ? "wrist" : ""; if (!kind || !x.includes('<dl class="sp">')) return x;
  const l = (m[1] || "en").slice(0, 2), t = T[l], up = "../".repeat(m[1] ? 4 : 3), [b, s] = t[kind];
  const row = `<a class="sz75" data-k="${kind}" data-has="${t.has}" data-cm="${t.cm}" href="${up}test74/${m[1] || ""}guide/${kind === "ring" ? "ring" : "bracelet"}-size/?from=${m[2]}">${I[kind]}<span><b>${b}</b><small>${s}</small></span><svg class="aw" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6"/></svg></a>\n`;
  return x.replace('<dl class="sp">', () => row + '<dl class="sp">').replace(/<a class="rs73"[\s\S]*?<\/a>/g, "").replace(/<\/head>/, () => `<style>${CSS}</style></head>`); }
