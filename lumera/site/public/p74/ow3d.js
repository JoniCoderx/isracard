/* the bracelet in 3D, in the place of its photograph. Fetched only when someone asks for it (ow75.js); the engine is the house's own, untouched (d68/engine.js) */
import { createStudio, layout } from "../d68/engine.js";
window.__d21NoShow = true;
export function open3(canvas, D) {
  const ph = innerWidth <= 760, st = createStudio(canvas, { site: true, backdrop: true }), c = st.controls; let was = ""; if (st.floor) st.floor.visible = false; /* on plain black, as in the photographs: no marble under it */
  c.enableZoom = ph; canvas.style.touchAction = ph ? "none" : "pan-y"; st.setFree({ top: ph ? 10 : 0, bottom: ph ? 14 : 0 }); if (st.setFitScale) st.setFitScale(ph ? 1.02 : 1);
  if (ph) { c.zoomToCursor = false; c.minDistance = 2.2; c.maxDistance = 14; c.rotateSpeed = .75; c.zoomSpeed = .8; c.dampingFactor = .07; c.minPolarAngle = .78; c.maxPolarAngle = 1.32; }
  const set = () => { const p = D.pattern[0], k = [p.cut, D.base, D.wrist].join(); st.setMetal(D.metal); if (k === was) return; was = k; const w = D.wristSet ? D.wrist : 17; st.build(layout(() => ({ cut: p.cut, W: D.base }), w), w); };
  set(); if (st.settleNow) st.settleNow(); if (st.warmUp) st.warmUp();
  const ready = new Promise((ok) => { if (st.firstFrame) return ok(); addEventListener("d21frame", () => ok(), { once: true }); });
  return { set, ready, active: (v) => st.setActive(v), size: () => dispatchEvent(new Event("resize")) };
}
