/* SILAVU guide — Carat Visualizer: twelve shapes from 0.25 to 5 ct, drawn in millimetres at the screen's px-per-mm
   (calibrated with an ID-1 card, or shared with the Size Studio), on a finger or as a line-up. */
import { SHAPES, NAMES, dims, stoneGroup, getPxPerMm, setPxPerMm, clearPxPerMm, stoneSVG } from "./dtools-data.js";

const CARD_W = 85.6, CARD_H = 53.98;
const FINGERS = [[15.7, "US 5"], [17.3, "US 7"], [18.9, "US 9"]]; // inner ring diameters (mm) ≈ the finger's width
const ROW = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5];

export function mount(root, ctx) {
  const he = ctx.lang === "he", K = [];
  const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); K.push(() => el.removeEventListener(ev, f, o)); };
  const box = root.querySelector("[data-carat]"), svg = box.querySelector(".dt-viz-svg"), stage = box.querySelector(".dt-viz-stage");
  const ct = box.querySelector("#cv-ct"), ctO = box.querySelector("#cv-ct-o"), q = (k) => box.querySelector(`[data-o="${k}"]`);
  const nf = (n, d) => n.toLocaleString(he ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
  const MM = he ? " מ\"מ" : " mm", CT = he ? " קראט" : " ct";
  let shape = "round", view = "finger", finger = 1, cal = getPxPerMm();

  // chip icons
  box.querySelectorAll("[data-ico]").forEach((s) => { s.innerHTML = stoneSVG(s.dataset.ico); });
  // finger-width chooser (added here: it only makes sense with the drawing)
  const fw = document.createElement("div"); fw.className = "dt-fw"; fw.setAttribute("role", "group"); fw.setAttribute("aria-label", he ? "רוחב האצבע" : "Finger width");
  fw.innerHTML = FINGERS.map(([d, us], i) => `<button type="button" data-f="${i}" aria-pressed="${i === finger}">${[he ? "דקה" : "Slender", he ? "בינונית" : "Medium", he ? "מלאה" : "Fuller"][i]} <span class="g-num">${nf(d, 1)}${MM}</span></button>`).join("");
  box.querySelector(".dt-toggles").after(fw);

  function draw() {
    const c = +ct.value, W = Math.max(280, stage.clientWidth), px = cal.v, d = dims(shape, c);
    let h, body = "";
    if (view === "finger") {
      const f = FINGERS[finger][0], H = Math.round(Math.max(240, Math.min(520, (W < 700 ? 44 : 62) * px))); h = H;
      const cx = W / 2, cy = H * 0.46, fwpx = f * px, gap = 2.2 * px;
      const fingerPath = (x, w, top) => `M${x - w / 2} ${H + 4}V${top + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${top + w / 2}V${H + 4}Z`;
      const side = fwpx * 0.93, top0 = cy - Math.min(28 * px, cy - 8);
      body += `<path class="fg side" d="${fingerPath(cx - fwpx / 2 - gap - side / 2, side, top0 + 6 * px)}"/><path class="fg side" d="${fingerPath(cx + fwpx / 2 + gap + side / 2, side * .9, top0 + 3 * px)}"/>`;
      body += `<path class="fg" d="${fingerPath(cx, fwpx, top0)}"/>`;
      body += `<rect class="band" x="${cx - fwpx / 2 - .4 * px}" y="${cy - 1.1 * px}" width="${fwpx + .8 * px}" height="${2.2 * px}" rx="${.6 * px}"/>`;
      body += stoneGroup(shape, cx, cy, d.w * px);
      const nw = fwpx * .62; body += `<path class="nail" d="M${cx - nw / 2} ${top0 + fwpx * .95}V${top0 + fwpx * .55}A${nw / 2} ${nw / 2} 0 0 1 ${cx + nw / 2} ${top0 + fwpx * .55}V${top0 + fwpx * .95}"/>`;
      for (const yy of [cy + 9 * px, cy + 10 * px]) body += `<path class="crease" d="M${cx - fwpx * .3} ${yy}Q${cx} ${yy + 1.2 * px} ${cx + fwpx * .3} ${yy}"/>`;
      body += rule(16, H - 20) + `<text class="dim" x="${W - 16}" y="${H - 14}" text-anchor="end">${he ? "אצבע ברוחב" : "finger"} ${nf(f, 1)}${MM}</text>`;
    } else {
      const g = 3 * px, tot = ROW.reduce((s, r) => s + dims(shape, r).w * px, 0) + g * (ROW.length - 1);
      const maxL = dims(shape, 5).l * px; h = Math.max(220, maxL + 110);
      const W2 = Math.max(W, tot + 40); svg.style.width = W2 + "px";
      let x = (W2 - tot) / 2; const base = h - 72;
      for (const r of ROW) { const dd = dims(shape, r), ww = dd.w * px, on = Math.abs(r - c) < 0.026;
        body += stoneGroup(shape, x + ww / 2, base - dd.l * px / 2, ww, on ? "dt-st on" : "dt-st");
        body += `<text class="dim${on ? " on" : ""}" x="${x + ww / 2}" y="${base + 22}" text-anchor="middle">${nf(r, r < 1 && r !== .5 ? 2 : r % 1 ? 1 : 0)}</text>`; x += ww + g; }
      body += rule(Math.max(16, (W2 - tot) / 2), h - 18);
      svg.setAttribute("viewBox", `0 0 ${W2} ${h}`); svg.setAttribute("width", W2); svg.setAttribute("height", h); svg.innerHTML = body;
      readout(c, d); return;
    }
    svg.style.width = ""; svg.setAttribute("viewBox", `0 0 ${W} ${h}`); svg.setAttribute("width", W); svg.setAttribute("height", h); svg.innerHTML = body;
    readout(c, d);
  }
  function rule(x, y) { // a 10 mm scale bar, so the scale is always stated
    const L = 10 * cal.v; let t = `<path class="rule" d="M${x} ${y - 5}V${y}H${x + L}V${y - 5}M${x + L / 2} ${y - 3}V${y}"/>`;
    return t + `<text class="dim" x="${x}" y="${y + 14}">10${MM}</text>`;
  }
  function readout(c, d) {
    ctO.textContent = nf(c, 2) + CT; q("ct").textContent = nf(c, 2) + CT; q("name").textContent = NAMES[shape][he ? 1 : 0];
    q("mm").textContent = "≈ " + nf(d.l, 1) + " × " + nf(d.w, 1) + MM;
    q("area").textContent = (he ? "שטח פנים ≈ " : "face-up ≈ ") + nf(d.area, 0) + (he ? " מ\"מ²" : " mm²") + " · " + nf(d.area / dims("round", c).area * 100, 0) + "% " + (he ? "מעגול באותו משקל" : "of a round of the same weight");
    q("cal").textContent = cal.cal ? (he ? "בגודל אמיתי לפי הכיול שלכם." : "True to scale, from your calibration.") : (he ? "קנה מידה משוער — כיילו לקבלת גודל אמיתי." : "Approximate scale — calibrate for true size.");
    q("cal").classList.toggle("ok", cal.cal);
    svg.setAttribute("aria-label", (he ? `${NAMES[shape][1]} של ${nf(c, 2)} קראט, כ-${nf(d.l, 1)} × ${nf(d.w, 1)} מ"מ` : `${NAMES[shape][0]} of ${nf(c, 2)} ct, about ${nf(d.l, 1)} × ${nf(d.w, 1)} mm`));
    spread(c);
  }
  const tb = root.querySelector("[data-spread]");
  function spread(c) {
    const ra = dims("round", c).area;
    tb.innerHTML = SHAPES.map((k) => ({ k, d: dims(k, c) })).sort((a, b) => b.d.area - a.d.area).map(({ k, d }) =>
      `<tr${k === shape ? ' class="on"' : ""}><td>${NAMES[k][he ? 1 : 0]}</td><td>${nf(d.l, 1)} × ${nf(d.w, 1)}</td><td>${nf(d.area, 0)}</td><td>${nf(d.area / ra * 100, 0)}%</td></tr>`).join("");
  }
  let raf = 0; const req = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); };
  on(ct, "input", req);
  on(box, "click", (e) => {
    const s = e.target.closest("[data-s]"); if (s) { shape = s.dataset.s; box.querySelectorAll("[data-s]").forEach((b) => b.setAttribute("aria-pressed", String(b === s))); req(); }
    const v = e.target.closest("[data-view]"); if (v) { view = v.dataset.view; box.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b === v))); fw.hidden = view !== "finger"; req(); }
    const f = e.target.closest("[data-f]"); if (f) { finger = +f.dataset.f; fw.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", String(b === f))); req(); }
  });

  // calibration
  const cb = box.querySelector("[data-cal]"), cp = box.querySelector(".dt-calp"), card = cp.querySelector(".dt-card"), cr = cp.querySelector("#cv-cal");
  let tmp = cal.v;
  function drawCard() {
    const avail = cp.clientWidth - 2, portrait = CARD_W * tmp > avail, w = (portrait ? CARD_H : CARD_W) * tmp, h = (portrait ? CARD_W : CARD_H) * tmp;
    card.style.width = w.toFixed(1) + "px"; card.style.height = h.toFixed(1) + "px"; card.classList.toggle("pt", portrait);
    cr.setAttribute("aria-valuetext", (he ? "פיקסלים למילימטר: " : "pixels per millimetre: ") + tmp.toFixed(2));
  }
  on(cb, "click", () => { const o = cp.hidden; cp.hidden = !o; cb.setAttribute("aria-expanded", String(o)); if (o) { tmp = cal.v; cr.value = tmp; drawCard(); } });
  on(cr, "input", () => { tmp = +cr.value; drawCard(); });
  cp.querySelectorAll(".dt-step").forEach((b) => on(b, "click", () => { tmp = Math.max(2, Math.min(12, tmp + +b.dataset.d * 0.02)); cr.value = tmp; drawCard(); }));
  on(cp.querySelector(".dt-calsave"), "click", () => { setPxPerMm(tmp); cal = { v: tmp, cal: true }; cp.hidden = true; cb.setAttribute("aria-expanded", "false"); cb.focus(); draw(); });
  on(cp.querySelector(".dt-calreset"), "click", () => { clearPxPerMm(); cal = getPxPerMm(); tmp = cal.v; cr.value = tmp; drawCard(); draw(); });

  const ro = new ResizeObserver(() => { req(); if (!cp.hidden) drawCard(); }); ro.observe(stage);
  draw();
  return () => { cancelAnimationFrame(raf); ro.disconnect(); K.forEach((f) => f()); fw.remove(); };
}
