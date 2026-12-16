/* SILAVU guide — Diamond Comparison: two shapes side by side at the same carat weight, turned together, lit together,
   at true relative size. Two viewers from diamond3d.js when WebGL is available; a 2D drawing otherwise (and until the
   first real frame). Rotation is handled here (the viewers are created non-interactive) so both always stay in step. */
import { SHAPES, NAMES, DATA, dims, stoneGroup, loadViewer, webglOK } from "./dtools-data.js";

const STYLE = { brilliant: ["Brilliant", "בריליאנט"], step: ["Step", "מדרגות"], mixed: ["Mixed (step outline, brilliant facets)", "משולב (קו מתאר של מדרגות, פאות בריליאנט)"] };
const POINTS = {
  round: ["None", "אין"], oval: ["None", "אין"], emerald: ["Cut corners", "פינות קטומות"], radiant: ["Cut corners", "פינות קטומות"], cushion: ["Rounded corners", "פינות מעוגלות"],
  princess: ["Four sharp corners", "ארבע פינות חדות"], pear: ["One point", "חוד אחד"], marquise: ["Two points", "שני חודים"], asscher: ["Cut corners", "פינות קטומות"],
  heart: ["A point and a cleft", "חוד ושקע"], baguette: ["Four square corners", "ארבע פינות ישרות"], trillion: ["Three points", "שלושה חודים"]
};
const HIDE = { brilliant: ["Good", "טובה"], mixed: ["Very good", "טובה מאוד"], step: ["Low — clarity shows", "נמוכה — הניקיון נראה"] };
const LIGHT = { brilliant: ["Many small, lively flashes", "הרבה הבזקים קטנים ותוססים"], mixed: ["Intense, crushed-ice sparkle", "נצנוץ עז, \"קרח כתוש\""], step: ["Broad, calm flashes; ‘hall of mirrors’", "הבזקים רחבים ושקטים; \"היכל מראות\""] };

