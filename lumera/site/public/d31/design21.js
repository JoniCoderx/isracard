/* /test21/: the Line Designer as the home page's "Design yours" (generated from the side demo by b3d/gen21.py).
   It wakes only when the reader comes near it, sleeps when it is off screen, and on a phone a vertical swipe still
   scrolls the page: only a sideways drag turns the piece. */
import { createStudio, layout, CUTS, METALS, CUT_INFO } from "./engine.js";
import { T, fmt, onLang, followDocLang, cutIcon, cutName, metalName, metalShort, seg, watchPanel } from "./ui.js";
const sec = document.getElementById("build");
function site(st) {
  const ph = innerWidth <= 760; st.controls.enableZoom = ph; st.__siteTop = 1; st.__siteBottom = ph ? 64 : 84;
  /* test31: on a phone the piece is the app's stage: one finger turns it, two fingers bring it closer, the page stays put */
  st.renderer.domElement.style.touchAction = ph ? "none" : "pan-y"; if (ph) { st.controls.minDistance = 2.2; st.controls.maxDistance = 14; st.controls.rotateSpeed = .75; st.controls.zoomSpeed = .8; st.controls.dampingFactor = .07; st.controls.minPolarAngle = .78; st.controls.maxPolarAngle = 1.32; }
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
  /* to the form the way the page's own links go there (the page steers its own scrolling) */
  const link = document.querySelector('a.hbook[href="#concierge"]') || document.querySelector('a[href="#concierge"]'), f = document.getElementById("enquire");
  if (link) link.click(); setTimeout(() => { if (f && Math.abs(f.getBoundingClientRect().top) > innerHeight) f.scrollIntoView(); }, 1400);
}
function start() {
  try {


const $ = (s) => sec.querySelector(s.replace(/#([\w-]+)/g, "#d21-$1"));
const st = createStudio($("#c"), { site: true, backdrop: true }); watchPanel(st, $(".panel")); site(st);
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
  if (k === "all") { const p = st.fitPose(); st.flyTo(p.pos, p.target); } else { const f = L.list[Math.floor(L.list.length / 2)].f; st.flyTo(f.p.clone().addScaledVector(f.U, 2.1).add(new V(0, 0.75, 0)), f.p.clone()); } }
$("#v-all").onclick = () => view("all"); $("#v-close").onclick = () => view("close");
$("#v-side").onclick = () => { ["all", "close", "side"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", String(x === "side"))); st.controls.autoRotate = false; const p = st.fitPose(new V(0.95, 0.06, 0.3)); st.flyTo(p.pos, p.target); };
$("#z-in").onclick = () => { if (!W.on) st.zoom(0.72); }; $("#z-out").onclick = () => { if (!W.on) st.zoom(1.38); }; $("#spin").onclick = () => { if (W.on) st.turnOnWrist(0.35); else st.spin(); };
$("#full").onclick = () => { const d = document; try { if (d.fullscreenElement) d.exitFullscreen(); else sec.requestFullscreen().catch(() => {}); } catch (e) {} };
$("#light").addEventListener("input", (e) => st.setLight((+e.target.value * Math.PI) / 180));
/* double-tap (or double-click) a stone: the camera goes to it */
let lastTap = { t: 0, x: 0, y: 0 }, downAt = null;
$("#c").addEventListener("pointerdown", (e) => { downAt = { x: e.clientX, y: e.clientY }; });
$("#c").addEventListener("pointerup", (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 8) return; const n = performance.now();
  if (n - lastTap.t < 320 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) { const i = st.pick(e.clientX, e.clientY); if (i >= 0) { st.focus(i); ["all", "close", "side"].forEach((x) => $("#v-" + x).setAttribute("aria-pressed", "false")); } lastTap.t = 0; }
  else lastTap = { t: n, x: e.clientX, y: e.clientY };
});
/* save as image: the piece at full quality, cropped to where it sits, with its name and its design underneath */
$("#save").onclick = async () => {
  const cr = $("#c").getBoundingClientRect(), src = st.snapshot(), k = src.width / cr.width, p0 = $(".panel").getBoundingClientRect(), mob = innerWidth <= 760, pr = { left: p0.left - cr.left, right: p0.right - cr.left, top: p0.top - cr.top };
  const box = mob ? { x: 0, y: 0, w: cr.width, h: Math.min(cr.height, Math.max(200, pr.top)) } : (pr.left > cr.width / 2 ? { x: 0, y: 0, w: pr.left - 10, h: cr.height } : { x: pr.right + 10, y: 0, w: cr.width - pr.right - 10, h: cr.height });
  const W = Math.round(box.w * k), H = Math.round(box.h * k), foot = Math.round(Math.max(110, W * 0.11)), out = document.createElement("canvas"); out.width = W; out.height = H + foot;
  const x = out.getContext("2d"); x.fillStyle = "#060606"; x.fillRect(0, 0, out.width, out.height);
  x.drawImage(src, box.x * k, box.y * k, W, H, 0, 0, W, H);
  try { await document.fonts.load(`300 ${foot * 0.2}px Jost`); } catch (e) {}
  const by = {}; let ct = 0; for (const s of L.list) { by[s.cut] = (by[s.cut] || 0) + 1; ct += Math.pow(s.W / CUT_INFO[s.cut].oneCt, 3); }
  x.fillStyle = "#f3ede2"; x.textAlign = "center"; x.direction = "ltr";
  x.font = `300 ${Math.round(foot * 0.2)}px Jost, Heebo, sans-serif`; x.letterSpacing = `${Math.round(foot * 0.09)}px`; x.fillText("SILAVU", W / 2, H + foot * 0.36);
  x.letterSpacing = "0px"; x.fillStyle = "rgba(243,237,226,.62)"; x.font = `300 ${Math.round(foot * 0.13)}px Jost, Heebo, sans-serif`; x.direction = document.documentElement.dir;
  x.fillText(`${Object.entries(by).map(([c, n]) => `${n} ${cutName(c)}`).join(" · ")} · ≈${fmt(ct, 2)} ${T("ct", "קראט")} · ${metalName(D.metal)}`, W / 2, H + foot * 0.66);
  const url = out.toDataURL("image/jpeg", 0.93); try { const a = document.createElement("a"); a.href = url; a.download = "silavu-design.jpg"; document.body.appendChild(a); a.click(); a.remove(); } catch (e) {} $("#shotImg").src = url; $("#shotImg").alt = T("Your SILAVU design", "העיצוב שלכם ב-SILAVU");
  $("#shotHint").textContent = T("Saved to your downloads. You can also press and hold the picture to keep it.", "נשמר בהורדות שלכם. אפשר גם ללחוץ לחיצה ארוכה על התמונה כדי לשמור אותה.");
  $("#shot").showModal();
};
$("#shotClose").onclick = () => $("#shot").close();
/* on the wrist: the house's own photographs of a bare arm, a woman's and a man's, five skin tones; the wrist's centre,
   half width and axes were measured off each photograph */
const PLATE = { f: { cx: 0.4771, cy: 0.6615, r: 0.1060, u: [0.9589, 0.2836], k: 0.24 }, m: { cx: 0.4866, cy: 0.7040, r: 0.1272, u: [0.9589, 0.2836], k: 0.24 } };
const TONES = ["#e9c3a6", "#d7a47f", "#b47c56", "#8a5a3c", "#5e3c28"];
const W = { on: false, kind: "f", tone: 2 };
const imgCache = {};
function plateImg(kind, tone) { const src = `img/wrist-${kind}${tone}-${innerWidth < 700 ? 1000 : 1900}.jpg`; if (!imgCache[src]) imgCache[src] = new Promise((res, rej) => { const im = new Image(); im.decoding = "async"; im.onload = () => res(im); im.onerror = rej; im.src = src; }); return imgCache[src]; }
async function wearNow() { try { const im = await plateImg(W.kind, W.tone); if (!W.on) return; st.wear({ img: im, plate: PLATE[W.kind], wrist: D.wrist }); } catch (e) { setWear(false); } }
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
rebuild(true);
window.__d21 = { st, D, rebuild }; $("#wait").remove();

  } catch (e) { console.error(e); const w = document.getElementById("d21-wait"); if (w) { w.className = "d21fail"; w.textContent = T("This needs WebGL, which this browser has turned off.", "כדי לראות את זה צריך WebGL, וכבוי בדפדפן הזה."); } }
}
/* wake when near, after the reader pauses */
/* test31: the studio is built (shaders compiled, the piece laid out) only once the reader is near AND has stopped
   scrolling for a moment, never in the middle of a scroll, where it froze the page */
if (sec) { let t = 0, near = false, done = false; const go = () => { clearTimeout(t); if (!near || done) return; t = setTimeout(() => { if (!near || done) return; done = true; removeEventListener("scroll", go); start(); }, 450); };
  new IntersectionObserver((es) => { near = es.some((e) => e.isIntersecting); go(); }, { rootMargin: "500px 0px" }).observe(sec); addEventListener("scroll", go, { passive: true }); }
