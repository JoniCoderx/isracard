/* SILAVU — The Jewellery Guide · chapter 02, the Diamond Library: the viewer's controls on diamonds/ and on every
   diamonds/<shape>/ page. The 3D itself lives in diamond3d.js (shared with the diamond tools).
   Markup (written by src/guide01/pages/20-diamonds.mjs):
     [data-dv] data-shape data-lock   the stage: canvas.dv-cv, the caption (.dv-name, .dv-fam), the hint
     [data-dv-shape=<key>]            shape buttons (radiogroup) — only on the main page
     [data-dv-act=inspect|in|out|reset], [data-dv-light]   the controls
     [data-dv-more]                   the link to the selected shape's page (href and text follow the selection) */
import { SHAPES, SHAPE_NAMES, SHAPE_SLUGS, createDiamondViewer } from "./diamond3d.js";

const FAM = {
  en: { brilliant: "Brilliant cut", step: "Step cut", mixed: "Mixed cut" },
  he: { brilliant: "ליטוש בריליאנט", step: "ליטוש מדרגות", mixed: "ליטוש משולב" },
};

export function mount(main, ctx) {
  const lang = ctx.lang === "he" ? "he" : "en", offs = [], viewers = [];
  const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); offs.push(() => el.removeEventListener(ev, f, o)); };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (const root of main.querySelectorAll("[data-dv]")) {
    const canvas = root.querySelector(".dv-cv"); if (!canvas) continue;
    let shape = SHAPES.includes(root.dataset.shape) ? root.dataset.shape : "round";
    const v = createDiamondViewer(canvas, { shape, lang, interactive: true, autoRotate: true, quality: "auto" });
    viewers.push(v);
    v.ready.then((info) => { root.classList.toggle("dv-live", !!info.webgl); root.classList.toggle("dv-still", !info.webgl); });

    const nameEl = root.querySelector(".dv-name"), famEl = root.querySelector(".dv-fam"), more = root.querySelector("[data-dv-more]"), live = root.querySelector(".dv-live-msg");
    const btns = [...root.querySelectorAll("[data-dv-shape]")];
    function select(key, focus) {
      if (!SHAPES.includes(key) || key === shape) return; shape = key;
      v.setShape(key, { animate: !reduce });
      btns.forEach((b) => { const sel = b.dataset.dvShape === key; b.setAttribute("aria-checked", sel ? "true" : "false"); b.tabIndex = sel ? 0 : -1; if (sel && focus) b.focus(); });
      const b = btns.find((x) => x.dataset.dvShape === key);
      if (nameEl) { nameEl.textContent = SHAPE_NAMES[key][lang === "he" ? 1 : 0]; }
      if (famEl && b) famEl.textContent = b.dataset.fam || "";
      if (more) { more.href = more.href.replace(/diamonds\/[a-z-]+\/$/, "diamonds/" + SHAPE_SLUGS[key] + "/"); const t = more.querySelector("span"); if (t) t.textContent = more.dataset[lang === "he" ? "tplHe" : "tpl"].replace("%", SHAPE_NAMES[key][lang === "he" ? 1 : 0]); }
      if (live) live.textContent = SHAPE_NAMES[key][lang === "he" ? 1 : 0];
      // keep the chosen chip in view inside its own row (never the page)
      if (b) { const row = b.parentElement, r = b.getBoundingClientRect(), rr = row.getBoundingClientRect(); if (r.left < rr.left || r.right > rr.right) row.scrollBy({ left: r.left - rr.left - (rr.width - r.width) / 2, behavior: reduce ? "auto" : "smooth" }); }
    }
    for (const b of btns) {
      on(b, "click", () => select(b.dataset.dvShape, false));
      on(b, "keydown", (e) => {
        const i = btns.indexOf(b), rtl = document.documentElement.dir === "rtl"; let j = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + ((e.key === "ArrowRight" && rtl) ? -1 : 1) + btns.length) % btns.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i + ((e.key === "ArrowLeft" && rtl) ? 1 : -1) + btns.length) % btns.length;
        else if (e.key === "Home") j = 0; else if (e.key === "End") j = btns.length - 1;
        if (j >= 0) { e.preventDefault(); select(btns[j].dataset.dvShape, true); }
      });
    }

    // the controls
    let zoom = 1, inspect = false;
    const insBtn = root.querySelector('[data-dv-act="inspect"]');
    const setInspect = (x) => { inspect = x; v.setInspect(x); zoom = x ? 2.2 : 1; root.classList.toggle("dv-inspect", x); if (insBtn) insBtn.setAttribute("aria-pressed", x ? "true" : "false"); };
    for (const b of root.querySelectorAll("[data-dv-act]")) on(b, "click", () => {
      const a = b.dataset.dvAct;
      if (a === "inspect") setInspect(!inspect);
      else if (a === "in") { zoom = Math.min(4, (v.state.zoom || zoom) * 1.3); v.setZoom(zoom); }
      else if (a === "out") { zoom = Math.max(0.7, (v.state.zoom || zoom) / 1.3); v.setZoom(zoom); }
      else if (a === "reset") { setInspect(false); v.setZoom(1); v.setTilt(0); v.setRotation(0.5); setLight(-0.75, 0.95); }
    });
    on(canvas, "pointerdown", () => root.classList.add("dv-touched"), { passive: true });
    on(canvas, "keydown", (e) => { if (e.key === "Escape" && inspect) setInspect(false); });

    // the light: a small dome seen from above; the dot is the lamp (centre = overhead, rim = low on the horizon)
    const pad = root.querySelector("[data-dv-light]"), dot = pad && pad.querySelector("i");
    let laz = -0.75, lel = 0.95;
    function setLight(az, el) {
      laz = az; lel = Math.max(0.08, Math.min(Math.PI / 2, el)); v.setLight(laz, lel);
      if (dot) { const r = 1 - lel / (Math.PI / 2); dot.style.transform = `translate(${(Math.sin(laz) * r * 50).toFixed(2)}%, ${(Math.cos(laz) * r * 50).toFixed(2)}%)`; dot.parentElement.style.setProperty("--r", r.toFixed(3)); }
      if (pad) pad.setAttribute("aria-valuetext", (lang === "he" ? "כיוון " : "Direction ") + Math.round(((laz * 180) / Math.PI + 360) % 360) + "°, " + (lang === "he" ? "גובה " : "height ") + Math.round((lel * 180) / Math.PI) + "°");
    }
    if (pad) {
      setLight(laz, lel);
      let dragging = false;
      const fromEvent = (e) => { const r = pad.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, d = Math.min(1, Math.hypot(x, y));
        setLight(Math.atan2(x, y), (1 - d) * (Math.PI / 2)); };
      on(pad, "pointerdown", (e) => { dragging = true; try { pad.setPointerCapture(e.pointerId); } catch (_) {} fromEvent(e); root.classList.add("dv-touched"); });
      on(pad, "pointermove", (e) => { if (dragging) fromEvent(e); });
      const up = () => { dragging = false; }; on(pad, "pointerup", up); on(pad, "pointercancel", up);
      on(pad, "keydown", (e) => { const s = 0.12; let used = true;
        if (e.key === "ArrowLeft") setLight(laz + s, lel); else if (e.key === "ArrowRight") setLight(laz - s, lel);
        else if (e.key === "ArrowUp") setLight(laz, lel + 0.08); else if (e.key === "ArrowDown") setLight(laz, lel - 0.08); else used = false;
        if (used) e.preventDefault(); });
    }
  }

  // the index stills: a gentle reveal as they enter (once)
  const io = "IntersectionObserver" in window ? new IntersectionObserver((ents) => { for (const en of ents) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }, { rootMargin: "0px 0px -8% 0px" }) : null;
  main.querySelectorAll(".dl-rise").forEach((el) => { if (io && !reduce) io.observe(el); else el.classList.add("in"); });

  return () => { offs.forEach((f) => f()); viewers.forEach((v) => v.dispose()); if (io) io.disconnect(); };
}
