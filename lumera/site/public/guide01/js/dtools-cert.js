/* SILAVU guide — Diamond Certificates: the annotated sample report. The numbered pins on the drawing and the list of
   notes open together; everything is readable without script (all notes are in the page), the script only links them. */
export function mount(root, ctx) {
  const box = root.querySelector("[data-cert]"); if (!box) return () => {};
  const items = [...box.querySelectorAll("[data-note]")], pins = [...box.querySelectorAll("[data-pin]")];
  box.classList.add("js");
  function sel(i, scroll) {
    items.forEach((li, j) => { const on = j === i; li.classList.toggle("on", on); li.querySelector("button").setAttribute("aria-expanded", String(on)); });
    pins.forEach((p, j) => p.classList.toggle("on", j === i));
    if (scroll && matchMedia("(max-width: 900px)").matches) items[i].scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  pins.forEach((p, i) => { p.setAttribute("tabindex", "0"); p.setAttribute("role", "button"); p.setAttribute("aria-label", items[i].querySelector("button").textContent.trim()); });
  const onClick = (e) => {
    const b = e.target.closest("[data-note] button"); if (b) { sel(items.indexOf(b.closest("[data-note]"))); return; }
    const p = e.target.closest("[data-pin]"); if (p) sel(+p.dataset.pin, true);
  };
  const onKey = (e) => { const p = e.target.closest && e.target.closest("[data-pin]"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sel(+p.dataset.pin, true); } };
  box.addEventListener("click", onClick); box.addEventListener("keydown", onKey);
  sel(0);
  return () => { box.removeEventListener("click", onClick); box.removeEventListener("keydown", onKey); box.classList.remove("js"); };
}
