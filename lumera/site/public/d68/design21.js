/* /test21/: the Line Designer as the home page's "Design yours" (generated from the side demo by b3d/gen21.py).
   It wakes only when the reader comes near it, sleeps when it is off screen, and on a phone a vertical swipe still
   scrolls the page: only a sideways drag turns the piece. */
import { createStudio, layout, CUTS, METALS, CUT_INFO } from "./engine.js";
import { T, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel } from "./ui.js";
const sec = document.getElementById("build");
function site(st) {
  const ph = innerWidth <= 760; st.controls.enableZoom = ph; st.__siteTop = ph ? 46 : 1; st.__siteBottom = ph ? 60 : 84;
  /* test31: on a phone the piece is the app's stage: one finger turns it, two fingers bring it closer, the page stays put */
  /* test33: in the page a vertical swipe scrolls it and a sideways drag turns the piece; the play mode takes every gesture */
  st.renderer.domElement.style.touchAction = ph ? "none" : "pan-y"; st.controls.enableZoom = ph; if (ph) st.controls.zoomToCursor = false;
  /* test68 (owner, 16 Dec 2026, phone: "let him touch it and play with it without the site moving"): on a phone the
     piece takes every touch on it: one finger turns it, two fingers bring it closer, the page stays where it is. The
     page still scrolls from anywhere outside the piece. */
  /* test34: on phones the piece a quarter larger in its stage */
  if (ph && st.setFitScale) st.setFitScale(1.2);
  if (ph) { st.controls.minDistance = 2.2; st.controls.maxDistance = 14; st.controls.rotateSpeed = .75; st.controls.zoomSpeed = .8; st.controls.dampingFactor = .07; st.controls.minPolarAngle = .78; st.controls.maxPolarAngle = 1.32; }
  new IntersectionObserver((es) => es.forEach((e) => st.setActive(e.isIntersecting)), { rootMargin: "120px" }).observe(sec);
  /* the build: hidden until the reader is really looking, then the settings grow around the line and the diamonds fall in */
  if (st.holdShow && !window.__d21NoShow && !matchMedia("(prefers-reduced-motion: reduce)").matches) { st.holdShow();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.intersectionRatio >= 0.5)) { io.disconnect(); setTimeout(() => st.playShow(), 250); } }, { threshold: [0, 0.5] }); io.observe(st.renderer.domElement); }
}
/* test31: the design goes into the message once; a second enquiry replaces the first summary and keeps whatever the
   customer wrote themselves; the form is set to a bespoke commission */