export function mount(root, ctx) {
  const he = ctx.lang === "he", K = [], I = he ? 1 : 0;
  const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); K.push(() => el.removeEventListener(ev, f, o)); };
  const box = root.querySelector("[data-compare]"), panes = box.querySelector(".dt-panes");
  const ct = box.querySelector("#cmp-ct"), rot = box.querySelector("#cmp-rot"), lt = box.querySelector("#cmp-lt");
  const nf = (n, d) => n.toLocaleString(he ? "he-IL" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
  const MM = he ? " מ\"מ" : " mm";
  const P = {};
  for (const id of ["a", "b"]) { const el = box.querySelector(`[data-pane="${id}"]`); P[id] = { el, cv: el.querySelector("canvas"), svg: el.querySelector("svg"), sel: el.querySelector("select"), v: null, gl: false }; }
  // the address may name a pair (?a=oval&b=round); the canonical stays /diamonds/compare/
  const sp = new URLSearchParams(location.search);
  for (const id of ["a", "b"]) { const s = sp.get(id); if (SHAPES.includes(s)) P[id].sel.value = s; }
  let yaw = 0, disposed = false;

  function scales() {
    const c = +ct.value, A = dims(P.a.sel.value, c), B = dims(P.b.sel.value, c), LA = Math.max(A.l, A.w), LB = Math.max(B.l, B.w), m = Math.max(LA, LB);
    return { A, B, sa: LA / m, sb: LB / m, m };
  }
  function draw2d(id, s) {
    const p = P[id], k = p.sel.value, d = DATA[k], r = d.l / d.w, wUnits = (r >= 1 ? 1 / r : 1) * 1.5 * s; // longest side = 1.5 units × relative scale
    const c = Math.cos(yaw), sx = Math.sign(c || 1) * Math.max(0.06, Math.abs(c)), az = (+lt.value) * Math.PI / 180;
    p.svg.innerHTML = `<g transform="scale(${sx.toFixed(3)} 1)">${stoneGroup(k, 0, 0, wUnits)}</g><circle class="glint" cx="${(Math.sin(az) * .45 * s).toFixed(3)}" cy="${(-Math.cos(az) * .45 * s).toFixed(3)}" r="${(.16 * s).toFixed(3)}"/>`;
    p.svg.setAttribute("aria-label", NAMES[k][I]);
  }
  function apply() {
    const { A, B, sa, sb } = scales(), c = +ct.value;
    draw2d("a", sa); draw2d("b", sb);
    if (P.a.v) P.a.v.setScale(sa); if (P.b.v) P.b.v.setScale(sb);
    box.querySelector("#cmp-ct-o").textContent = nf(c, 2) + (he ? " קראט" : " ct");
    for (const [id, d] of [["a", A], ["b", B]]) box.querySelector(`[data-dim="${id}"]`).textContent = `≈ ${nf(d.l, 1)} × ${nf(d.w, 1)}${MM} · ${nf(d.area, 0)} ${he ? "מ\"מ²" : "mm²"}`;
    facts(A, B, c);
  }
  function setYaw(y, fromSlider) {
    yaw = Math.atan2(Math.sin(y), Math.cos(y));
    if (!fromSlider) rot.value = Math.round(yaw * 180 / Math.PI);
    box.querySelector("#cmp-rot-o").textContent = Math.round(yaw * 180 / Math.PI) + "°";
    for (const id of ["a", "b"]) if (P[id].v) P[id].v.setRotation(yaw);
    const { sa, sb } = scales(); draw2d("a", sa); draw2d("b", sb);
  }
  function setLight() {
    const deg = +lt.value; box.querySelector("#cmp-lt-o").textContent = deg + "°";
    for (const id of ["a", "b"]) if (P[id].v) P[id].v.setLight(deg * Math.PI / 180, 0.95);
    const { sa, sb } = scales(); draw2d("a", sa); draw2d("b", sb);
  }
  function facts(A, B, c) {
    const ka = P.a.sel.value, kb = P.b.sel.value, da = DATA[ka], db = DATA[kb], ra = dims("round", c).area;
    box.querySelector('[data-h="a"]').textContent = NAMES[ka][I]; box.querySelector('[data-h="b"]').textContent = NAMES[kb][I];
    const row = (h, a, b) => `<tr><th scope="row">${h}</th><td>${a}</td><td>${b}</td></tr>`;
    const L = (en, h2) => (he ? h2 : en);
    box.querySelector("[data-facts]").innerHTML =
      row(L("Size at", "מידות ב-") + " " + nf(c, 2) + (he ? " קראט" : " ct"), `${nf(A.l, 1)} × ${nf(A.w, 1)}${MM}`, `${nf(B.l, 1)} × ${nf(B.w, 1)}${MM}`) +
      row(L("Face-up area", "שטח פנים"), `${nf(A.area, 0)} ${he ? "מ\"מ²" : "mm²"}`, `${nf(B.area, 0)} ${he ? "מ\"מ²" : "mm²"}`) +
      row(L("vs a round of the same weight", "ביחס לעגול באותו משקל"), nf(A.area / ra * 100, 0) + "%", nf(B.area / ra * 100, 0) + "%") +
      row(L("Length-to-width (typical)", "יחס אורך-רוחב (טיפוסי)"), nf(da.l / da.w, 2), nf(db.l / db.w, 2)) +
      row(L("Cutting style", "סגנון ליטוש"), STYLE[da.style][I], STYLE[db.style][I]) +
      row(L("Facets (typical)", "מספר פאות (טיפוסי)"), da.facets, db.facets) +
      row(L("Total depth (typical)", "עומק כולל (טיפוסי)"), da.dpt + "%", db.dpt + "%") +
      row(L("Light pattern", "דפוס האור"), LIGHT[da.style][I], LIGHT[db.style][I]) +
      row(L("Hides inclusions", "הסתרת פנימיות"), HIDE[da.style][I], HIDE[db.style][I]) +
      row(L("Points to protect", "חודים להגנה"), POINTS[ka][I], POINTS[kb][I]) +
      row(L("Shape page", "עמוד הצורה"), link(ka), link(kb));
  }
  const link = (k) => `<a href="${ctx.root}${he ? "he/" : ""}diamonds/${k === "emerald" ? "emerald-cut" : k}/">${NAMES[k][I]}</a>`;
  function choose(id) {
    const k = P[id].sel.value;
    if (P[id].v) P[id].v.setShape(k, { animate: true });
    const u = new URL(location.href); u.searchParams.set("a", P.a.sel.value); u.searchParams.set("b", P.b.sel.value);
    try { history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch (e) {}
    apply();
  }
  on(P.a.sel, "change", () => choose("a")); on(P.b.sel, "change", () => choose("b"));
  on(ct, "input", apply); on(rot, "input", () => setYaw(+rot.value * Math.PI / 180, true)); on(lt, "input", setLight);

  // dragging either stone turns both (horizontal only; vertical page scroll stays free: touch-action pan-y)
  let drag = null;
  on(panes, "pointerdown", (e) => { if (!e.target.closest(".dt-pane-stage")) return; drag = { x: e.clientX, y0: yaw, id: e.pointerId }; });
  on(panes, "pointermove", (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 3) { panes.classList.add("dragging"); setYaw(drag.y0 + dx * 0.0085 * (he ? -1 : 1)); } });
  const end = (e) => { if (drag && e.pointerId === drag.id) { drag = null; panes.classList.remove("dragging"); } };
  on(panes, "pointerup", end); on(panes, "pointercancel", end);

  apply(); setLight();
  // 3D, when the viewer module exists and WebGL works
  if (webglOK()) loadViewer().then((M) => {
    if (!M || disposed) return;
    for (const id of ["a", "b"]) {
      const p = P[id];
      try {
        p.v = M.createDiamondViewer(p.cv, { shape: p.sel.value, lang: ctx.lang, interactive: false, autoRotate: false, quality: "auto",
          onReady: (info) => { if (disposed) return; p.gl = !!(info && info.webgl); p.el.classList.toggle("gl", p.gl); } });
        p.el.classList.add("has3d");
      } catch (e) { console.error(e); p.v = null; }
    }
    const { sa, sb } = scales(); if (P.a.v) P.a.v.setScale(sa); if (P.b.v) P.b.v.setScale(sb);
    setYaw(yaw); setLight();
  });
  return () => { disposed = true; K.forEach((f) => f()); for (const id of ["a", "b"]) if (P[id].v) { try { P[id].v.dispose(); } catch (e) {} P[id].v = null; } };
}
