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
  /* hidden: not shown at all until the house opens it (set hidden: false, then active: true) */
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/silavu/", active: false, hidden: true },
];
export const sameAs = () => SOCIAL.filter((s) => s.active).map((s) => s.url);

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
  x = x.replace(/<ul class="f13soc"[^>]*>([\s\S]*?)<\/ul>/g, (m, body) => {
    const svg = {}; for (const li of body.match(/<li>[\s\S]*?<\/li>/g) || []) { const id = (li.match(/data-soc="([a-z]+)"/) || [])[1], s = (li.match(/<svg[\s\S]*?<\/svg>/) || [])[0]; if (id && s) svg[id] = s; }
    if (SOCIAL.some((s) => !svg[s.id])) return m;
    n++;
    return `<ul class="f13soc s73soc" aria-label="${L.list}">` + SOCIAL.filter((s) => !s.hidden).map((s) => s.active
      ? `<li><a data-soc="${s.id}" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${L.on(s.name)}" title="${s.name}">${svg[s.id]}</a></li>`
      : `<li><span class="soon" data-soc="${s.id}" role="img" aria-label="${L.off(s.name)}" title="${L.off(s.name)}">${svg[s.id]}</span></li>`).join("") + `</ul>`;
  });
  if (n && SOCIAL.some((s) => s.active)) x = x.replace(/\s*<p class="f13soon"[^>]*>[\s\S]*?<\/p>/g, "");
  x = x.replace(/"sameAs":\[[^\]]*\]/g, '"sameAs":' + JSON.stringify(sameAs()));
  /* an older footer script (test14's) makes any icon without an address in its own table do nothing when pressed; it is
     given the open channels from this configuration, so their links work */
  x = x.replace(/window\.SILAVU_SOCIAL = window\.SILAVU_SOCIAL \|\| \{[^}]*\};/g, () => "window.SILAVU_SOCIAL = " + JSON.stringify(Object.fromEntries(SOCIAL.filter((s) => s.active).map((s) => [s.id, s.url]))) + ";")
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
