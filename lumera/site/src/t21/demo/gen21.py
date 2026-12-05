import re, sys
B, SITE = sys.argv[1], sys.argv[2]
page = open(B + '/designer/index.html').read()
uicss = open(B + '/ui.css').read()
pstyle = page[page.index('<style>') + 7: page.index('</style>')]

# ---------- CSS: scope everything to the section; fixed -> absolute ----------
def scope_sel(sel):
    sel = sel.strip()
    if not sel: return sel
    out = []
    for part in sel.split(','):
        p = part.strip()
        if p.startswith(':root'): out.append('#build.d21'); continue
        if p in ('html, body', 'html', 'body'): return None
        m = re.match(r'html\[(lang|dir)="([^"]+)"\]\s*(.*)', p)
        if m:
            rest = m.group(3)
            if rest.startswith('body.wearing'): rest = rest.replace('body.wearing', '').strip(); out.append(f'html[{m.group(1)}="{m.group(2)}"] #build.d21.wearing {rest}'.strip()); continue
            out.append(f'html[{m.group(1)}="{m.group(2)}"] #build.d21 {rest}'.strip()); continue
        if p.startswith('body.wearing'): out.append('#build.d21.wearing ' + p[len('body.wearing'):].strip()); continue
        if p.startswith('body'): continue
        if p.startswith('.top') or p.startswith('.mark') or p.startswith('.lang'): continue
        p = p.replace('#c', '#d21-c').replace('#shot', '#d21-shot')
        out.append('#build.d21 ' + p)
    return ', '.join(out) if out else None

def scope_css(css):
    res = []
    i = 0
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    while i < len(css):
        if css[i].isspace(): i += 1; continue
        if css.startswith('@media', i) or css.startswith('@keyframes', i):
            j = css.index('{', i); head = css[i:j]
            depth, k = 1, j + 1
            while depth: 
                if css[k] == '{': depth += 1
                elif css[k] == '}': depth -= 1
                k += 1
            inner = css[j + 1:k - 1]
            res.append(head + '{' + (scope_css(inner) if head.startswith('@media') else inner) + '}')
            i = k; continue
        j = css.index('{', i); k = css.index('}', j)
        sel, body = css[i:j], css[j + 1:k]
        s2 = scope_sel(sel)
        if s2: res.append(s2 + ' {' + body.replace('position: fixed', 'position: absolute') + '}')
        i = k + 1
    return '\n'.join(res)