let lastSum = "";
function toForm(rows) {
  const txt = rows.map(([k, v]) => `${k}: ${v}`).join("\n"), m = document.getElementById("fMsg");
  if (m) { let own = m.value; if (lastSum && own.indexOf(lastSum) === 0) own = own.slice(lastSum.length).replace(/^\n+/, "");
    const sum = T("I would like to talk about this design:", "אשמח לדבר על העיצוב הזה:") + "\n" + txt; lastSum = sum;
    m.value = sum + (own ? "\n\n" + own : ""); m.dispatchEvent(new Event("input", { bubbles: true })); }
  const chip = document.querySelector('#cform .want [data-en="Bespoke commission"]'); if (chip && !chip.classList.contains("on") && chip.getAttribute("aria-checked") !== "true") chip.click();
  /* test33: straight to the form, as a design enquiry (the header's booking link turned it into a private viewing) */
  const f = document.getElementById("enquire"), hh = (document.getElementById("header") || {}).offsetHeight || 0;
  if (f) { const y = f.getBoundingClientRect().top + scrollY - hh - 8, rm = matchMedia("(prefers-reduced-motion: reduce)").matches; scrollTo({ top: y, behavior: rm ? "auto" : "smooth" }); }
  /* a piece chosen earlier gives way: this enquiry is about the design */
  const cs = document.getElementById("csel"), cx = document.getElementById("cselClear"); if (cs && !cs.hidden && cx) cx.click();
  setTimeout(() => { const c = document.querySelector('#cform .want [data-en="Bespoke commission"]'); if (c && c.getAttribute("aria-checked") !== "true") c.click(); }, 60);
}
/* test55: the studio is opened in short steps, each its own task, so the page never stops for the whole of it */
const breathe = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
async function start() {
  try {


const $ = (s) => sec.querySelector(s.replace(/#([\w-]+)/g, "#d21-$1"));
await breathe();
const st = createStudio($("#c"), { site: true, backdrop: true }); watchPanel(st, $(".panel")); site(st);
await breathe();
const SIZES = { S: 0.72, M: 1, L: 1.3 };
const PRESETS = [
  { id: "classic", en: "Classic", he: "קלאסי", p: [["round", "M"]], g: 0 },
  { id: "alt", en: "Round & baguette", he: "עגול ובאגט", p: [["round", "M"], ["baguette", "S"]], g: 0 },
  { id: "marq", en: "Marquise duet", he: "מרקיזה בדואט", p: [["marquise", "M"], ["round", "S"], ["round", "S"]], g: 0 },
  { id: "pear", en: "Pear & round", he: "טיפה ועגול", p: [["pear", "M"], ["round", "S"]], g: 0 },
  { id: "grad", en: "Graduated", he: "מדורג", p: [["round", "M"]], g: 80 },
  { id: "emer", en: "Emerald line", he: "קו אמרלד", p: [["emerald", "M"]], g: 0 }
];
const D = { pattern: [{ cut: "round", size: "M" }], sel: 0, base: 3, grad: 0, metal: "white", wrist: 17, preset: "classic" };
/* the Jewellery Guide's bracelet sizer hands over the wrist it measured (?wrist=15…20) */
try { const qw = Math.round(+new URLSearchParams(location.search).get("wrist")); if (qw >= 15 && qw <= 20) D.wrist = qw; } catch (e) {}
let L = null, timer = 0;
const slotsFn = (k, frac) => { const s = D.pattern[k % D.pattern.length], g = 1 + (D.grad / 100) * 0.75 * Math.exp(-Math.pow((frac - 0.5) / 0.2, 2)); return { cut: s.cut, W: D.base * SIZES[s.size] * g }; };
function rebuild(now) { clearTimeout(timer); const go = () => { L = layout(slotsFn, D.wrist); st.build(L, D.wrist); readout(); if (typeof W !== "undefined" && W.on) wearNow(); }; if (now) go(); else timer = setTimeout(go, 120); ui(); }
function readout() {
  if (!L) return; const by = {}; let ct = 0;
  for (const s of L.list) { by[s.cut] = (by[s.cut] || 0) + 1; ct += Math.pow(s.W / CUT_INFO[s.cut].oneCt, 3); }
  $("#r1").textContent = T(`${L.list.length} stones · ≈${fmt(ct, 2)} ct`, `${L.list.length} אבנים · ≈${fmt(ct, 2)} קראט`);
  $("#mix").innerHTML = Object.entries(by).map(([c, n]) => `<span><b>${n}</b> ${cutName(c)}</span>`).join("");
}
function ui() {
  $("#presets").innerHTML = PRESETS.map((p) => `<button type="button" id="d21-pre-${p.id}" aria-pressed="${p.id === D.preset}">${T(p.en, p.he)}</button>`).join("");
  $("#presets").querySelectorAll("button").forEach((b, i) => b.onclick = () => { const p = PRESETS[i]; D.preset = p.id; D.pattern = p.p.map(([cut, size]) => ({ cut, size })); D.grad = p.g; D.sel = 0; $("#grad").value = p.g; rebuild(); });
  $("#rhythm").innerHTML = D.pattern.map((s, i) => `<button type="button" class="slot" id="d21-slot-${i}" aria-pressed="${i === D.sel}" style="--s:${SIZES[s.size]}" aria-label="${cutName(s.cut)}">${cutIcon(s.cut)}<span>${s.size}</span></button>`).join("") + (D.pattern.length < 5 ? `<button type="button" class="add" id="d21-add" aria-label="${T("Add a stone to the rhythm", "הוספת אבן למקצב")}">+</button>` : "");
  $("#rhythm").querySelectorAll(".slot").forEach((b, i) => b.onclick = () => { D.sel = i; ui(); });
  const add = $("#add"); if (add) add.onclick = () => { D.pattern.push({ ...D.pattern[D.pattern.length - 1] }); D.sel = D.pattern.length - 1; D.preset = ""; rebuild(); };
  const cur = D.pattern[D.sel];
  $("#slotName").textContent = cutName(cur.cut);
  $("#cuts").innerHTML = CUTS.map((c) => `<button type="button" id="d21-cut-${c}" aria-pressed="${c === cur.cut}" aria-label="${cutName(c)}">${cutIcon(c)}<span>${cutName(c).split(" ")[0]}</span></button>`).join("");
  $("#cuts").querySelectorAll("button").forEach((b, i) => b.onclick = () => { cur.cut = CUTS[i]; D.preset = ""; rebuild(); });
  seg($("#size"), ["S", "M", "L"], cur.size, (v) => ({ S: T("Small", "קטנה"), M: T("Medium", "בינונית"), L: T("Large", "גדולה") })[v], (v) => { cur.size = v; D.preset = ""; rebuild(); });
  $("#del").disabled = D.pattern.length < 2; $("#del").style.opacity = D.pattern.length < 2 ? 0.35 : 1;
  $("#gradV").textContent = D.grad ? `${D.grad}%` : T("None", "בלי");
  seg($("#base"), [2.5, 3, 3.5, 4], D.base, (v) => fmt(v), (v) => { D.base = v; rebuild(); });
  $("#metalName").textContent = metalName(D.metal);
  $("#metals").innerHTML = Object.keys(METALS).map((m) => `<button type="button" id="d21-metal-${m}" aria-pressed="${m === D.metal}"><i style="background:#${METALS[m].c.toString(16)}"></i><span>${metalShort(m)}</span></button>`).join("");
  $("#metals").querySelectorAll("button").forEach((b, i) => b.onclick = () => { D.metal = Object.keys(METALS)[i]; st.setMetal(D.metal); ui(); });
  seg($("#wrist"), [15, 16, 17, 18, 19, 20], D.wrist, (v) => v, (v) => { D.wrist = v; rebuild(); });
  readout();
}
$("#del").onclick = () => { if (D.pattern.length < 2) return; D.pattern.splice(D.sel, 1); D.sel = Math.max(0, D.sel - 1); D.preset = ""; rebuild(); };
$("#grad").addEventListener("input", (e) => { D.grad = +e.target.value; D.preset = ""; rebuild(); });
onLang(ui); followDocLang();
const V = st.THREE.Vector3;
function view(k) { ["all", "close"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", String(x === k))); st.controls.autoRotate = k === "all";
  if (k === "all") { const p = st.fitPose(); st.flyTo(p.pos, p.target); } else { const f = L.list[Math.floor(L.list.length / 2)].f, ph = innerWidth <= 760, E = window.__dE || (ph ? [2.3, 0.4, 0.3] : [2.3, 0.55, 0.15]);
    /* test35 (phones): a lower, slightly further view, so the far side of the band sits low behind the stones instead of rising
       into Save design / Explore in 3D */
    st.flyTo(f.p.clone().addScaledVector(f.U, E[0]).add(new V(0, E[1], 0)), f.p.clone().add(new V(0, E[2], 0))); } }
$("#v-all").onclick = () => view("all"); $("#v-close").onclick = () => view("close");
$("#v-side").onclick = () => { ["all", "close", "side"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", String(x === "side"))); st.controls.autoRotate = false; const p = st.fitPose(new V(0.95, 0.06, 0.3)); st.flyTo(p.pos, p.target); };
$("#z-in").onclick = () => { if (!W.on) st.zoom(0.72); }; $("#z-out").onclick = () => { if (!W.on) st.zoom(1.38); }; $("#spin").onclick = () => { if (W.on) st.turnOnWrist(0.35); else st.spin(); };
/* test33: the expand control opens the play mode: only the piece, every gesture (turn with inertia, pinch, double-tap
   a stone, the light), Reset and Close; the page, its scroll and the choices stay as they were */
const P = { on: false, y: 0, light: 0 };
function play(on) {
  if (on === P.on) return; P.on = on; const c = st.renderer.domElement, ph = innerWidth <= 760, rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (on) { P.y = scrollY; if (W.on) setWear(false); } st.__play = on; if (st.setFitScale) st.setFitScale(on || !ph ? 1 : 1.2);
  sec.classList.toggle("play33", on); document.documentElement.classList.toggle("play33on", on);
  c.style.touchAction = on || ph ? "none" : "pan-y"; st.controls.enableZoom = on || ph;
  /* test55: two fingers in the full view turn into the piece, never the page: pinch-zoom of the page itself (which
     emptied the screen) is blocked while the view is open, and the zoom goes to the centre of the piece, not under the
     fingers (on a phone that drifted the target off the bracelet) */
  st.controls.zoomToCursor = !ph;
  document.documentElement.style.touchAction = on ? "none" : ""; sec.style.touchAction = on ? "none" : "";
  if (!play.g) { play.g = (e) => { if (P.on) e.preventDefault(); }; ["gesturestart", "gesturechange"].forEach((t) => document.addEventListener(t, play.g, { passive: false }));
    document.addEventListener("touchmove", (e) => { if (P.on && e.touches && e.touches.length > 1 && e.target !== c) e.preventDefault(); }, { passive: false }); }
  st.controls.minPolarAngle = on ? 0.2 : (ph ? 0.78 : 0); st.controls.maxPolarAngle = on ? Math.PI * 0.62 : (ph ? 1.32 : Math.PI * 0.62);
  st.controls.dampingFactor = on && !rm ? 0.05 : (ph ? 0.07 : 0.045); st.controls.minDistance = on ? (ph ? 1.6 : 1.1) : (ph ? 2.2 : 1.1); st.controls.maxDistance = on ? 30 : (ph ? 14 : 30);
  st.controls.autoRotate = false;
  dispatchEvent(new Event("resize")); requestAnimationFrame(() => { dispatchEvent(new Event("resize")); if (!on) { scrollTo(0, P.y); } const p = st.fitPose(); st.flyTo(p.pos, p.target, rm ? 0.01 : 0.8); });
  const x = document.getElementById("p33close"); if (on && x) setTimeout(() => x.focus({ preventScroll: true }), 50);
}
$("#full").onclick = () => play(!P.on);
addEventListener("keydown", (e) => { if (P.on && e.key === "Escape") play(false); });
function resetView() { const p = st.fitPose(); st.flyTo(p.pos, p.target, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.01 : 0.9); P.light = 0; st.setLight(0); const k = document.getElementById("p33knob"); if (k) k.style.setProperty("--a", 0); ["all", "close", "side"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", String(x === "all"))); }

$("#light").addEventListener("input", (e) => st.setLight((+e.target.value * Math.PI) / 180));
/* double-tap (or double-click) a stone: the camera goes to it */
let lastTap = { t: 0, x: 0, y: 0 }, downAt = null;
$("#c").addEventListener("pointerdown", (e) => { downAt = { x: e.clientX, y: e.clientY }; });
$("#c").addEventListener("pointerup", (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 8) return; const n = performance.now();
  if (n - lastTap.t < 420 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) { const i = st.pick(e.clientX, e.clientY); if (i >= 0) { st.focus(i); ["all", "close", "side"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", "false")); } lastTap.t = 0; }
  else lastTap = { t: n, x: e.clientX, y: e.clientY };
});
/* test33: "Save design": a 1600 × 2000 portrait card of the whole piece from its own camera, once it has settled,
   with the house's mark and the three choices (no stone count or carat, which depend on a wrist not chosen here) */
const settle = (max = 4000) => new Promise((res) => { const t0 = performance.now(); (function w() { if (st.settled || performance.now() - t0 > max) return res(); setTimeout(w, 120); })(); });
let markImg = null;
function mark(col) { if (markImg) return markImg; const sym = document.getElementById("symb"); if (!sym) return Promise.resolve(null);
  const vb = sym.getAttribute("viewBox") || "0 0 875 1000", svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"><g fill="${col}">${sym.innerHTML}</g></svg>`;
  return markImg = new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); }); }
const specLine = () => `${cutName(D.pattern[0].cut)} · ${fmt(D.base)} ${T("mm", "מ״מ")} · ${metalName(D.metal)}`;
/* test68 (owner, 16 Dec 2026: "add the date, a nice shot from the side, no need to say natural diamonds, the text in
   capitals, and the diamond's own picture because it looks so good"): the card is the piece in three views of one sheet:
   the whole bracelet, then two framed panels (the bracelet seen from the side, and the stone itself as the chooser shows
   it), the specification in capitals, and the date beside the house's address. */
const loadImg = (src) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
function rrect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
async function makeCard() {
  const wasOn = W.on; if (wasOn) { setWear(false); }
  await settle(); const W0 = 1600, H0 = 2000, cut = D.pattern[0].cut;
  const art = st.card(W0, 1120, undefined, 0.84);
  const side = st.card(1360, 600, new st.THREE.Vector3(0.97, 0.13, 0.2), 0.9);
  if (wasOn) setWear(true); if (!art) return null;
  const gem = await loadImg(`cuts13/${cut}-600.webp`);
  const out = document.createElement("canvas"); out.width = W0; out.height = H0; const x = out.getContext("2d");
  const bg = "#070606"; x.fillStyle = bg; x.fillRect(0, 0, W0, H0); x.drawImage(art, 0, 220);
  /* the render melts into the card's black at its top and foot */
  let g = x.createLinearGradient(0, 220, 0, 420); g.addColorStop(0, bg); g.addColorStop(1, "rgba(7,6,6,0)"); x.fillStyle = g; x.fillRect(0, 220, W0, 200);
  g = x.createLinearGradient(0, 1130, 0, 1340); g.addColorStop(0, "rgba(7,6,6,0)"); g.addColorStop(1, bg); x.fillStyle = g; x.fillRect(0, 1130, W0, 212);
  try { await Promise.all([document.fonts.load("300 64px Jost"), document.fonts.load("500 40px 'Silavu Name'"), document.fonts.load("300 64px Heebo")]); } catch (e) {}
  const m = await mark("#f3ede2"); if (m) { const mh = 104, mw = mh * m.width / m.height; x.drawImage(m, (W0 - mw) / 2, 92, mw, mh); }
  x.textAlign = "center"; x.direction = "ltr"; x.fillStyle = "#f3ede2"; x.font = "500 36px 'Silavu Name', Jost, sans-serif"; x.letterSpacing = "18px"; x.fillText("SILAVU", W0 / 2 + 9, 252);
  x.letterSpacing = "0px"; const he = document.documentElement.lang === "he"; x.direction = he ? "rtl" : "ltr";
  const F = he ? "Heebo" : "Jost", gold = "#c9a878", ink = "#f6f1e6", dim = "rgba(243,237,226,.58)";
  const sp = (px) => { x.letterSpacing = he ? "0px" : px; };
  const UP = (t) => (he ? t : String(t).toUpperCase());
  /* the two panels */
  const PY = 1318, PH = 318, PW = 680, PX = [100, 820];
  const panel = (X, label, draw) => {
    x.save(); rrect(x, X, PY, PW, PH, 24); x.fillStyle = "rgba(243,237,226,.028)"; x.fill(); x.clip(); draw(X); x.restore();
    x.save(); rrect(x, X + .75, PY + .75, PW - 1.5, PH - 1.5, 24); x.strokeStyle = "rgba(201,168,120,.32)"; x.lineWidth = 1.5; x.stroke(); x.restore();
    x.save(); x.textAlign = he ? "right" : "left"; x.fillStyle = gold; x.font = `400 19px ${F}, sans-serif`; sp("6px"); x.fillText(label, he ? X + PW - 30 : X + 30, PY + 46); x.restore(); sp("0px"); };
  const [pa, pb] = he ? [PX[1], PX[0]] : PX;
  panel(pa, T("SIDE VIEW", "מבט מהצד"), (X) => { if (side) { x.drawImage(side, X, PY, PW, PH);
      let s = x.createLinearGradient(0, PY, 0, PY + 90); s.addColorStop(0, "rgba(7,6,6,.85)"); s.addColorStop(1, "rgba(7,6,6,0)"); x.fillStyle = s; x.fillRect(X, PY, PW, 90); } });
  panel(pb, T("THE DIAMOND", "היהלום"), (X) => { const r = x.createRadialGradient(X + PW / 2, PY + PH / 2 + 14, 10, X + PW / 2, PY + PH / 2 + 14, 220); r.addColorStop(0, "rgba(243,237,226,.07)"); r.addColorStop(1, "rgba(243,237,226,0)"); x.fillStyle = r; x.fillRect(X, PY, PW, PH);
      if (gem) { const gh = 232, gw = gh * gem.width / gem.height; x.drawImage(gem, X + (PW - gw) / 2, PY + (PH - gh) / 2 + 18, gw, gh); } });
  /* the specification */
  x.fillStyle = gold; x.font = `400 24px ${F}, sans-serif`; sp("10px"); x.fillText(T("YOUR DESIGN", "העיצוב שלכם"), W0 / 2, 1712);
  const cols = [[T("DIAMOND", "יהלום"), UP(cutName(cut))], [T("STONE SIZE", "גודל אבן"), UP(`${fmt(D.base)} ${T("mm", "מ״מ")}`)], [T("METAL", "מתכת"), UP(metalName(D.metal))]];
  if (he) cols.reverse();
  cols.forEach(([k, v], i) => { const cx = W0 / 2 + (i - 1) * 480;
    x.fillStyle = dim; x.font = `400 20px ${F}, sans-serif`; sp("7px"); x.fillText(k, cx, 1772);
    x.fillStyle = ink; x.font = `300 38px ${F}, sans-serif`; sp("5px"); x.fillText(v, cx, 1826); });
  sp("0px"); x.fillStyle = "rgba(201,168,120,.35)"; [-240, 240].forEach((o) => x.fillRect(W0 / 2 + o - .75, 1746, 1.5, 92));
  g = x.createLinearGradient(W0 / 2 - 620, 0, W0 / 2 + 620, 0); g.addColorStop(0, "rgba(201,168,120,0)"); g.addColorStop(.5, "rgba(201,168,120,.5)"); g.addColorStop(1, "rgba(201,168,120,0)");
  x.fillStyle = g; x.fillRect(W0 / 2 - 620, 1872, 1240, 1.5);
  /* the piece, the date, the house */
  const date = new Date().toLocaleDateString(he ? "he-IL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  x.fillStyle = dim; x.font = `300 23px ${F}, sans-serif`; sp("6px"); x.fillText(UP(T("Tennis bracelet · Price on request", "צמיד טניס · מחיר לפי פנייה")), W0 / 2, 1925);
  x.fillStyle = ink; x.font = `400 23px ${F}, sans-serif`; sp("8px"); x.fillText(`${UP(date)}   ·   SILAVU.COM`, W0 / 2, 1968); x.letterSpacing = "0px";
  return out;
}
async function saveDesign(btn) {
  if (btn) { btn.disabled = true; btn.setAttribute("aria-busy", "true"); }
  try { const c = await makeCard(); if (!c) return; const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.92)), name = `silavu-${D.pattern[0].cut}-${String(D.base).replace(".", "-")}mm-${D.metal}.jpg`;
    const url = URL.createObjectURL(blob), file = typeof File === "function" ? new File([blob], name, { type: "image/jpeg" }) : null;
    window.__d33card = { w: c.width, h: c.height, name, spec: specLine(), url };
    const im = $("#shotImg"); im.src = url; im.alt = T("Your SILAVU design: ", "העיצוב שלכם ב-SILAVU: ") + specLine();
    /* test68 (owner, 16 Dec 2026: "add WhatsApp, Instagram, copy image, save image, and make it all sit beautifully on a
       phone"): four actions in one row. A web page cannot hand a picture straight to WhatsApp or Instagram, so on a
       phone both open the phone's share menu with the picture in it and say which app to pick; where no such menu
       exists, WhatsApp opens with the design written out and a link, and Instagram saves the picture to post. */
    const sh = $("#shot"); let row = sh.querySelector(".s33row"); if (!row) { row = document.createElement("div"); row.className = "s33row"; const cl = $("#shotClose"); cl.parentNode.insertBefore(row, cl); }
    row.classList.add("s68");
    const pngP = new Promise((r) => c.toBlob(r, "image/png"));
    const canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] })), touch = matchMedia("(pointer: coarse)").matches, viaSheet = canShare && touch;
    const hint = $("#shotHint"), base = T("Send it, copy it or save it.", "אפשר לשלוח, להעתיק או לשמור."); hint.setAttribute("aria-live", "polite");
    const say = (t) => { hint.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { hint.textContent = base; }, 4200); };
    const sheet = (t) => { say(t); return navigator.share({ files: [file] }).catch(() => {}); };
    const download = () => { const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); };
    const I = {
      wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.1 7.9c.3-.1.6 0 .7.3l.7 1.6c.1.3 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.4.3.7-.3 1-1.1 1.6-2.1 1.4-3-.6-5.4-3-6-6-.2-1 .4-1.9 1.3-2.2Z" fill="currentColor"/></svg>',
      ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor"/></svg>',
      cp: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.2" y="8.2" width="11.6" height="11.6" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M15.8 8.2V6.4a2.2 2.2 0 0 0-2.2-2.2H6.4a2.2 2.2 0 0 0-2.2 2.2v7.2a2.2 2.2 0 0 0 2.2 2.2h1.8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
      sv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4.4-4.4M12 15l4.4-4.4M5 19.5h14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
    const tile = (k, en, he) => `<button type="button" class="s68b" data-k="${k}"><i>${I[k]}</i><span>${T(en, he)}</span></button>`;
    row.innerHTML = tile("wa", "WhatsApp", "וואטסאפ") + tile("ig", "Instagram", "אינסטגרם") + tile("cp", "Copy", "העתקה") + tile("sv", "Save", "שמירה");
    const link = location.origin + location.pathname + "#build";
    row.querySelector('[data-k="wa"]').onclick = () => { if (viaSheet) sheet(T("Choose WhatsApp in the menu.", "בחרו וואטסאפ בתפריט.")); else { open("https://wa.me/?text=" + encodeURIComponent(T("My SILAVU design: ", "העיצוב שלי ב-SILAVU: ") + specLine() + "\n" + link), "_blank", "noopener"); } };
    row.querySelector('[data-k="ig"]').onclick = () => { if (viaSheet) sheet(T("Choose Instagram in the menu.", "בחרו אינסטגרם בתפריט.")); else { download(); say(T("Saved. Post it from Instagram.", "נשמר. אפשר לפרסם מאינסטגרם.")); } };
    row.querySelector('[data-k="cp"]').onclick = () => {
      const fail = () => say(T("Press and hold the picture, then Copy.", "לחיצה ארוכה על התמונה ואז העתקה."));
      try { if (!navigator.clipboard || typeof ClipboardItem !== "function") return fail();
        navigator.clipboard.write([new ClipboardItem({ "image/png": pngP })]).then(() => say(T("Picture copied.", "התמונה הועתקה.")), fail); } catch (e) { fail(); } };
    row.querySelector('[data-k="sv"]').onclick = () => { if (viaSheet) sheet(T("Choose Save Image in the menu.", "בחרו ״שמירת תמונה״ בתפריט.")); else { download(); say(T("Saved.", "נשמר.")); } };
    hint.textContent = base;
    if (!sh.open) sh.showModal();
  } finally { if (btn) { btn.disabled = false; btn.removeAttribute("aria-busy"); } }
}
$("#save").onclick = () => saveDesign($("#save"));
$("#shotClose").onclick = () => $("#shot").close();
/* test68 (owner, 17 Dec 2026: "let people leave it by clicking outside"): a press outside the card closes it */
$("#shot").addEventListener("click", (e) => { const d = $("#shot"); if (e.target !== d) return; const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });
$("#shotClose").setAttribute("aria-label", T("Close", "סגירה"));
/* on the wrist: the house's own photographs of a bare arm, a woman's and a man's, five skin tones; the wrist's centre,
   half width and axes were measured off each photograph */
/* test34: the house's own photograph of a bare hand on black velvet (the arm comes in from the left); the wrist measured off it */
const HAND = { cx: 0.378, cy: 0.448, r: 0.15, u: [-0.1349, 0.9909], k: 0.42, fit: 1.0, whole: true, ox: 0.5, exp: 1.2 };
const PLATE = { f: { cx: 0.4771, cy: 0.6615, r: 0.1060, u: [0.9589, 0.2836], k: 0.24 }, m: { cx: 0.4866, cy: 0.7040, r: 0.1272, u: [0.9589, 0.2836], k: 0.24 } };
const TONES = ["#e9c3a6", "#d7a47f", "#b47c56", "#8a5a3c", "#5e3c28"];
const W = { on: false, kind: "f", tone: 2 };
const imgCache = {};
function plateImg(kind, tone) { const src = "img/t34-hand-1376.webp"; if (!imgCache[src]) imgCache[src] = new Promise((res, rej) => { const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = rej; im.src = src; }); return imgCache[src]; }
async function wearNow() { try { const im = await plateImg(W.kind, W.tone); if (!W.on) return; st.wear({ img: im, plate: HAND, wrist: D.wrist }); } catch (e) { setWear(false); } }
function wearUI() {
  $("#tones").innerHTML = TONES.map((c, i) => `<button type="button" id="d21-tone-${i + 1}" aria-pressed="${i + 1 === W.tone}" aria-label="${T("Skin tone", "גוון עור")} ${i + 1}" style="background:${c}"></button>`).join("");
  $("#tones").querySelectorAll("button").forEach((b, i) => b.onclick = () => { W.tone = i + 1; wearUI(); wearNow(); });
  seg($("#who"), ["f", "m"], W.kind, (v) => (v === "f" ? T("Her wrist", "יד אישה") : T("His wrist", "יד גבר")), (v) => { W.kind = v; wearNow(); });
}
function setWear(on) {
  W.on = on; sec.classList.toggle("wearing", on); $("#wearbar").hidden = !on;
  ["all", "side", "close", "wrist"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", String(on ? x === "wrist" : false)));
  if (on) { wearUI(); wearNow(); } else { st.unwear(); $("#v-all").setAttribute("aria-pressed", "true"); }
}
$("#v-wrist").onclick = () => setWear(!W.on);
["all", "side", "close"].forEach((k) => $("#v-" + k).addEventListener("click", () => { if (W.on) setWear(false); }, true));
/* turning it on the wrist with a finger */
let wd = null;
$("#c").addEventListener("pointerdown", (e) => { if (!W.on) return; wd = { x: e.clientX }; $("#c").setPointerCapture(e.pointerId); });
$("#c").addEventListener("pointermove", (e) => { if (!W.on || !wd) return; const dx = e.clientX - wd.x; wd.x = e.clientX; st.turnOnWrist(dx * 0.012); });
$("#c").addEventListener("pointerup", () => { wd = null; });
onLang(() => { if (W.on) wearUI(); });
/* the phone's sheet */
$("#sheet").onclick = () => { const p = $(".panel"), o = !p.classList.contains("open"); p.classList.toggle("open", o); $("#sheet").setAttribute("aria-expanded", String(o)); };
$("#enq").onclick = () => { let ct = 0; for (const s of L.list) ct += Math.pow(s.W / CUT_INFO[s.cut].oneCt, 3);
  toForm([[T("Shape", "צורת האבן"), cutName(D.pattern[0].cut)], [T("Stone size", "גודל האבן"), `${fmt(D.base)} ${T("mm", "מ״מ")}`],
    [T("Metal", "מתכת"), metalName(D.metal)]]); };
await breathe(); rebuild(true); if (window.__d21NoShow && st.settleNow) st.settleNow(); await breathe(); if (st.warmUp) st.warmUp();
window.__d21 = { st, D, rebuild, art: () => (W.on ? st.snapshot() : st.card(1100, 760)), play, resetView, saveDesign, makeCard, setLight: (a) => { P.light = a; st.setLight(a); }, get playing() { return P.on; } }; $("#wait").remove();

  } catch (e) { console.error(e); const w = document.getElementById("d21-wait"); if (w) { w.className = "d21fail"; w.textContent = T("This needs WebGL, which this browser has turned off.", "כדי לראות את זה צריך WebGL, וכבוי בדפדפן הזה."); } }
}
/* wake when near, after the reader pauses */
/* test31: the studio is built (shaders compiled, the piece laid out) only once the reader is near AND has stopped
   scrolling for a moment, never in the middle of a scroll, where it froze the page */
if (sec) { let t = 0, near = false, done = false; const now = () => { if (done) return; done = true; clearTimeout(t); removeEventListener("scroll", go); start(); };
  const go = () => { clearTimeout(t); if (!near || done) return; t = setTimeout(() => { if (near) now(); }, 450); };
  /* test54: a hand on the builder before it has woken wakes it at once (no waiting for the scroll to rest) */
  ["pointerdown", "touchstart", "focusin"].forEach((ev) => sec.addEventListener(ev, now, { passive: true, once: true }));
  new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); go(); }, { rootMargin: "1800px 0px" }).observe(sec); addEventListener("scroll", go, { passive: true });
  /* test57: prepared earlier, in idle time: a few seconds after the page has loaded, once the reader has held still for
     a moment, wherever they are (the work is split into short tasks and the shaders compile in the background; nothing
     is drawn until the builder is on screen) */
  const idle = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 300));
  let still = 0, lastS = performance.now(); addEventListener("scroll", () => { lastS = performance.now(); }, { passive: true });
  const early = () => { if (done) return; if (performance.now() - lastS < 700) { clearTimeout(still); still = setTimeout(early, 400); return; } idle(() => { if (!done && performance.now() - lastS >= 700) now(); else { clearTimeout(still); still = setTimeout(early, 500); } }); };
  const arm = () => setTimeout(early, 2500); if (document.readyState === "complete") arm(); else addEventListener("load", arm, { once: true }); }
