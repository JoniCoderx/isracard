/* shared helpers of the three builders: language, the cut icons drawn from the engine's own outlines, the enquiry */
import { outline, CUT_NAMES, METALS } from "./engine.js";

export const state = { lang: "en" };
try { const l = localStorage.getItem("silavu3d-lang"); if (l === "he" || l === "en") state.lang = l; } catch (e) {}
export const he = () => state.lang === "he";
export const T = (en, hb) => (he() ? hb : en);
export const fmt = (n, d = 1) => Number(n).toLocaleString(he() ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
const listeners = [];
export function onLang(f) { listeners.push(f); }
export function applyLang() {
  document.documentElement.lang = state.lang; document.documentElement.dir = he() ? "rtl" : "ltr";
  document.querySelectorAll("[data-en]").forEach((el) => { el.textContent = el.dataset[state.lang]; });
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.l === state.lang)));
  listeners.forEach((f) => f());
}
/* inside the site: the language is the page's own, followed as it changes */
export function followDocLang() {
  const read = () => { const l = document.documentElement.lang === "he" ? "he" : "en"; if (l === state.lang && read.done) return; read.done = true; state.lang = l; listeners.forEach((f) => f()); };
  read(); new MutationObserver(read).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "data-lang"] });
}
export function wireLang() {
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { state.lang = b.dataset.l; try { localStorage.setItem("silavu3d-lang", state.lang); } catch (e) {} applyLang(); }));
}
/* a cut's outline as a small line drawing, the table drawn inside it */
export function cutIcon(cut) {
  const o = outline(cut, 48); let mx = 0; for (const [x, z] of o) mx = Math.max(mx, Math.abs(x), Math.abs(z));
  const pts = (s) => o.map(([x, z]) => `${(16 + (x / mx) * 13 * s).toFixed(1)},${(16 + (z / mx) * 13 * s).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="${pts(1)}" fill="none" stroke="currentColor" stroke-width="1"/><polygon points="${pts(0.55)}" fill="none" stroke="currentColor" stroke-width=".7" opacity=".7"/></svg>`;
}
export const cutName = (c) => CUT_NAMES[c][he() ? 1 : 0];
export const metalName = (m) => METALS[m][state.lang];
export const metalShort = (m) => ({ white: ["White", "לבן"], yellow: ["Yellow", "צהוב"], rose: ["Rose", "אדום"], platinum: ["Platinum", "פלטינה"] })[m][he() ? 1 : 0];
export function seg(el, values, current, label, onPick) {
  el.innerHTML = values.map((v) => `<button type="button" id="${el.id}-${String(v).replace(/\W/g, "")}" aria-pressed="${v === current}">${label(v)}</button>`).join("");
  el.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => { el.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); onPick(values[i]); }));
}
export function enquire(rows) {
  let d = document.getElementById("enq");
  if (!d) { d = document.createElement("dialog"); d.id = "enq"; document.body.appendChild(d); }
  d.innerHTML = `<h2>${T("Your design", "העיצוב שלכם")}</h2><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}<dt>${T("Price", "מחיר")}</dt><dd>${T("Price on request", "מחיר לפי פנייה")}</dd></dl>
    <p>${T("This is a preview. Nothing has been sent from this page.", "זו תצוגה מקדימה. שום דבר לא נשלח מהדף הזה.")}</p>
    <div class="row"><button type="button" class="ghost" id="enq-copy">${T("Copy summary", "העתקת הסיכום")}</button><button type="button" class="go" id="enq-close">${T("Close", "סגירה")}</button></div>`;
  d.querySelector("#enq-close").onclick = () => d.close();
  d.querySelector("#enq-copy").onclick = () => { const txt = rows.map(([k, v]) => `${k}: ${v}`).join("\n"); try { navigator.clipboard.writeText(txt).catch(() => {}); } catch (e) {} };
  d.showModal();
}

/* tell the studio which part of the screen the panel covers */
export function watchPanel(st, panel) {
  /* measured against the canvas, so it holds whether the studio fills the window or one section of a page */
  const upd = () => { if (st.__play) { st.setFree({}); return; } const c = st.renderer.domElement.getBoundingClientRect(), r = panel.getBoundingClientRect(), w = c.width, h = c.height;
    const top = st.__siteTop || (innerWidth <= 760 ? 60 : 0); if (r.top >= c.bottom - 2) { st.setFree({ top, bottom: st.__siteBottom || 0 }); return; } if (innerWidth <= 760) st.setFree({ bottom: Math.max(st.__siteBottom || 0, c.bottom - r.top), top }); else if (r.left - c.left > w / 2) st.setFree({ right: c.right - r.left + 10, top }); else st.setFree({ left: r.right - c.left + 10, top }); };
  upd(); addEventListener("resize", upd); onLang(upd); if (window.ResizeObserver) new ResizeObserver(upd).observe(panel); panel.addEventListener("transitionend", upd); return upd;
}