css = scope_css(uicss + '\n' + pstyle)
css = '''/* /test21/: the Line Designer in the home page, in place of the old builder (generated from the side demo by b3d/gen21.py) */
#build.d21 { position: relative; height: 100svh; min-height: 660px; max-height: 1080px; overflow: hidden; background: #060606; color: #f3ede2; font-family: var(--sans); isolation: isolate; }
#build.d21 .d21head { position: absolute; z-index: 4; top: 104px; inset-inline-start: max(24px, env(safe-area-inset-left, 0px)); max-width: 46%; pointer-events: none; }
#build.d21 .d21head small { display: block; font-size: .62rem; letter-spacing: .32em; text-transform: uppercase; color: rgba(243,237,226,.56); }
html[lang="he"] #build.d21 .d21head small { letter-spacing: 0; font-size: .8rem; }
#build.d21 .d21head h2 { margin: 8px 0 0; font-family: var(--sans); font-weight: 300; font-size: clamp(1.5rem, 2.6vw, 2.3rem); line-height: 1.1; letter-spacing: .01em !important; text-transform: none; color: #f3ede2; }
#build.d21 .panel { top: 96px; }
html body #build.d21 .hint { top: auto !important; bottom: 96px !important; }
#build.d21 { scroll-margin-top: 0; }
@media (max-width: 760px) { #build.d21 { scroll-margin-top: 64px; } }
#build.d21 .d21wait { position: absolute; inset: 0; display: grid; place-items: center; color: rgba(243,237,226,.4); font-size: .7rem; letter-spacing: .3em; text-transform: uppercase; }
#build.d21 .d21fail { position: absolute; inset: 0; display: grid; place-items: center; padding: 24px; text-align: center; color: rgba(243,237,226,.6); }
#build.d21:fullscreen { max-height: none; height: 100vh; }
@media (max-width: 760px) {
  #build.d21 { height: 100svh; min-height: 600px; }
  #build.d21 .d21head { top: 78px; max-width: 70%; } #build.d21 .d21head h2 { font-size: 1.2rem; }
  #build.d21 .views { top: 146px !important; } #build.d21 .lightbar, #build.d21 .wearbar { top: 194px !important; }
}
''' + css
css += '\n/* phone: the designer is a column the page scrolls through (title, views, the piece, then every choice in full), not a box that clips them */\n@media (max-width: 760px) {\n  #build.d21 { height: auto !important; min-height: 0 !important; max-height: none !important; display: grid; grid-template-columns: minmax(0, 1fr);\n    grid-template-areas: "head" "views" "stage" "panel"; padding: 8px 0 36px; overflow: hidden; }\n  #build.d21 .d21head { grid-area: head; position: static; max-width: none; padding: 0 20px 18px; }\n  #build.d21 .d21head h2 { font-size: 1.7rem; }\n  #build.d21 .views { grid-area: views; position: relative; top: auto !important; bottom: auto; left: auto; right: auto; transform: none; z-index: 3;\n    margin: 0 12px; max-width: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 2px; padding: 4px; border-radius: 22px; overflow: visible; }\n  html[dir="rtl"] #build.d21 .views { left: auto; right: auto; }\n  #build.d21 .views button:not(.ic) { flex: 1 1 22%; padding: 0 6px; min-height: 40px; font-size: .74rem; }\n  html[lang="he"] #build.d21 .views button:not(.ic) { font-size: .84rem; }\n  #build.d21 .views .sep { flex-basis: 100%; width: auto; height: 1px; margin: 2px 10px; align-self: auto; }\n  #build.d21 .views .ic { width: 52px; min-height: 40px; }\n  #build.d21 #d21-c, #build.d21 .d21wait, #build.d21 .d21fail { grid-area: stage; position: relative; inset: auto; width: 100%; height: min(60svh, 500px); min-height: 340px; }\n  #build.d21 .lightbar, #build.d21 .wearbar { grid-area: stage; position: relative; top: auto !important; bottom: auto; left: auto !important; right: auto !important; transform: none;\n    align-self: end; justify-self: center; margin: 0 12px 12px; z-index: 3; }\n  #build.d21 .lightbar { padding: 6px 16px; }\n  #build.d21 .lightbar input { width: 160px; }\n  #build.d21 .wearbar { max-width: calc(100% - 24px); box-sizing: border-box; }\n  #build.d21 .panel { grid-area: panel; position: relative; inset: auto; top: auto; bottom: auto; width: auto; max-height: none !important; overflow: visible;\n    margin: 6px 12px 0; padding: 20px 16px 18px; border-radius: 20px; border-bottom: 1px solid var(--faint); -webkit-backdrop-filter: none; backdrop-filter: none; background: #0d0c0b; }\n  #build.d21 .sheet-handle { display: none !important; }\n  #build.d21 .hint { display: none; }\n  html body #details.ar15 .ar15k { letter-spacing: .2em; font-size: .58rem; }\n  html[data-ns] body #details.ar15 .ar15k { letter-spacing: .04em; font-size: .8rem; }\n}\n'
css += '\n/* the house, 1 Dec 2026 ("too big, too complicated"): a small, simple designer. Three choices (shape, size, metal),\n   the whole piece or on the wrist, and the enquiry. Everything else stays in the code, out of sight. */\n#build.d21 .sheet-handle, #build.d21 .grp:has(#d21-presets), #build.d21 #d21-rhythm, #build.d21 #d21-slotName, #build.d21 .slot-tools,\n#build.d21 .grp:has(#d21-grad), #build.d21 .grp:has(#d21-wrist), #build.d21 .read, #build.d21 #d21-save,\n#build.d21 #d21-v-side, #build.d21 #d21-v-close, #build.d21 .views .sep, #build.d21 .views .ic, #build.d21 .lightbar, html body #build.d21 .hint { display: none !important; }\n@media (min-width: 761px) {\n  #build.d21 { height: auto !important; min-height: 0 !important; max-height: none !important; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-areas: "head" "stage" "panel"; padding: 64px 0 72px; overflow: hidden; }\n  #build.d21 .d21head { grid-area: head; position: static; max-width: none; text-align: center; padding: 0 24px 6px; }\n  #build.d21 .d21head h2 { font-size: clamp(1.9rem, 2.6vw, 2.7rem); }\n  #build.d21 #d21-c, #build.d21 .d21wait, #build.d21 .d21fail { grid-area: stage; position: relative; inset: auto; width: 100%; height: clamp(480px, 66vh, 780px); }\n  #build.d21 #d21-c { -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%), linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%); -webkit-mask-composite: source-in; mask-image: linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%), linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%); mask-composite: intersect; }\n  #build.d21 { background: #060606; }\n  #build.d21 .views, #build.d21 .wearbar { grid-area: stage; position: relative; top: auto !important; bottom: auto !important; left: auto !important; right: auto !important; transform: none; align-self: end; justify-self: center; margin: 0 0 22px; z-index: 3; }\n  #build.d21 .wearbar { margin-bottom: 78px; }\n  #build.d21 .panel { grid-area: panel; position: relative; inset: auto !important; top: auto !important; bottom: auto !important; width: min(1200px, calc(100% - 64px)) !important; max-height: none !important; overflow: visible; box-sizing: border-box;\n    margin: 26px auto 0; padding: 28px 0 0; border: 0; border-top: 1px solid var(--faint); border-radius: 0; background: none; -webkit-backdrop-filter: none; backdrop-filter: none;\n    display: flex !important; flex-direction: row !important; flex-wrap: wrap; justify-content: center !important; align-items: flex-start !important; gap: 28px 48px; }\n  #build.d21 .panel > * { flex: none; margin: 0; }\n  #build.d21 .panel .lbl { min-height: 20px; align-items: center; }\n  #build.d21 .panel .cta { flex-basis: 100%; }\n  #build.d21 .panel .grp { gap: 12px; }\n  #build.d21 .panel .lbl { justify-content: flex-start; gap: 14px; }\n  #build.d21 .cuts { grid-template-columns: repeat(8, 60px); gap: 4px; }\n  #build.d21 .cuts button { padding: 9px 0 7px; }\n  #build.d21 .seg button { min-width: 54px; min-height: 44px; }\n  #build.d21 .metals { grid-template-columns: repeat(4, 60px); gap: 4px; }\n  #build.d21 .metals button { min-height: 62px; }\n  #build.d21 .cta { margin: 0; display: grid; gap: 10px; justify-items: center; }\n  #build.d21 .go { white-space: nowrap; padding: 0 28px; }\n}\n\n#build.d21.wearing #d21-c { -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 9%, #000 84%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 9%, #000 84%, transparent 100%); }\n@media (max-width: 760px) {\n  #build.d21 { height: auto; padding: 8px 0 32px; }\n  #build.d21 .d21head h2 { font-size: 1.5rem; }\n  #build.d21 .views { width: auto; justify-self: center; margin: 0 auto; border-radius: 999px; flex-wrap: nowrap; }\n  #build.d21 .views button:not(.ic) { flex: none; padding: 0 20px; }\n  #build.d21 #d21-c, #build.d21 .d21wait, #build.d21 .d21fail { height: min(46svh, 380px); min-height: 280px; }\n  #build.d21 .panel { top: auto !important; width: auto; padding: 18px 16px; gap: 16px; margin-top: 4px; }\n}\n'
open(SITE + '/src/t21/design21.css', 'w').write(css)

