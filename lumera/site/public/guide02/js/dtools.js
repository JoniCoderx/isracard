/* SILAVU guide — the diamond tools (chapter 02). One entry for six pages: reads the page's data-dt and loads only that
   page's code (js/dtools-<name>.js). Returns a synchronous cleanup so leaving the page before the import finishes is safe. */
export function mount(main, ctx) {
  const root = main.querySelector("[data-dt]"); if (!root) return () => {};
  const name = root.getAttribute("data-dt");
  let done = false, inner = null;
  import(`./dtools-${name}.js`).then((m) => {
    if (done) return;
    const r = m.mount(root, ctx);
    inner = typeof r === "function" ? r : null;
  }).catch((e) => { console.error("dtools: " + name, e); root.classList.add("dt-nojs"); });
  return () => { done = true; if (inner) { try { inner(); } catch (e) { console.error(e); } } inner = null; };
}
