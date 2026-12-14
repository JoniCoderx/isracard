/* test34's floating stone: wakes when near, sleeps off screen; the cut buttons change the stone; without WebGL, the
   house's own picture of that cut. */
import { createGem } from "./engine.js";
const sec = document.getElementById("stone34");
if (sec) {
  const cv = sec.querySelector("#s34c"), ph = sec.querySelector(".s34ph"), btns = [...sec.querySelectorAll(".s34cuts button")];
  let gem = null, started = false;
  const pick = (c) => { btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cut === c))); if (gem) gem.setCut(c); else ph.src = "cuts13/" + c + "-600.webp";
    if (matchMedia("(max-width: 760px)").matches && navigator.vibrate) try { navigator.vibrate(5); } catch (e) {} };
  btns.forEach((b) => (b.onclick = () => pick(b.dataset.cut)));
  const fail = () => { cv.hidden = true; ph.hidden = false; };
  new IntersectionObserver((es) => { const on = es.some((e) => e.isIntersecting);
    if (on && !started) { started = true; try { const t = document.createElement("canvas"); if (!(t.getContext("webgl2"))) return fail(); gem = createGem(cv); } catch (e) { console.error(e); fail(); } }
    if (gem) gem.setActive(on); }, { rootMargin: "300px 0px" }).observe(sec);
}