# ---------- markup ----------
body = page[page.index('<canvas id="c"'): page.index('<script type="importmap">')]
body = re.sub(r'<header class="top">.*?</header>', '', body, flags=re.S)
body = re.sub(r'\bid="', 'id="d21-', body)
body = re.sub(r'\bfor="', 'for="d21-', body)
sect = '''<section id="build" class="d21" data-n="03" data-title-en="Design yours" data-title-he="עצבו בעצמכם" aria-label="Design your bracelet">
  <div class="d21head"><small data-en="Design yours" data-he="עצבו בעצמכם">Design yours</small><h2 data-en="Compose your own line" data-he="הלחינו קו משלכם">Compose your own line</h2></div>
  <p class="d21wait" id="d21-wait" data-en="The studio is opening" data-he="הסטודיו נפתח">The studio is opening</p>
''' + body + '''
</section>
'''
sect = sect.replace('<span data-en="The rhythm of the line" data-he="המקצב של הקו">The rhythm of the line</span>', '<span data-en="Shape" data-he="צורת האבן">Shape</span>')
sect = sect.replace('<h2 data-en="Compose your own line" data-he="הלחינו קו משלכם">Compose your own line</h2>', '<h2 data-en="Your tennis bracelet" data-he="צמיד הטניס שלכם">Your tennis bracelet</h2>')
assert 'data-he="צורת האבן"' in sect and 'צמיד הטניס שלכם' in sect
open(SITE + '/src/t21/section21.html', 'w').write(sect)

