/* The house's social channels, in one place (the house, 21 Dec 2026). To open a pending channel, set active: true.
   - active: a link to the house's own account, in a new tab, rel="noopener noreferrer", and listed in
     Organization.sameAs of the structured data;
   - pending: the icon only, dimmed, not a link and not in the structured data (no address of an account the house
     does not hold is ever written into a page).
   Used by the footer of every page of test73 (and through it the phone menu, which shows the footer's own icons),
   in English, Hebrew and Arabic. The icons are the ones the footer already carried, one colour, champagne on hover. */
export const SOCIAL = [
  { id: "tiktok", name: "TikTok", url: "https://www.tiktok.com/@silavu.jewelry", active: true },
  { id: "pinterest", name: "Pinterest", url: "https://www.pinterest.com/silavu/", active: true },
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com/silavuu", active: true },
  /* the house's WhatsApp line (chosen by the house, 21 Dec 2026); a contact channel, not a profile, so never in sameAs */
  { id: "whatsapp", name: "WhatsApp", url: "https://wa.me/972534308866", active: true, contact: true },
  /* hidden: not shown at all until the house opens it (set hidden: false, then active: true) */
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/silavu/", active: false, hidden: true },
];
/* the house's phone, on the enquiry form: WhatsApp and Call become choices there */
export const PHONE = { wa: "972534308866", tel: "+972534308866" };
/* the WhatsApp mark, for footers that never carried one (the same drawing as the older footer script's) */
const SVG_FALLBACK = { whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 1.8a8.2 8.2 0 017 12.5l-.2.3.7 2.7-2.8-.7-.3.2A8.2 8.2 0 1112 3.8zm-3 4.4c-.2 0-.5 0-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5L9.8 8.6c-.2-.4-.4-.4-.5-.4H9z"/></svg>' };
/* the WhatsApp link opens the chat with a first line already written, in the page's language, and on a piece's page
   with the piece's name, so the house knows at once what the message is about */
const WA_TEXT = {
  en: (p) => p ? `Hello SILAVU, I'm interested in ${p}.` : "Hello SILAVU, I'd like to know more about your jewelry.",
  he: (p) => p ? `שלום SILAVU, אני מתעניין/ת ב־${p}.` : "שלום SILAVU, אשמח לשמוע עוד על התכשיטים שלכם.",
  ar: (p) => p ? `مرحبًا SILAVU، أنا مهتم بـ ${p}.` : "مرحبًا SILAVU، أود معرفة المزيد عن مجوهراتكم.",
};
export const waUrl = (lang, piece) => `https://wa.me/${PHONE.wa}?text=` + encodeURIComponent((WA_TEXT[lang] || WA_TEXT.en)(piece || ""));
const pieceOf = (x) => (x.match(/"@type":"Product","@id":"[^"]*","name":"[^"]*?SILAVU ([A-ZÉ]+)/) || [])[1] || "";
/* an Arabic page is made from the Hebrew one: its WhatsApp links are written again in Arabic */
export const waArabic = (x) => x.replace(/href="https:\/\/wa\.me\/\d+\?text=[^"]*"/g, () => `href="${waUrl("ar", pieceOf(x))}"`)
  .replace(/("whatsapp":")https:\/\/wa\.me\/[^"]*"/g, (m, a) => a + waUrl("ar", pieceOf(x)) + '"')
  .replace(/(window\.__wa73=")[^"]*"/g, (m, a) => a + waUrl("ar", pieceOf(x)) + '"');
export const sameAs = () => SOCIAL.filter((s) => s.active && !s.contact).map((s) => s.url);

const LABEL = {
  en: { on: (n) => `SILAVU on ${n} (opens in a new tab)`, off: (n) => `${n}, coming soon`, list: "SILAVU on social media" },
  he: { on: (n) => `SILAVU ב־${n} (נפתח בלשונית חדשה)`, off: (n) => `${n}, בקרוב`, list: "SILAVU ברשתות החברתיות" },
  ar: { on: (n) => `SILAVU على ${n} (يفتح في علامة تبويب جديدة)`, off: (n) => `${n}، قريبًا`, list: "SILAVU على وسائل التواصل الاجتماعي" },
};

/* one page: every social list rebuilt from the configuration, the "open soon" line removed while a channel is open,
   and the organisation's sameAs set to the open channels */
export function social73(x, lang = "en") {
  const L = LABEL[lang] || LABEL.en;
  let n = 0;
  const wa = waUrl(lang, pieceOf(x)), url = (s) => s.id === "whatsapp" ? wa.replace(/&/g, "&amp;") : s.url;
  x = x.replace(/<ul class="f13soc"[^>]*>([\s\S]*?)<\/ul>/g, (m, body) => {
    const svg = {}; for (const li of body.match(/<li>[\s\S]*?<\/li>/g) || []) { const id = (li.match(/data-soc="([a-z]+)"/) || [])[1], s = (li.match(/<svg[\s\S]*?<\/svg>/) || [])[0]; if (id && s) svg[id] = s; }
    for (const k in SVG_FALLBACK) if (!svg[k]) svg[k] = SVG_FALLBACK[k];
    if (SOCIAL.some((s) => !svg[s.id])) return m;
    n++;
    return `<ul class="f13soc s73soc" aria-label="${L.list}">` + SOCIAL.filter((s) => !s.hidden).map((s) => s.active
      ? `<li><a data-soc="${s.id}" href="${url(s)}" target="_blank" rel="noopener noreferrer" aria-label="${L.on(s.name)}" title="${s.name}">${svg[s.id]}</a></li>`
      : `<li><span class="soon" data-soc="${s.id}" role="img" aria-label="${L.off(s.name)}" title="${L.off(s.name)}">${svg[s.id]}</span></li>`).join("") + `</ul>`;
  });
  if (n && SOCIAL.some((s) => s.active)) x = x.replace(/\s*<p class="f13soon"[^>]*>[\s\S]*?<\/p>/g, "");
  /* the older menu script draws its own WhatsApp icon from the form's number, without a first line: it is given one */
  if (/data-wa="" data-tel=""/.test(x)) x = x.replace(/<\/body>/, () => `<script>window.__wa73="${wa}";(function(){function f(){var l=document.querySelectorAll('a[href="https://wa.me/${PHONE.wa}"]');for(var i=0;i<l.length;i++)l[i].href=window.__wa73}document.addEventListener("DOMContentLoaded",function(){setTimeout(f,0)});addEventListener("load",f)})();</script></body>`);
  x = x.replace(/data-wa="" data-tel=""/g, `data-wa="${PHONE.wa}" data-tel="${PHONE.tel}"`);
  x = x.replace(/"sameAs":\[[^\]]*\]/g, '"sameAs":' + JSON.stringify(sameAs()));
  /* an older footer script (test14's) makes any icon without an address in its own table do nothing when pressed; it is
     given the open channels from this configuration, so their links work */
  x = x.replace(/window\.SILAVU_SOCIAL = window\.SILAVU_SOCIAL \|\| \{[^}]*\};/g, () => "window.SILAVU_SOCIAL = " + JSON.stringify(Object.fromEntries(SOCIAL.filter((s) => s.active).map((s) => [s.id, s.id === "whatsapp" ? wa : s.url]))) + ";")
    .replace(/(if \(u\) \{ a\.href = u; a\.target = "_blank"; a\.rel = )"noopener"/g, '$1"noopener noreferrer"');
  return x;
}

/* one colour, champagne on hover, a calm lift; a pending channel is dimmed and does nothing */
export const CSS_SOCIAL = `
html body .f13soc.s73soc a,html body #end .f13soc.s73soc a{color:rgba(243,236,224,.82)!important;transition:color .25s ease,transform .25s cubic-bezier(.2,.8,.2,1)!important;filter:none!important}
@media (hover:hover){html body .f13soc.s73soc a:hover,html body #end .f13soc.s73soc a:hover{color:#e6cf9f!important;transform:translateY(-2px);filter:none!important;background:none!important}}
html body .f13soc.s73soc a:active{color:#e6cf9f!important;transform:scale(.94);filter:none!important}
html body .f13soc.s73soc a:focus-visible{outline:1px solid rgba(230,207,159,.8);outline-offset:2px;color:#e6cf9f!important}
html body .f13soc.s73soc .soon,html body #end .f13soc.s73soc .soon{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;color:rgba(243,236,224,.3)!important;cursor:default;border:0;background:none}
html body .f13soc.s73soc .soon svg{fill:currentColor}
@media (min-width:900px){html body .f13soc.s73soc .soon,html body #end .f13soc.s73soc .soon{width:52px;height:52px}}
html body .f13soc.s73soc .soon svg{width:23px;height:23px}
html body #menu .m73soc a{color:rgba(244,239,230,.86)}
html body #menu .m73soc a:active{color:#e6cf9f}
html body #menu .m73soc .soon{display:grid;place-items:center;width:44px;height:44px;margin:-13px;color:rgba(244,239,230,.26);cursor:default}
@media (prefers-reduced-motion:reduce){html body .f13soc.s73soc a{transition:color .01s linear!important;transform:none!important}}
`;
