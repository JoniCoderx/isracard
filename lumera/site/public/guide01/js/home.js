/* SILAVU — The Jewellery Guide: the entrance.
   - the ICON film: loaded only after the page has settled, at the size the screen needs; plays only while on screen and the
     tab is visible; never plays for readers who prefer reduced motion or save data (the poster stays); can be paused
   - the chapter index: on wide screens the plate shows the chapter being read (by scroll) or pointed at (by hover/focus);
     with a fine pointer, the chapter names warm to champagne where the pointer passes */

export function mount(main) {
  const offs = [], on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };
  const mq = (q) => matchMedia(q).matches;
  let raf = 0, raf2 = 0, io = null, idle = 0;

  /* ---- the film ---- */
  const v = main.querySelector(".hm-v"), pp = main.querySelector(".hm-pp");
  const still = mq("(prefers-reduced-motion: reduce)") || (navigator.connection && navigator.connection.saveData);
  if (v && !still) {
    let visible = false, userPaused = false, loaded = false;
    const want = () => visible && !userPaused && !document.hidden;
    const sync = () => { if (!loaded) return; if (want()) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); };
    const load = () => {
      if (loaded) return; loaded = true;
      const px = v.getBoundingClientRect().width * (devicePixelRatio || 1);
      v.src = new URL(px > 760 ? v.dataset.src : v.dataset.srcSm, location.href).href;
      v.preload = "auto"; if (pp) pp.hidden = false; sync();
    };
    io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) load(); sync(); }, { threshold: 0.2 });
    // wait for the page to settle (fonts, poster) before fetching the film, so it never competes with first paint
    const start = () => io.observe(v);
    const later = () => { idle = setTimeout(start, 300); };
    if (document.readyState === "complete") later(); else on(window, "load", later, { once: true });
    on(document, "visibilitychange", sync);
    if (pp) on(pp, "click", () => {
      userPaused = !userPaused; pp.setAttribute("aria-pressed", String(userPaused));
      const he = document.documentElement.lang === "he";
      pp.textContent = userPaused ? (he ? "הפעלת הסרט" : "Play film") : (he ? "השהיית הסרט" : "Pause film");
      sync();
    });
  }

  /* ---- the index ---- */
  const list = main.querySelector(".hx-list"), items = [...main.querySelectorAll(".hx-i")], plates = [...main.querySelectorAll(".hx-p")];
  if (list && items.length) {
    let hovered = null, cur = null;
    const show = (id) => {
      if (id === cur) return; cur = id;
      items.forEach((i) => i.classList.toggle("on", i.dataset.ch === id));
      plates.forEach((p) => p.classList.toggle("on", p.dataset.ch === id));
    };
    // by scroll (wide screens): the chapter nearest the middle of the screen
    const measure = () => {
      raf = 0; if (hovered || !mq("(min-width: 901px)")) return;
      const r = list.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const mid = innerHeight * 0.5; let best = items[0], d = Infinity;
      for (const i of items) { const b = i.getBoundingClientRect(), c = Math.abs(b.top + b.height / 2 - mid); if (c < d) { d = c; best = i; } }
      show(best.dataset.ch);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    on(window, "scroll", onScroll, { passive: true }); on(window, "resize", onScroll); onScroll();
    // by pointer or keyboard
    items.forEach((i) => {
      on(i, "pointerenter", () => { hovered = i; show(i.dataset.ch); });
      on(i, "focusin", () => { hovered = i; show(i.dataset.ch); });
    });
    on(list, "pointerleave", () => { hovered = null; onScroll(); });
    on(list, "focusout", (e) => { if (!list.contains(e.relatedTarget)) { hovered = null; onScroll(); } });

    // the light (fine pointers): each name gets the pointer position in its own coordinates, once per frame
    if (mq("(hover: hover) and (pointer: fine)")) {
      const names = items.map((i) => i.querySelector(".hx-t"));
      let px = 0, py = 0;
      const paint = () => {
        raf2 = 0;
        for (const n of names) { const b = n.getBoundingClientRect(); n.style.setProperty("--mx", (px - b.left).toFixed(0) + "px"); n.style.setProperty("--my", (py - b.top).toFixed(0) + "px"); }
      };
      on(list, "pointermove", (e) => { px = e.clientX; py = e.clientY; if (!raf2) raf2 = requestAnimationFrame(paint); }, { passive: true });
      on(list, "pointerleave", () => { names.forEach((n) => { n.style.removeProperty("--mx"); n.style.removeProperty("--my"); }); });
    }
  }

  return () => {
    offs.forEach((f) => f());
    if (raf) cancelAnimationFrame(raf); if (raf2) cancelAnimationFrame(raf2);
    if (idle) clearTimeout(idle);
    if (io) io.disconnect();
    if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  };
}