# ---------- script ----------
js = page[page.index('<script type="module">') + len('<script type="module">'): page.rindex('</script>')]
js = js.replace('import { createStudio, layout, CUTS, METALS, CUT_INFO } from "./engine.js";\nimport { T, fmt, applyLang, wireLang, onLang, cutIcon, cutName, metalName, metalShort, seg, enquire, watchPanel } from "./ui.js";', '')
js = js.replace('const $ = (s) => document.querySelector(s);', 'const $ = (s) => sec.querySelector(s.replace(/#([\\w-]+)/g, "#d21-$1"));')
js = js.replace('const st = createStudio($("#c")); watchPanel(st, $(".panel"));', 'const st = createStudio($("#c"), { site: true, backdrop: true }); watchPanel(st, $(".panel")); site(st);')
js = re.sub(r'id="(?!\$\{el)', 'id="d21-', js)
js = js.replace('document.body.classList.toggle("wearing", on)', 'sec.classList.toggle("wearing", on)')
js = js.replace('onLang(ui); wireLang();', 'onLang(ui); followDocLang();')
js = js.replace('rebuild(true); applyLang();', 'rebuild(true);')
js = js.replace('window.__ok = true; window.__D = D; window.__rebuild = rebuild;', 'window.__d21 = { st, D, rebuild }; $("#wait").remove();')
js = js.replace('`wrist/wrist-${kind}', '`img/wrist-${kind}')
js = js.replace('d.documentElement.requestFullscreen()', 'sec.requestFullscreen()')
# save-as-image: crop relative to the canvas, and download directly on the site
js = js.replace('const src = st.snapshot(), k = src.width / innerWidth, pr = $(".panel").getBoundingClientRect(), mob = innerWidth <= 760;\n  const box = mob ? { x: 0, y: 60, w: innerWidth, h: Math.max(200, pr.top - 60) } : (pr.left > innerWidth / 2 ? { x: 0, y: 0, w: pr.left - 10, h: innerHeight } : { x: pr.right + 10, y: 0, w: innerWidth - pr.right - 10, h: innerHeight });',
 'const cr = $("#c").getBoundingClientRect(), src = st.snapshot(), k = src.width / cr.width, p0 = $(".panel").getBoundingClientRect(), mob = innerWidth <= 760, pr = { left: p0.left - cr.left, right: p0.right - cr.left, top: p0.top - cr.top };\n  const box = mob ? { x: 0, y: 0, w: cr.width, h: Math.min(cr.height, Math.max(200, pr.top)) } : (pr.left > cr.width / 2 ? { x: 0, y: 0, w: pr.left - 10, h: cr.height } : { x: pr.right + 10, y: 0, w: cr.width - pr.right - 10, h: cr.height });')
