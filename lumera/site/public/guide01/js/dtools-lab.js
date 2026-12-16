/* SILAVU guide — Natural vs Lab-Grown: the formation tabs (natural · HPHT · CVD), keyboard-operable per the ARIA tabs pattern. */
export function mount(root, ctx) {
  const box = root.querySelector("[data-origin]"); if (!box) return () => {};
  const tabs = [...box.querySelectorAll('[role="tab"]')], panels = tabs.map((t) => box.querySelector("#" + t.getAttribute("aria-controls")));
  function sel(i, focus) {
    tabs.forEach((t, j) => { const on = j === i; t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1; panels[j].hidden = !on; });
    if (focus) tabs[i].focus();
  }
  const onClick = (e) => { const t = e.target.closest('[role="tab"]'); if (t) sel(tabs.indexOf(t)); };
  const onKey = (e) => {
    const t = e.target.closest('[role="tab"]'); if (!t) return; let i = tabs.indexOf(t); const rtl = ctx.lang === "he" ? -1 : 1;
    if (e.key === "ArrowRight") i += rtl; else if (e.key === "ArrowLeft") i -= rtl; else if (e.key === "Home") i = 0; else if (e.key === "End") i = tabs.length - 1; else return;
    e.preventDefault(); sel((i + tabs.length) % tabs.length, true);
  };
  box.addEventListener("click", onClick); box.addEventListener("keydown", onKey);
  return () => { box.removeEventListener("click", onClick); box.removeEventListener("keydown", onKey); };
}