js = js.replace('$("#shotImg").src = out.toDataURL("image/jpeg", 0.93);', 'const url = out.toDataURL("image/jpeg", 0.93); try { const a = document.createElement("a"); a.href = url; a.download = "silavu-design.jpg"; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {} $("#shotImg").src = url;')
js = js.replace('"Press and hold the picture (or right-click it) to save it.", "לחצו לחיצה ארוכה על התמונה (או קליק ימני) כדי לשמור אותה."', '"Saved to your downloads. You can also press and hold the picture to keep it.", "נשמר בהורדות שלכם. אפשר גם ללחוץ לחיצה ארוכה על התמונה כדי לשמור אותה."')
# enquire: fill the page's own enquiry form and go to it
js = js.replace('''$("#enq").onclick = () => { let ct = 0; for (const s of L.list) ct += Math.pow(s.W / CUT_INFO[s.cut].oneCt, 3);
  enquire([''', '''$("#enq").onclick = () => { let ct = 0; for (const s of L.list) ct += Math.pow(s.W / CUT_INFO[s.cut].oneCt, 3);
  toForm([''')
js = re.sub(r'toForm\(\[\[T\("Rhythm", "מקצב"\).*?\[T\("Stone size"', 'toForm([[T("Shape", "צורת האבן"), cutName(D.pattern[0].cut)], [T("Stone size"', js, flags=re.S)
assert 'T("Shape", "צורת האבן"), cutName(D.pattern[0].cut)' in js
assert 'toForm([' in js and 'img/wrist-' in js and 'sec.requestFullscreen' in js and 'pr = { left' in js
mod = '''/* /test21/: the Line Designer as the home page's "Design yours" (generated from the side demo by b3d/gen21.py).
   It wakes only when the reader comes near it, sleeps when it is off screen, and on a phone a vertical swipe still
   scrolls the page: only a sideways drag turns the piece. */
import { createStudio, layout, CUTS, METALS, CUT_INFO } from "./engine.js";
import { T, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel } from "./ui.js";
const sec = document.getElementById("build");
function site(st) {
  st.controls.enableZoom = false; st.__siteTop = 1; st.__siteBottom = innerWidth <= 760 ? 64 : 84; st.renderer.domElement.style.touchAction = "pan-y";
  new IntersectionObserver((es) => es.forEach((e) => st.setActive(e.isIntersecting)), { rootMargin: "120px" }).observe(sec);
  /* the build: hidden until the reader is really looking, then the settings grow around the line and the diamonds fall in */
  if (st.holdShow && !window.__d21NoShow && !matchMedia("(prefers-reduced-motion: reduce)").matches) { st.holdShow();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.intersectionRatio >= 0.5)) { io.disconnect(); setTimeout(() => st.playShow(), 250); } }, { threshold: [0, 0.5] }); io.observe(st.renderer.domElement); }
}
function toForm(rows) {
  const txt = rows.map(([k, v]) => `${k}: ${v}`).join("\\n"), m = document.getElementById("fMsg");
  if (m) { m.value = (T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:")) + "\\n" + txt + (m.value ? "\\n\\n" + m.value : ""); m.dispatchEvent(new Event("input", { bubbles: true })); }
  /* to the form the way the page's own links go there (the page steers its own scrolling) */
  const link = document.querySelector('a.hbook[href="#concierge"]') || document.querySelector('a[href="#concierge"]'), f = document.getElementById("enquire");
  if (link) link.click(); setTimeout(() => { if (f && Math.abs(f.getBoundingClientRect().top) > innerHeight) f.scrollIntoView(); }, 1400);
}
function start() {
  try {
''' + js + '''
  } catch (e) { console.error(e); const w = document.getElementById("d21-wait"); if (w) { w.className = "d21fail"; w.textContent = T("This needs WebGL, which this browser has turned off.", "כדי לראות את זה צריך WebGL, וכבוי בדפדפן הזה."); } }
}
/* wake when near, after the reader pauses */
if (sec) { let t = 0; const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { clearTimeout(t); t = setTimeout(() => { io.disconnect(); start(); }, 180); } }, { rootMargin: "700px 0px" }); io.observe(sec); }
'''
open(SITE + '/public/d21/design21.js', 'w').write(mod)
print('ok', len(css), len(sect), len(mod))
