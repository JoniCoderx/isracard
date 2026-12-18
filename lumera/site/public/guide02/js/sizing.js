/* SILAVU Guide, Chapter 01 — The Size Studio. One module for the three sizing pages (data-sz="ring" | "bracelet" | "print").
   - screen calibration (a standard ID-1 card, 85.60 × 53.98 mm, or a ruler) → CSS px per mm, kept in localStorage
   - the ring instrument: a true-scale inner-diameter circle with a drag handle, a graduated fine-adjustment tape,
     ±0.1 mm buttons with press-and-hold repeat and keyboard control; or a finger circumference typed in
   - live sizes: ISO 8653 / EU (circumference in mm), Israel (EU − 40, as many Israeli jewellers quote it),
     US/Canada (d = 11.63 + 0.8128·s), UK/Australia (BS 6820: 1.25 mm per letter, C = 40 mm)
   - the bracelet instrument: wrist typed in or measured on a calibrated on-screen ruler (with folded strips), fit and piece
     → recommended length and the wrist size to choose in the bracelet builder
   - a downloadable PNG size card, a copyable summary, and the last reading remembered on this device.
   Touch: only the handles use touch-action:none; tapes and the ruler use pan-y, so vertical page scroll always works. */

const PI = Math.PI;
const CARD_W = 85.6, CARD_H = 53.98, CARD_R = 3.18;
const KEY_CAL = "silavu.guide.cal", KEY_RING = "silavu.guide.ring", KEY_WRIST = "silavu.guide.wrist";
/* one supported range for every way in: circumference 38–80 mm (diameter 12.1–25.5 mm, US ~0.5 to ~16.5) */
const C_MIN = 38, C_MAX = 80, D_MIN = C_MIN / Math.PI, D_MAX = C_MAX / Math.PI;

/* ---------- maths ---------- */
export const sizes = (d) => {
  const c = PI * d, eu = Math.round(c), usRaw = (d - 11.63) / 0.8128, us = Math.round(usRaw * 4) / 4;
  const ukI = Math.round(((c - 37.5) / 1.25) * 2) / 2;
  return { d, c, eu, il: eu - 40, usRaw, us, uk: ukName(ukI) };
};
const ukName = (i) => { if (i < 0) return "–"; const w = Math.floor(i), h = i - w ? "½" : ""; return w <= 25 ? String.fromCharCode(65 + w) + h : "Z+" + (w - 25) + h; };
const frac = (s) => { if (s < 0) return "–"; const w = Math.floor(s), r = s - w; return (w || (r ? "" : "0")) + (r === 0.25 ? "¼" : r === 0.5 ? "½" : r === 0.75 ? "¾" : ""); };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const q = (v, s) => Math.round(v / s) * s;
const f1 = (n) => (Math.round(n * 10) / 10).toFixed(1);
const f2 = (n) => n.toFixed(2);
const rg = (a, b) => `\u2066${a}–${b}\u2069`; // isolate numeric ranges (RTL-safe)
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- words ---------- */
const S = {
  en: {
    calOk: (m, v) => `Calibrated with a ${m === "ruler" ? "ruler" : "card"} · ${v.toFixed(2)} px/mm`,
    calEst: "Not calibrated yet: the circle is only an estimate",
    calStale: "Your screen or zoom has changed since calibration: please recalibrate",
    recal: "Recalibrate", cal: "Calibrate", skip: "Skip for now",
    stEst: "Estimate only. Calibrate the screen for a true-scale circle.",
    stOk: "True scale on this screen.",
    live: (s) => `Inner diameter ${f1(s.d)} millimetres, circumference ${f1(s.c)}. Israel ${s.il}, Europe ${s.eu}, US ${frac(s.us)}, UK ${s.uk}.`,
    adv: [
      () => "A slim band sits as measured: your reading is your size.",
      (a, b) => `A medium band can feel a touch snugger. If you are near the top of a size, consider up to a quarter size more: EU ${a.eu}–${b.eu} · US ${frac(a.us)}–${frac(b.us)}.`,
      (a, b) => `Wide bands sit tighter. The usual advice is a quarter to a half size up: EU ${a.eu}–${b.eu} · US ${frac(a.us)}–${frac(b.us)} · UK ${a.uk}–${b.uk} · Israel ${a.il}–${b.il}.`,
    ],
    knuckle: " With a larger knuckle, choose a size between knuckle and base, or ask a jeweller about a comfort-fit band or sizing beads.",
    circBad: "Please enter a circumference between 38 and 80 mm, to one decimal place (e.g. 54.3).",
    circOk: "Between 38 and 80 mm, to 0.1.",
    card: { kind: "Ring size", dia: "Inner diameter", circ: "Circumference", il: "Israel", eu: "Europe ISO", us: "US", uk: "UK",
      foot: (cal) => (cal ? "Measured on a calibrated screen." : "Measured on an uncalibrated screen: an estimate.") + " General guidance; confirm with a jeweller." },
    copyRing: (s, cal) => `SILAVU · Ring size\nInner diameter: ${f1(s.d)} mm\nInner circumference: ${f1(s.c)} mm\nIsrael: ${s.il} · Europe (ISO 8653): ${s.eu} · US: ${frac(s.us)} · UK: ${s.uk}\n${cal ? "Screen calibrated." : "Screen not calibrated: estimate."} Conversion tables differ slightly between makers. Confirm with a jeweller.`,
    copied: "Copied to the clipboard.", copyFail: "Copying was blocked; the summary is selected below.", saved: "Size card saved.",
    fit: { snug: "snug", comfort: "comfortable", loose: "loose" },
    lensub: (len, lo, hi) => `≈ ${f1(len / 2.54)} in · a good range is ${f1(lo)}–${f1(hi)} cm`,
    bangle: "Rigid bangles are sized by the hand, not the wrist: fold your thumb towards your little finger and measure around the widest part. The bangle’s inside circumference must be at least that.",
    tennis: "Tennis bracelets are usually worn close, so the stones stay on top of the wrist: we use slightly smaller allowances.",
    chain: "Chain and link bracelets: allowances from common industry guidance.",
    build: (w) => `The bracelet builder asks for your wrist, not the length: choose ${w} cm.`,
    buildOut: (w) => `Your wrist (${f1(w)} cm) is outside the builder’s 15–20 cm range. A jewellery specialist can advise on a made-to-measure length.`,
    rread: (m, f, w) => `${f1(m)} mm${f > 1 ? ` × ${f}` : ""} = ${f1(w)} cm`,
    rNeedCal: "Calibrate the screen first: the ruler is only true to scale once calibrated.",
    liveW: (w, len, fit) => `Wrist ${f1(w)} centimetres. Recommended ${fit} bracelet length ${f1(len)} centimetres.`,
    wBad: "Please enter a wrist size between 12 and 24 cm, to one decimal place (e.g. 16.5).", wOk: "Between 12 and 24 cm. Measure without pulling tight.",
    cardW: { kind: "Bracelet size", wrist: "Wrist", fit: "Fit", len: "Bracelet length", build: "Builder wrist size",
      foot: "General guidance from common industry size guides. Confirm with a jeweller." },
    copyW: (w, fit, len, bw) => `SILAVU · Bracelet size\nWrist: ${f1(w)} cm\nFit: ${fit}\nRecommended bracelet length: ${f1(len)} cm (${f1(len / 2.54)} in)\nBracelet builder: choose wrist ${bw}\nGeneral guidance; confirm with a jeweller.`,
    pieces: { chain: "chain", tennis: "tennis", bangle: "bangle" },
    mm: "mm", cm: "cm",
  },
  he: {
    calOk: (m, v) => `מכויל עם ${m === "ruler" ? "סרגל" : "כרטיס"} · ${v.toFixed(2)} px/mm`,
    calEst: "המסך עדיין לא מכויל: העיגול הוא הערכה בלבד",
    calStale: "המסך או הזום השתנו מאז הכיול: כדאי לכייל מחדש",
    recal: "כיול מחדש", cal: "כיול", skip: "דילוג בינתיים",
    stEst: "הערכה בלבד. כיילו את המסך לעיגול בקנה מידה אמיתי.",
    stOk: "קנה מידה אמיתי במסך הזה.",
    live: (s) => `קוטר פנימי ${f1(s.d)} מילימטר, היקף ${f1(s.c)}. ישראל ${s.il}, אירופה ${s.eu}, ארה״ב ${frac(s.us)}, בריטניה ${s.uk}.`,
    adv: [
      () => "פס דק יושב כפי שנמדד: הקריאה היא המידה שלכם.",
      (a, b) => `פס בינוני עשוי להרגיש מעט צמוד יותר. אם אתם בקצה העליון של מידה, שקלו עד רבע מידה יותר: אירופה ${rg(a.eu, b.eu)} · ‏US ${rg(frac(a.us), frac(b.us))}.`,
      (a, b) => `פס רחב יושב צמוד יותר. ההמלצה המקובלת היא לעלות ברבע עד חצי מידה: ישראל ${rg(a.il, b.il)} · אירופה ${rg(a.eu, b.eu)} · ‏US ${rg(frac(a.us), frac(b.us))} · ‏UK ${rg(a.uk, b.uk)}.`,
    ],
    knuckle: " כשהמפרק רחב, בחרו מידה שבין המפרק לבסיס האצבע, או שאלו צורף על פס בפרופיל מעוגל או על חרוזי התאמה.",
    circBad: "הזינו היקף בין 38 ל־80 מ״מ, עם ספרה אחת אחרי הנקודה לכל היותר (למשל 54.3).",
    circOk: "בין 38 ל־80 מ״מ, בדיוק של 0.1.",
    card: { kind: "מידת טבעת", dia: "קוטר פנימי", circ: "היקף", il: "ישראל", eu: "אירופה ISO", us: "US", uk: "UK",
      foot: (cal) => (cal ? "נמדד על מסך מכויל." : "נמדד על מסך לא מכויל: הערכה.") + " הנחיה כללית; מומלץ לאשר אצל צורף." },
    copyRing: (s, cal) => `SILAVU · מידת טבעת\nקוטר פנימי: ${f1(s.d)} מ״מ\nהיקף פנימי: ${f1(s.c)} מ״מ\nישראל: ${s.il} · אירופה (ISO 8653): ${s.eu} · US: ${frac(s.us)} · UK: ${s.uk}\n${cal ? "המסך מכויל." : "המסך לא מכויל: הערכה."} טבלאות המרה נבדלות מעט בין יצרנים. מומלץ לאשר אצל צורף.`,
    copied: "הסיכום הועתק.", copyFail: "ההעתקה נחסמה; הסיכום מסומן למטה.", saved: "כרטיס המידה נשמר.",
    fit: { snug: "צמוד", comfort: "נוח", loose: "רפוי" },
    lensub: (len, lo, hi) => `≈ ${f1(len / 2.54)} אינץ׳ · טווח מתאים ${rg(f1(lo), f1(hi))} ס״מ`,
    bangle: "צמיד קשיח נמדד לפי כף היד ולא לפי פרק היד: קפלו את האגודל אל האצבע הקטנה ומדדו סביב החלק הרחב ביותר. ההיקף הפנימי של הצמיד צריך להיות לפחות כזה.",
    tennis: "צמיד טניס נענד בדרך כלל קרוב לפרק היד, כדי שהאבנים יישארו למעלה: לכן המרווחים מעט קטנים יותר.",
    chain: "צמידי שרשרת וחוליות: מרווחים לפי הנחיות מקובלות בענף.",
    build: (w) => `בונה הצמידים מבקש את היקף פרק היד ולא את האורך: בחרו ${w} ס״מ.`,
    buildOut: (w) => `פרק היד שלכם (${f1(w)} ס״מ) מחוץ לטווח ${rg(15, 20)} ס״מ של הבונה. מומחה תכשיטים יוכל לייעץ על אורך בהתאמה אישית.`,
    rread: (m, f, w) => `${f1(m)} מ״מ${f > 1 ? ` × ${f}` : ""} = ${f1(w)} ס״מ`,
    rNeedCal: "כיילו קודם את המסך: הסרגל מדויק רק אחרי כיול.",
    liveW: (w, len, fit) => `פרק יד ${f1(w)} סנטימטר. אורך צמיד ${fit} מומלץ ${f1(len)} סנטימטר.`,
    wBad: "הזינו מידת פרק יד בין 12 ל־24 ס״מ, עם ספרה אחת אחרי הנקודה לכל היותר (למשל 16.5).", wOk: "בין 12 ל־24 ס״מ. מדדו בלי להדק.",
    cardW: { kind: "מידת צמיד", wrist: "פרק היד", fit: "התאמה", len: "אורך הצמיד", build: "מידה בבונה",
      foot: "הנחיה כללית לפי מדריכי מידות מקובלים בענף. מומלץ לאשר אצל צורף." },
    copyW: (w, fit, len, bw) => `SILAVU · מידת צמיד\nפרק היד: ${f1(w)} ס״מ\nהתאמה: ${fit}\nאורך צמיד מומלץ: ${f1(len)} ס״מ (${f1(len / 2.54)} אינץ׳)\nבבונה הצמידים: פרק יד ${bw}\nהנחיה כללית; מומלץ לאשר אצל צורף.`,
    pieces: { chain: "שרשרת", tennis: "טניס", bangle: "קשיח" },
    mm: "מ״מ", cm: "ס״מ",
  },
};

/* ---------- small kit: listeners and timers that cleanup removes ---------- */
function kit() {
  const offs = [], timers = new Set();
  return {
    on(el, ev, fn, opt) { if (!el) return; el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); },
    later(fn, ms) { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; },
    clear(t) { clearTimeout(t); timers.delete(t); },
    add(fn) { offs.push(fn); },
    done() { offs.splice(0).forEach((f) => { try { f(); } catch (e) {} }); timers.forEach(clearTimeout); timers.clear(); },
  };
}

/* press-and-hold repeat on a button; keyboard activation (click with detail 0) steps once */
function hold(K, btn, fn) {
  let t = 0, delay = 0, pressed = false;
  const stop = () => { pressed = false; K.clear(t); };
  const rep = () => { if (!pressed) return; fn(); delay = Math.max(28, delay * 0.86); t = K.later(rep, delay); };
  K.on(btn, "pointerdown", (e) => { if (e.button) return; pressed = true; fn(); delay = 110; K.clear(t); t = K.later(rep, 420); try { btn.setPointerCapture(e.pointerId); } catch (_) {} });
  ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach((ev) => K.on(btn, ev, stop));
  K.on(btn, "click", (e) => { if (e.detail === 0) fn(); });
  K.on(btn, "contextmenu", (e) => e.preventDefault());
}

/* a graduated tape (camera-zoom style): drag sideways to scrub, the page still scrolls vertically */
function tape(K, el, o) {
  const cv = el.querySelector("canvas"), g = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, raf = 0;
  const size = () => { const r = el.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 3); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); draw(); };
  function draw() {
    if (!W) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const v = o.get(), cx = W / 2, n = Math.ceil(cx / o.px) + 2, k0 = Math.round(v / o.step);
    g.textAlign = "center"; g.font = "300 11px Jost, system-ui, sans-serif"; g.textBaseline = "alphabetic";
    for (let k = k0 - n; k <= k0 + n; k++) {
      const val = k * o.step; if (val < o.min - 1e-9 || val > o.max + 1e-9) continue;
      const x = Math.round(cx + ((val - v) / o.step) * o.px) + 0.5, dist = Math.abs(x - cx) / cx, a = Math.max(0, 1 - dist * dist);
      const major = k % o.major === 0, mid = o.mid && k % o.mid === 0;
      const h = major ? 18 : mid ? 12 : 7;
      g.strokeStyle = `rgba(243,237,226,${(major ? 0.75 : 0.38) * a})`; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, H - 8); g.lineTo(x, H - 8 - h); g.stroke();
      if (major) { g.fillStyle = `rgba(243,237,226,${0.7 * a})`; g.fillText(o.fmt(val), x, H - 32); }
    }
    g.strokeStyle = "rgba(222,200,156,.22)"; g.beginPath(); g.moveTo(0, H - 7.5); g.lineTo(W, H - 7.5); g.stroke();
  }
  let x0 = 0, v0 = 0, id = null, last = [], moved = false;
  K.on(el, "pointerdown", (e) => {
    if (e.button) return; cancelAnimationFrame(raf); id = e.pointerId; x0 = e.clientX; v0 = o.get(); moved = false; last = [[e.clientX, performance.now()]];
    if (e.pointerType === "mouse") { try { el.setPointerCapture(id); } catch (_) {} }
  });
  K.on(el, "pointermove", (e) => {
    if (e.pointerId !== id) return; const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) < 4) return; moved = true;
    o.set(v0 - (dx / o.px) * o.step, true);
    last.push([e.clientX, performance.now()]); if (last.length > 5) last.shift();
  });
  const end = (e) => {
    if (e.pointerId !== id) return; id = null; if (!moved || e.type === "pointercancel" || reduced()) { o.end && o.end(); return; }
    const [a, b] = [last[0], last[last.length - 1]], dt = b[1] - a[1]; let vel = dt > 0 ? (b[0] - a[0]) / dt : 0; // px per ms
    if (Math.abs(vel) < 0.25 || performance.now() - b[1] > 80) { o.end && o.end(); return; }
    let t = performance.now();
    const step = (now) => { const dtt = now - t; t = now; vel *= Math.pow(0.992, dtt); o.set(o.get() - ((vel * dtt) / o.px) * o.step, true); if (Math.abs(vel) > 0.02) raf = requestAnimationFrame(step); else o.end && o.end(); };
    raf = requestAnimationFrame(step);
  };
  K.on(el, "pointerup", end); K.on(el, "pointercancel", end);
  K.on(el, "keydown", (e) => {
    const m = e.shiftKey ? 10 : 1, k = e.key; let d = 0;
    if (k === "ArrowRight" || k === "ArrowUp") d = o.step * m; else if (k === "ArrowLeft" || k === "ArrowDown") d = -o.step * m;
    else if (k === "PageUp") d = o.step * 5; else if (k === "PageDown") d = -o.step * 5;
    else if (k === "Home") { o.set(o.min); o.end && o.end(); e.preventDefault(); return; } else if (k === "End") { o.set(o.max); o.end && o.end(); e.preventDefault(); return; }
    if (d) { e.preventDefault(); o.set(o.get() + d); o.end && o.end(); }
  });
  K.on(el, "wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); o.set(o.get() + (e.deltaX / o.px) * o.step * 0.6, true); } }, { passive: false });
  const ro = new ResizeObserver(size); ro.observe(el); K.add(() => { ro.disconnect(); cancelAnimationFrame(raf); });
  size();
  return { draw };
}

/* ---------- calibration ---------- */
function screenSig() { return { dpr: Math.round((devicePixelRatio || 1) * 100) / 100, sw: screen.width, sh: screen.height }; }
function loadCal() {
  const s = store.get(KEY_CAL), sig = screenSig();
  if (s && s.v > 1 && s.v < 20) {
    const same = s.dpr === sig.dpr && ((s.sw === sig.sw && s.sh === sig.sh) || (s.sw === sig.sh && s.sh === sig.sw));
    return { v: s.v, m: s.m, state: same ? "ok" : "stale" };
  }
  const coarse = matchMedia("(pointer: coarse)").matches, small = Math.min(screen.width, screen.height) < 600;
  return { v: coarse && small ? 6.1 : coarse ? 5.2 : 3.78, m: null, state: "est" };
}

function calibration(K, root, T, onChange, opts = {}) {
  const panel = root.querySelector("[data-calib]"), bar = root.querySelector("[data-calbar]"), msg = bar.querySelector("[data-calmsg]"), openB = bar.querySelector("[data-calopen]");
  const stage = panel.querySelector("[data-calstage]"), svg = stage.querySelector("svg"), grip = panel.querySelector("[data-calgrip]");
  const cancelB = panel.querySelector("[data-calcancel]"), cancelTxt = cancelB.textContent;
  const cal = loadCal();
  let tmp = cal.v, mode = "card", portrait = false, open = false;
  const api = { get v() { return cal.v; }, get state() { return cal.state; }, get m() { return cal.m; }, open: () => show(true) };

  function paintBar() {
    msg.textContent = cal.state === "ok" ? T.calOk(cal.m, cal.v) : cal.state === "stale" ? T.calStale : T.calEst;
    bar.dataset.state = cal.state; openB.textContent = cal.state === "ok" ? T.recal : T.cal; openB.hidden = open;
    cancelB.textContent = cal.state === "ok" ? cancelTxt : T.skip;
  }
  const PAD = 18;
  function geom() { const W = stage.clientWidth; portrait = mode === "card" && W < CARD_W * tmp + PAD * 2; return W; }
  function drawCal() {
    if (!open) return;
    const W = geom();
    let h, s = "", gx, gy;
    if (mode === "card") {
      const cw = (portrait ? CARD_H : CARD_W) * tmp, ch = (portrait ? CARD_W : CARD_H) * tmp, r = CARD_R * tmp;
      h = ch + PAD * 2 + 26; gx = PAD + cw; gy = PAD + ch;
      s += `<rect x="${PAD + 0.5}" y="${PAD + 0.5}" width="${cw}" height="${ch}" rx="${r}" fill="none" stroke="rgba(243,237,226,.78)" stroke-width="1"/>`;
      s += `<path d="M${PAD - 10} ${PAD + 26}V${PAD - 10}H${PAD + 26}" fill="none" stroke="#d9bd8f" stroke-width="1.5"/>`;
      s += `<line x1="${PAD}" y1="${PAD + ch / 2}" x2="${PAD + cw}" y2="${PAD + ch / 2}" stroke="rgba(243,237,226,.12)"/><line x1="${PAD + cw / 2}" y1="${PAD}" x2="${PAD + cw / 2}" y2="${PAD + ch}" stroke="rgba(243,237,226,.12)"/>`;
      s += `<text x="${PAD + cw / 2}" y="${PAD + ch / 2 - 10}" text-anchor="middle" class="t">ID-1 · ${portrait ? "53.98 × 85.60" : "85.60 × 53.98"} mm</text>`;
      s += `<text x="${PAD}" y="${PAD + ch + 22}" class="t">${tmp.toFixed(2)} px/mm</text>`;
    } else {
      const len = Math.max(20, Math.min(100, Math.floor((W - PAD * 2 - 10) / tmp))); h = 128; const y = 70;
      s += `<line x1="${PAD}" y1="${y}" x2="${PAD + len * tmp}" y2="${y}" stroke="rgba(243,237,226,.5)"/>`;
      for (let i = 0; i <= len; i++) {
        const x = PAD + i * tmp + 0.5, hh = i % 10 === 0 ? 22 : i % 5 === 0 ? 14 : 8, gold = i === 0 || i === 50;
        s += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - (gold ? 40 : hh)}" stroke="${gold ? "#d9bd8f" : "rgba(243,237,226,.6)"}" stroke-width="${gold ? 1.5 : 1}"/>`;
        if (i % 10 === 0) s += `<text x="${x}" y="${y + 18}" text-anchor="middle" class="t${gold ? " g" : ""}">${i}</text>`;
      }
      s += `<text x="${PAD}" y="${y + 40}" class="t">mm · ${tmp.toFixed(2)} px/mm</text>`;
      gx = PAD + Math.min(50, len) * tmp; gy = y - 40;
    }
    stage.style.height = h + "px"; svg.setAttribute("viewBox", `0 0 ${W} ${h}`); svg.setAttribute("width", W); svg.setAttribute("height", h); svg.innerHTML = s;
    grip.style.transform = `translate(${gx - 22}px, ${gy - 22}px)`;
    calTape && calTape.draw();
  }
  const setTmp = (v) => { tmp = clamp(q(v, 0.01), 2.5, 14); drawCal(); };
  // grip drag: card corner or the 50 mm mark
  let dragging = false;
  K.on(grip, "pointerdown", (e) => { dragging = true; try { grip.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
  K.on(grip, "pointermove", (e) => {
    if (!dragging) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (mode === "card") { const wmm = portrait ? CARD_H : CARD_W, hmm = portrait ? CARD_W : CARD_H; setTmp(Math.max((x - PAD) / wmm, (y - PAD) / hmm)); }
    else setTmp((x - PAD) / 50);
  });
  ["pointerup", "pointercancel"].forEach((ev) => K.on(grip, ev, () => { dragging = false; }));
  K.on(grip, "keydown", (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); setTmp(tmp + d * 0.01 * (e.shiftKey ? 10 : 1)); } });
  const calTape = tape(K, panel.querySelector('[data-tape="cal"]'), { get: () => tmp, set: (v) => setTmp(v), step: 0.01, px: 9, major: 50, mid: 10, min: 2.5, max: 14, fmt: (v) => v.toFixed(1) });
  panel.querySelectorAll('[data-for="cal"]').forEach((b) => hold(K, b, () => setTmp(tmp + +b.dataset.step * 0.01)));
  panel.querySelectorAll("[data-calm]").forEach((b) => K.on(b, "click", () => {
    mode = b.dataset.calm; panel.querySelectorAll("[data-calm]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    panel.querySelectorAll("[data-calhow]").forEach((p) => (p.hidden = p.dataset.calhow !== mode)); drawCal();
  }));
  function show(v) {
    open = v; panel.hidden = !v; root.classList.toggle("sz-calopen", v); paintBar();
    if (v) { tmp = cal.v; drawCal(); if (opts.scroll !== false) panel.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); }
  }
  K.on(openB, "click", () => show(true));
  K.on(panel.querySelector("[data-calcancel]"), "click", () => { show(false); openB.focus(); });
  K.on(panel.querySelector("[data-calsave]"), "click", () => {
    cal.v = tmp; cal.m = mode; cal.state = "ok"; store.set(KEY_CAL, { v: tmp, m: mode, t: Date.now(), ...screenSig() });
    show(false); onChange(); openB.focus({ preventScroll: true });
    const bench = root.querySelector(".sz-bench"); if (bench && opts.scrollAfter) bench.scrollIntoView({ block: "start", behavior: reduced() ? "auto" : "smooth" });
  });
  const ro = new ResizeObserver(() => drawCal()); ro.observe(stage); K.add(() => ro.disconnect());
  if (cal.state !== "ok" && opts.autoOpen) { open = true; panel.hidden = false; root.classList.add("sz-calopen"); tmp = cal.v; requestAnimationFrame(drawCal); }
  paintBar();
  return api;
}

/* ---------- shared outputs ---------- */
async function fonts(lang) { try { await Promise.all([document.fonts.load('300 40px "Jost"'), document.fonts.load('400 40px "Jost"'), lang === "he" ? document.fonts.load('300 40px "Heebo"') : null]); } catch (e) {} }
function download(canvas, name, done) {
  canvas.toBlob((b) => { if (!b) return; const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); done && done(); }, "image/png");
}
async function copy(text, msgEl, T) {
  try { await navigator.clipboard.writeText(text); msgEl.textContent = T.copied; }
  catch (e) {
    const ta = document.createElement("textarea"); ta.value = text; ta.className = "sz-copyta"; ta.setAttribute("readonly", ""); msgEl.after(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
    msgEl.textContent = ok ? T.copied : T.copyFail; if (ok) ta.remove();
  }
}
/* the card frame shared by both size cards (1080 × 1350) */
function cardBase(lang, kind) {
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const g = c.getContext("2d"), he = lang === "he";
  const F = (w, s) => `${w} ${s}px ${he ? '"Heebo", "Jost"' : '"Jost"'}, system-ui, sans-serif`;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1350);
  g.strokeStyle = "rgba(222,200,156,.35)"; g.lineWidth = 1.5; g.strokeRect(54.5, 54.5, 971, 1241);
  g.fillStyle = "#f3ede2"; g.font = '400 30px "Jost", sans-serif'; g.textBaseline = "alphabetic";
  g.direction = "ltr"; g.textAlign = "left"; if ("letterSpacing" in g) g.letterSpacing = "12px"; g.fillText("SILAVU", 110, 150); if ("letterSpacing" in g) g.letterSpacing = "0px";
  g.fillStyle = "rgba(243,237,226,.5)"; g.font = '300 24px "Jost", sans-serif'; g.textAlign = "right";
  g.fillText(new Date().toISOString().slice(0, 10), 970, 150);
  g.direction = he ? "rtl" : "ltr"; g.textAlign = he ? "right" : "left";
  g.fillStyle = "#d9bd8f"; g.font = F(400, 26); if (!he && "letterSpacing" in g) g.letterSpacing = "6px";
  g.fillText(he ? kind : kind.toUpperCase(), he ? 970 : 110, 222); if ("letterSpacing" in g) g.letterSpacing = "0px";
  return { c, g, F, he };
}
function cardFoot(k, text) {
  const { g, F, he } = k; g.fillStyle = "rgba(243,237,226,.5)"; g.font = F(300, 24); g.direction = he ? "rtl" : "ltr"; g.textAlign = he ? "right" : "left";
  // wrap to the card's width
  const words = text.split(" "), lines = []; let line = "";
  for (const w of words) { const t = line ? line + " " + w : w; if (g.measureText(t).width > 860 && line) { lines.push(line); line = w; } else line = t; }
  lines.push(line); lines.forEach((l, i) => g.fillText(l, he ? 970 : 110, 1190 + i * 36));
}
function cardCells(k, cells, y) {
  const { g, F, he } = k, n = cells.length, w = 860 / n;
  cells.forEach(([lab, val], i) => {
    const x = he ? 970 - i * w : 110 + i * w;
    g.direction = he ? "rtl" : "ltr"; g.textAlign = he ? "right" : "left";
    g.fillStyle = "rgba(243,237,226,.5)"; g.font = F(300, 24); g.fillText(lab, x, y);
    g.fillStyle = "#f3ede2"; g.font = '300 64px "Jost", sans-serif'; g.direction = "ltr"; g.textAlign = he ? "right" : "left"; g.fillText(val, x, y + 78);
    if (i) { g.strokeStyle = "rgba(222,200,156,.25)"; g.lineWidth = 1; g.beginPath(); const lx = he ? x + 24 : x - 24; g.moveTo(lx + 0.5, y - 30); g.lineTo(lx + 0.5, y + 96); g.stroke(); }
  });
}

/* ---------- RING ---------- */
function ringPage(K, root, lang, ctx) {
  const T = S[lang], he = lang === "he";
  const stage = root.querySelector("[data-stage]"), svg = stage.querySelector("[data-svg]"), grip = stage.querySelector("[data-grip]"), hint = stage.querySelector("[data-hint]");
  const out = (k) => root.querySelector(`[data-o="${k}"]`);
  const O = { d: out("d"), c: out("c"), il: out("il"), eu: out("eu"), us: out("us"), uk: out("uk") };
  const live = root.querySelector("[data-live]"), calstate = root.querySelector("[data-calstate]"), advice = root.querySelector("[data-advice]");
  const circIn = root.querySelector("[data-circ]"), circMsg = root.querySelector("[data-circmsg]"), saveMsg = root.querySelector("[data-savemsg]");
  const rows = [...root.querySelectorAll("[data-ringtable] tbody tr")];
  const saved = store.get(KEY_RING);
  let d = saved && saved.d >= D_MIN && saved.d <= D_MAX ? saved.d : 17.3, mode = "ring", band = 0, knuckle = false;
  let W = 0, H = 0, cx = 0, cy = 0;
  const OFF = 42;

  const cal = calibration(K, root, T, () => { build(); update(); }, { autoOpen: true, scroll: false, scrollAfter: true });

  function build() {
    const r = stage.getBoundingClientRect(); W = r.width; H = r.height; cx = W / 2; cy = H / 2;
    const p = cal.v, R = Math.min(W, H) / 2 - 36;
    let s = `<g class="st">`;
    s += `<line x1="0" y1="${cy}" x2="${W}" y2="${cy}" class="hair"/><line x1="${cx}" y1="0" x2="${cx}" y2="${H}" class="hair"/>`;
    // true-scale millimetre graduations along both axes, outwards from the centre
    const maxMM = Math.floor(Math.max(W, H) / 2 / p);
    for (let i = 1; i <= maxMM; i++) {
      const L = i % 10 === 0 ? 10 : i % 5 === 0 ? 6 : 3, o = i * p, cls = i % 10 === 0 ? "tk2" : "tk";
      for (const sgn of [1, -1]) {
        const x = cx + sgn * o, y = cy + sgn * o;
        if (x > 0 && x < W) s += `<line x1="${x}" y1="${cy - L}" x2="${x}" y2="${cy + L}" class="${cls}"/>`;
        if (y > 0 && y < H) s += `<line x1="${cx - L}" y1="${y}" x2="${cx + L}" y2="${y}" class="${cls}"/>`;
      }
      if (i % 10 === 0 && cx + o < W - 12) s += `<text x="${cx + o}" y="${cy + 24}" text-anchor="middle" class="lb">${i}</text>`;
    }
    // the bezel: a fine degree scale
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" class="bz"/>`;
    for (let a = 0; a < 360; a += 2) {
      const t = (a * PI) / 180, L = a % 30 === 0 ? 12 : a % 10 === 0 ? 7 : 3.5, c = Math.cos(t), sn = Math.sin(t);
      s += `<line x1="${cx + c * R}" y1="${cy + sn * R}" x2="${cx + c * (R - L)}" y2="${cy + sn * (R - L)}" class="${a % 30 === 0 ? "tk2" : "tk"}"/>`;
    }
    s += `<text x="14" y="22" class="lb up">INNER Ø · MM</text><text x="${W - 14}" y="22" text-anchor="end" class="lb up">1 : 1</text>`;
    s += `<text x="14" y="40" class="lb up">${cal.state === "ok" ? "CAL " + (cal.m || "").toUpperCase() + " · " + cal.v.toFixed(2) + " PX/MM" : "EST · " + cal.v.toFixed(2) + " PX/MM"}</text>`;
    s += `</g><g class="dy"><circle data-k="ring" cx="${cx}" cy="${cy}" r="10" class="ring"/><path data-k="sight" class="sight"/><line data-k="lead" class="lead"/><text data-k="val" class="val" text-anchor="middle"></text></g>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = s;
    draw();
  }
  function draw() {
    const p = cal.v, r = (d / 2) * p, ring = svg.querySelector('[data-k="ring"]'); if (!ring) return;
    ring.setAttribute("r", r);
    const t = 7; svg.querySelector('[data-k="sight"]').setAttribute("d", `M${cx - r - t} ${cy}h${2 * t}M${cx + r - t} ${cy}h${2 * t}M${cx} ${cy - r - t}v${2 * t}M${cx} ${cy + r - t}v${2 * t}`);
    let gx = Math.min(cx + r + OFF, W - 26), gy = cy; if (gx - cx < r + 20) { gx = cx + (r + OFF) * Math.SQRT1_2; gy = cy - (r + OFF) * Math.SQRT1_2; }
    const lead = svg.querySelector('[data-k="lead"]'), ang = Math.atan2(gy - cy, gx - cx);
    lead.setAttribute("x1", cx + Math.cos(ang) * (r + 3)); lead.setAttribute("y1", cy + Math.sin(ang) * (r + 3)); lead.setAttribute("x2", gx - Math.cos(ang) * 12); lead.setAttribute("y2", gy - Math.sin(ang) * 12);
    const val = svg.querySelector('[data-k="val"]'); val.setAttribute("x", gx); val.setAttribute("y", gy - 22); val.textContent = f1(d);
    grip.style.transform = `translate(${gx - 22}px, ${gy - 22}px)`;
    grip.dataset.ang = ang;
  }
  let liveT = 0, saveT = 0;
  function update(fromInput) {
    const s = sizes(d);
    O.d.textContent = f1(d); O.c.textContent = f1(s.c); O.il.textContent = s.il >= 1 ? s.il : "–"; O.eu.textContent = s.eu; O.us.textContent = frac(s.us); O.uk.textContent = s.uk;
    grip.setAttribute("aria-valuenow", f1(d)); grip.setAttribute("aria-valuetext", `${f1(d)} mm`);
    const tp = root.querySelector('[data-tape="d"]'); tp.setAttribute("aria-valuenow", f1(d)); tp.setAttribute("aria-valuemin", f1(D_MIN)); tp.setAttribute("aria-valuemax", f1(D_MAX));
    const tc = root.querySelector('[data-tape="c"]'); tc.setAttribute("aria-valuenow", f1(s.c));
    if (!fromInput && document.activeElement !== circIn) circIn.value = f1(s.c);
    calstate.textContent = cal.state === "ok" ? T.stOk : T.stEst; calstate.dataset.state = cal.state;
    const on = clamp(Math.round(s.usRaw * 2) / 2, 3, 13), inRange = s.usRaw > 2.75 && s.usRaw < 13.25;
    rows.forEach((tr) => tr.classList.toggle("on", inRange && +tr.dataset.us === on));
    // fit advice
    const a = sizes((s.c + (band === 2 ? 0.64 : 0)) / PI), b = sizes((s.c + (band === 2 ? 1.28 : band === 1 ? 0.64 : 0)) / PI);
    advice.textContent = T.adv[band](band === 1 ? s : a, b) + (knuckle ? T.knuckle : "");
    draw(); tapeD.draw(); tapeC.draw();
    K.clear(liveT); liveT = K.later(() => { live.textContent = T.live(s); }, 700);
    K.clear(saveT); saveT = K.later(() => store.set(KEY_RING, { d, t: Date.now() }), 400);
  }
  const setD = (v, cont) => { const nv = clamp(cont === "c" ? v : q(v, 0.1), D_MIN, D_MAX); if (nv === d) return; d = nv; update(); hint.classList.add("off"); };
  const setC = (c, fromInput) => { d = clamp(c / PI, D_MIN, D_MAX); update(fromInput); };

  // the handle on the stage: radial drag
  let drag = false;
  K.on(grip, "pointerdown", (e) => { if (e.button) return; drag = true; grip.classList.add("on"); try { grip.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
  K.on(grip, "pointermove", (e) => {
    if (!drag) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left - cx, y = e.clientY - r.top - cy;
    const ang = +grip.dataset.ang || 0, along = x * Math.cos(ang) + y * Math.sin(ang); // project onto the handle's direction
    setD((2 * (along - OFF)) / cal.v);
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ev) => K.on(grip, ev, () => { drag = false; grip.classList.remove("on"); }));
  K.on(grip, "keydown", (e) => {
    const m = e.shiftKey ? 10 : 1; let v = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") v = d + 0.1 * m; else if (e.key === "ArrowLeft" || e.key === "ArrowDown") v = d - 0.1 * m;
    else if (e.key === "PageUp") v = d + 0.5; else if (e.key === "PageDown") v = d - 0.5; else if (e.key === "Home") v = D_MIN; else if (e.key === "End") v = D_MAX;
    if (v != null) { e.preventDefault(); setD(v); }
  });
  const tapeD = tape(K, root.querySelector('[data-tape="d"]'), { get: () => d, set: (v) => setD(v), step: 0.1, px: 11, major: 10, mid: 5, min: D_MIN, max: D_MAX, fmt: (v) => v.toFixed(0) });
  const tapeC = tape(K, root.querySelector('[data-tape="c"]'), { get: () => PI * d, set: (v) => setC(clamp(q(v, 0.1), C_MIN, C_MAX)), step: 0.1, px: 11, major: 10, mid: 5, min: C_MIN, max: C_MAX, fmt: (v) => v.toFixed(0) });
  root.querySelectorAll('[data-for="d"]').forEach((b) => hold(K, b, () => setD(d + +b.dataset.step * 0.1)));
  root.querySelectorAll('[data-for="c"]').forEach((b) => hold(K, b, () => setC(clamp(q(PI * d, 0.1) + +b.dataset.step * 0.1, C_MIN, C_MAX))));
  K.on(circIn, "input", () => {
    /* the measurement is used exactly as typed: in range and to 0.1 mm, or it is refused with the reason; never altered */
    const raw = circIn.value.trim().replace(",", "."), v = parseFloat(raw), ok = /^\d+(\.\d)?$/.test(raw) && v >= C_MIN && v <= C_MAX;
    circIn.setAttribute("aria-invalid", String(!ok)); circMsg.textContent = ok ? T.circOk : T.circBad; circMsg.classList.toggle("bad", !ok);
    if (ok) setC(v, true);
  });
  K.on(circIn, "blur", () => { if (circIn.getAttribute("aria-invalid") !== "true") circIn.value = f1(PI * d); });
  // modes
  const tabs = [...root.querySelectorAll("[data-mode]")];
  tabs.forEach((b) => K.on(b, "click", () => setMode(b.dataset.mode)));
  K.on(root.querySelector(".sz-modes"), "keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); const n = tabs[(tabs.indexOf(document.activeElement) + 1) % 2]; n.focus(); setMode(n.dataset.mode); } });
  function setMode(m) {
    mode = m; tabs.forEach((b) => { b.setAttribute("aria-selected", String(b.dataset.mode === m)); b.tabIndex = b.dataset.mode === m ? 0 : -1; });
    root.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== m));
    if (m === "ring") d = clamp(q(d, 0.1), D_MIN, D_MAX);
    requestAnimationFrame(() => { tapeC.draw(); tapeD.draw(); }); update();
  }
  // fit chips
  root.querySelectorAll("[data-band]").forEach((b) => K.on(b, "click", () => { band = +b.dataset.band; root.querySelectorAll("[data-band]").forEach((x) => x.setAttribute("aria-checked", String(x === b))); update(); }));
  const kn = root.querySelector("[data-knuckle]"); K.on(kn, "change", () => { knuckle = kn.checked; update(); });
  // save
  K.on(root.querySelector("[data-copy]"), "click", () => copy(T.copyRing(sizes(d), cal.state === "ok"), saveMsg, T));
  K.on(root.querySelector("[data-card]"), "click", async () => {
    await fonts(lang); const s = sizes(d), k = cardBase(lang, T.card.kind), { g, F } = k;
    // the instrument, drawn schematically
    const cx0 = 540, cy0 = 520, R = 200;
    g.strokeStyle = "rgba(243,237,226,.16)"; g.lineWidth = 1; g.beginPath(); g.moveTo(110, cy0 + 0.5); g.lineTo(970, cy0 + 0.5); g.moveTo(cx0 + 0.5, 290); g.lineTo(cx0 + 0.5, 750); g.stroke();
    g.strokeStyle = "rgba(243,237,226,.3)"; g.beginPath(); g.arc(cx0, cy0, R + 26, 0, 2 * PI); g.stroke();
    for (let a = 0; a < 360; a += 3) { const t = (a * PI) / 180, L = a % 30 === 0 ? 16 : 7; g.beginPath(); g.moveTo(cx0 + Math.cos(t) * (R + 26), cy0 + Math.sin(t) * (R + 26)); g.lineTo(cx0 + Math.cos(t) * (R + 26 - L), cy0 + Math.sin(t) * (R + 26 - L)); g.stroke(); }
    g.strokeStyle = "#d9bd8f"; g.lineWidth = 2.5; g.beginPath(); g.arc(cx0, cy0, R * 0.78, 0, 2 * PI); g.stroke();
    g.fillStyle = "#f3ede2"; g.textAlign = "center"; g.direction = "ltr"; g.font = '200 120px "Jost", sans-serif'; g.fillText(f1(d), cx0, cy0 + 30);
    g.fillStyle = "rgba(243,237,226,.6)"; g.font = F(300, 26); g.direction = k.he ? "rtl" : "ltr"; g.fillText(`${T.card.dia} · ${T.mm}`, cx0, cy0 + 82);
    g.direction = "ltr"; g.font = '300 26px "Jost", sans-serif'; g.fillText(`${f1(s.c)} mm`, cx0, cy0 - 92);
    cardCells(k, [[T.card.il, String(s.il)], [T.card.eu, String(s.eu)], [T.card.us, frac(s.us)], [T.card.uk, s.uk]], 870);
    g.strokeStyle = "rgba(222,200,156,.25)"; g.beginPath(); g.moveTo(110, 1100.5); g.lineTo(970, 1100.5); g.stroke();
    g.fillStyle = "rgba(243,237,226,.72)"; g.font = F(300, 26); g.textAlign = k.he ? "right" : "left"; g.direction = k.he ? "rtl" : "ltr";
    g.fillText(`${T.card.circ}: ${f1(s.c)} ${T.mm} · ${T.card.dia}: ${f1(d)} ${T.mm}`, k.he ? 970 : 110, 1150);
    cardFoot(k, T.card.foot(cal.state === "ok"));
    download(k.c, `silavu-ring-size-${f1(d)}mm.png`, () => { saveMsg.textContent = T.saved; });
  });

  const ro = new ResizeObserver(() => build()); ro.observe(stage); K.add(() => ro.disconnect());
  build(); setMode("ring");
  return () => {};
}

/* ---------- BRACELET ---------- */
const EASE = {
  chain: { snug: [1.0, 0.6, 1.3], comfort: [1.8, 1.5, 2.0], loose: [2.5, 2.2, 3.0] },
  tennis: { snug: [1.0, 0.8, 1.2], comfort: [1.3, 1.0, 1.5], loose: [1.8, 1.5, 2.0] },
};
function braceletPage(K, root, lang, ctx) {
  const T = S[lang], he = lang === "he";
  const out = (k) => root.querySelector(`[data-o="${k}"]`);
  const wIn = root.querySelector("[data-wrist]"), wMsg = root.querySelector("[data-wmsg]"), advice = root.querySelector("[data-advice]"), live = root.querySelector("[data-live]");
  const buildA = root.querySelector("[data-build]"), buildNote = root.querySelector("[data-buildnote]"), saveMsg = root.querySelector("[data-savemsg]");
  const rows = [...root.querySelectorAll("[data-wristtable] tbody tr")], wsvg = root.querySelector("[data-wsvg]");
  const ruler = root.querySelector("[data-ruler]"), rcv = ruler.querySelector("canvas"), rgrip = ruler.querySelector("[data-rgrip]"), rread = root.querySelector("[data-rread]");
  const sv = store.get(KEY_WRIST) || {};
  let w = sv.w >= 12 && sv.w <= 24 ? sv.w : 16, fit = EASE.chain[sv.fit] ? sv.fit : "comfort", piece = sv.piece === "tennis" || sv.piece === "bangle" ? sv.piece : "chain", fold = 2, mm = 40, mode = "type";
  /* sent from the bracelet builder: start on the tennis bracelet, at the wrist already chosen there */
  { const q0 = new URLSearchParams(location.search); if (/^test\d{2,3}\/(he\/)?$/.test(q0.get("ret") || "")) { piece = "tennis"; const w0 = +q0.get("w"); if (w0 >= 15 && w0 <= 20) w = w0; } }
  const cal = calibration(K, root, T, () => { drawRuler(); update(); }, { autoOpen: false });

  const res = () => { const e = EASE[piece === "tennis" ? "tennis" : "chain"][fit]; return { len: w + e[0], ease: e[0], lo: w + e[1], hi: w + e[2] }; };
  function drawGauge(r) {
    const S0 = 300, c = S0 / 2, k = 0.36 * S0 / (27 / (2 * PI)); // scale so a 27 cm loop fills the gauge
    const rw = (w / (2 * PI)) * k, rl = piece === "bangle" ? rw : (r.len / (2 * PI)) * k;
    let s = `<circle cx="${c}" cy="${c}" r="${c - 6}" class="bz"/>`;
    for (let a = 0; a < 360; a += 3) { const t = (a * PI) / 180, L = a % 30 === 0 ? 10 : 4; s += `<line x1="${c + Math.cos(t) * (c - 6)}" y1="${c + Math.sin(t) * (c - 6)}" x2="${c + Math.cos(t) * (c - 6 - L)}" y2="${c + Math.sin(t) * (c - 6 - L)}" class="${a % 30 ? "tk" : "tk2"}"/>`; }
    s += `<line x1="8" y1="${c}" x2="${S0 - 8}" y2="${c}" class="hair"/><line x1="${c}" y1="8" x2="${c}" y2="${S0 - 8}" class="hair"/>`;
    s += `<ellipse cx="${c}" cy="${c}" rx="${rw}" ry="${rw * 0.82}" class="wr"/>`;
    if (piece !== "bangle") s += `<circle cx="${c}" cy="${c}" r="${rl}" class="ring"/>`;
    s += `<text x="${c}" y="${c - 4}" text-anchor="middle" class="big">${piece === "bangle" ? "—" : f1(r.len)}</text><text x="${c}" y="${c + 18}" text-anchor="middle" class="lb up">${piece === "bangle" ? "" : "CM"}</text>`;
    wsvg.setAttribute("viewBox", `0 0 ${S0} ${S0}`); wsvg.innerHTML = s;
  }
  let liveT = 0, saveT = 0;
  function update(fromInput) {
    const r = res(), bangle = piece === "bangle";
    out("len").textContent = bangle ? "—" : f1(r.len); out("lensub").textContent = bangle ? "" : T.lensub(r.len, r.lo, r.hi);
    out("wr").textContent = f1(w); out("ease").textContent = bangle ? "—" : "+" + f1(r.ease);
    const bw = clamp(Math.round(w), 15, 20), inB = w >= 14.5 && w < 20.5;
    out("bw").textContent = inB ? String(bw) : "—";
    /* a builder that sent the reader here (?ret=testNN/ or testNN/he/, and its design as ?d=) gets them back with the
       wrist measured; without it the button keeps its usual address */
    const q = new URLSearchParams(location.search), ret = q.get("ret") || "", dsg = q.get("d") || "";
    buildA.href = /^test\d{2,3}\/(he\/)?$/.test(ret)
      ? new URL(`${ret}?${/^[\w.\-]{1,200}$/.test(dsg) ? "d=" + dsg + "&" : ""}wrist=${bw}#build`, ctx.site).href
      : new URL(`test69/?wrist=${bw}#build`, ctx.site).href;
    buildNote.textContent = inB ? T.build(bw) : T.buildOut(w);
    advice.textContent = bangle ? T.bangle : piece === "tennis" ? T.tennis : T.chain;
    if (!fromInput && document.activeElement !== wIn) wIn.value = f1(w);
    const tw = root.querySelector('[data-tape="w"]'); tw.setAttribute("aria-valuenow", f1(w)); tw.setAttribute("aria-valuemin", 12); tw.setAttribute("aria-valuemax", 24);
    const on = clamp(Math.round(w * 2) / 2, 14, 21); rows.forEach((tr) => tr.classList.toggle("on", w > 13.75 && w < 21.25 && +tr.dataset.w === on));
    drawGauge(r); tapeW.draw();
    K.clear(liveT); liveT = K.later(() => { live.textContent = T.liveW(w, r.len, T.fit[fit]); }, 700);
    K.clear(saveT); saveT = K.later(() => store.set(KEY_WRIST, { w, fit, piece, t: Date.now() }), 400);
  }
  const setW = (v, fromInput) => { const nv = clamp(q(v, 0.1), 12, 24); w = Math.round(nv * 10) / 10; update(fromInput); };
  const tapeW = tape(K, root.querySelector('[data-tape="w"]'), { get: () => w, set: (v) => setW(v), step: 0.1, px: 10, major: 10, mid: 5, min: 12, max: 24, fmt: (v) => v.toFixed(0) });
  root.querySelectorAll('[data-for="w"]').forEach((b) => hold(K, b, () => setW(w + +b.dataset.step * 0.1)));
  K.on(wIn, "input", () => {
    const raw = wIn.value.trim().replace(",", "."), v = parseFloat(raw), ok = /^\d+(\.\d)?$/.test(raw) && v >= 12 && v <= 24;
    wIn.setAttribute("aria-invalid", String(!ok)); wMsg.textContent = ok ? T.wOk : T.wBad; wMsg.classList.toggle("bad", !ok); if (ok) setW(v, true);
  });
  K.on(wIn, "blur", () => { if (wIn.getAttribute("aria-invalid") !== "true") wIn.value = f1(w); });
  const radio = (sel, fn) => root.querySelectorAll(sel).forEach((b) => K.on(b, "click", () => { root.querySelectorAll(sel).forEach((x) => x.setAttribute("aria-checked", String(x === b))); fn(b); }));
  radio("[data-fitp]", (b) => { fit = b.dataset.fitp; update(); });
  radio("[data-piece]", (b) => { piece = b.dataset.piece; root.classList.toggle("sz-bangle", piece === "bangle"); update(); });
  radio("[data-fold]", (b) => { fold = +b.dataset.fold; drawRuler(); fromRuler(); });
  root.querySelectorAll("[data-fitp]").forEach((x) => x.setAttribute("aria-checked", String(x.dataset.fitp === fit)));
  root.querySelectorAll("[data-piece]").forEach((x) => x.setAttribute("aria-checked", String(x.dataset.piece === piece)));
  root.classList.toggle("sz-bangle", piece === "bangle");

  // the on-screen ruler (true scale once calibrated)
  let RW = 0, RH = 0, rdpr = 1; const RP = 16;
  const maxMM = () => Math.max(20, Math.floor((RW - RP * 2) / cal.v));
  function drawRuler() {
    const r = ruler.getBoundingClientRect(); if (!r.width) return; RW = r.width; RH = r.height; rdpr = Math.min(devicePixelRatio || 1, 3);
    rcv.width = Math.round(RW * rdpr); rcv.height = Math.round(RH * rdpr); const g = rcv.getContext("2d"); g.setTransform(rdpr, 0, 0, rdpr, 0, 0); g.clearRect(0, 0, RW, RH);
    const p = cal.v, n = maxMM(); mm = clamp(mm, 5, n);
    g.fillStyle = "rgba(217,189,143,.07)"; g.fillRect(RP, 0, mm * p, RH);
    g.strokeStyle = "rgba(243,237,226,.5)"; g.lineWidth = 1; g.beginPath(); g.moveTo(RP, 0.5); g.lineTo(RP + n * p, 0.5); g.stroke();
    g.font = "300 11px Jost, system-ui, sans-serif"; g.textAlign = "center"; g.fillStyle = "rgba(243,237,226,.7)";
    for (let i = 0; i <= n; i++) { const x = Math.round(RP + i * p) + 0.5, h = i % 10 === 0 ? 22 : i % 5 === 0 ? 14 : 8; g.strokeStyle = i === 0 ? "#d9bd8f" : "rgba(243,237,226,.55)"; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, i === 0 ? RH : h); g.stroke(); if (i % 10 === 0) g.fillText(String(i / 10), x, 38); }
    g.textAlign = "left"; g.fillStyle = "rgba(243,237,226,.45)"; g.fillText("cm", RP + 4, RH - 10);
    const mx = RP + mm * p; g.strokeStyle = "#d9bd8f"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(mx, 0); g.lineTo(mx, RH); g.stroke();
    rgrip.style.transform = `translate(${mx - 22}px, ${RH - 44}px)`;
    ruler.setAttribute("aria-valuenow", f1(mm)); ruler.setAttribute("aria-valuemin", 5); ruler.setAttribute("aria-valuemax", n); ruler.setAttribute("aria-valuetext", `${f1(mm)} mm`);
    rread.textContent = (cal.state === "ok" ? "" : T.rNeedCal + " ") + T.rread(mm, fold, (mm * fold) / 10);
    rread.classList.toggle("warn", cal.state !== "ok");
  }
  function fromRuler() { if (mode === "rule") setW((mm * fold) / 10); }
  let rid = null, rmoved = false, rx0 = 0, rm0 = 0;
  const setMM = (v) => { mm = clamp(q(v, 0.5), 5, maxMM()); drawRuler(); fromRuler(); };
  K.on(ruler, "pointerdown", (e) => { if (e.button) return; rid = e.pointerId; rmoved = false; rx0 = e.clientX; rm0 = mm; if (e.pointerType === "mouse") { try { ruler.setPointerCapture(rid); } catch (_) {} } });
  K.on(ruler, "pointermove", (e) => { if (e.pointerId !== rid) return; if (!rmoved && Math.abs(e.clientX - rx0) < 4) return; rmoved = true; const r = ruler.getBoundingClientRect(); setMM((e.clientX - r.left - RP) / cal.v); });
  K.on(ruler, "pointerup", (e) => { if (e.pointerId !== rid) return; rid = null; if (!rmoved) { const r = ruler.getBoundingClientRect(); setMM((e.clientX - r.left - RP) / cal.v); } });
  K.on(ruler, "pointercancel", () => { rid = null; });
  K.on(ruler, "keydown", (e) => { const d = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key]; if (d) { e.preventDefault(); setMM(mm + d * (e.shiftKey ? 10 : 1)); } });
  const ro = new ResizeObserver(drawRuler); ro.observe(ruler); K.add(() => ro.disconnect());

  const tabs = [...root.querySelectorAll("[data-mode]")];
  function setMode(m) {
    mode = m; tabs.forEach((b) => { b.setAttribute("aria-selected", String(b.dataset.mode === m)); b.tabIndex = b.dataset.mode === m ? 0 : -1; });
    root.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== m));
    if (m === "rule") { mm = clamp(Math.round(((w * 10) / fold) * 2) / 2, 5, 400); requestAnimationFrame(() => { drawRuler(); }); if (cal.state !== "ok") cal.open(); }
    else requestAnimationFrame(() => tapeW.draw());
  }
  tabs.forEach((b) => K.on(b, "click", () => setMode(b.dataset.mode)));
  K.on(root.querySelector(".sz-modes"), "keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); const n = tabs[(tabs.indexOf(document.activeElement) + 1) % 2]; n.focus(); setMode(n.dataset.mode); } });

  K.on(root.querySelector("[data-copy]"), "click", () => { const r = res(); copy(T.copyW(w, T.fit[fit] + " · " + T.pieces[piece], r.len, clamp(Math.round(w), 15, 20)), saveMsg, T); });
  K.on(root.querySelector("[data-card]"), "click", async () => {
    await fonts(lang); const r = res(), k = cardBase(lang, T.cardW.kind), { g, F } = k, bangle = piece === "bangle";
    const cx0 = 540, cy0 = 520, sc = 0.36 * 520 / (27 / (2 * PI)), rw = (w / (2 * PI)) * sc, rl = (r.len / (2 * PI)) * sc;
    g.strokeStyle = "rgba(243,237,226,.16)"; g.lineWidth = 1; g.beginPath(); g.moveTo(110, cy0 + 0.5); g.lineTo(970, cy0 + 0.5); g.stroke();
    g.strokeStyle = "rgba(243,237,226,.3)"; g.beginPath(); g.arc(cx0, cy0, 236, 0, 2 * PI); g.stroke();
    for (let a = 0; a < 360; a += 3) { const t = (a * PI) / 180, L = a % 30 === 0 ? 16 : 7; g.beginPath(); g.moveTo(cx0 + Math.cos(t) * 236, cy0 + Math.sin(t) * 236); g.lineTo(cx0 + Math.cos(t) * (236 - L), cy0 + Math.sin(t) * (236 - L)); g.stroke(); }
    g.strokeStyle = "rgba(243,237,226,.45)"; g.beginPath(); g.ellipse(cx0, cy0, rw, rw * 0.82, 0, 0, 2 * PI); g.stroke();
    if (!bangle) { g.strokeStyle = "#d9bd8f"; g.lineWidth = 2.5; g.beginPath(); g.arc(cx0, cy0, rl, 0, 2 * PI); g.stroke(); }
    g.fillStyle = "#f3ede2"; g.textAlign = "center"; g.direction = "ltr"; g.font = '200 112px "Jost", sans-serif'; g.fillText(bangle ? f1(w) : f1(r.len), cx0, cy0 + 30);
    g.fillStyle = "rgba(243,237,226,.6)"; g.font = F(300, 26); g.direction = k.he ? "rtl" : "ltr"; g.fillText(`${bangle ? T.cardW.wrist : T.cardW.len} · ${T.cm}`, cx0, cy0 + 82);
    cardCells(k, [[T.cardW.wrist, f1(w)], [T.cardW.fit, bangle ? "—" : "+" + f1(r.ease)], [T.cardW.build, w >= 14.5 && w < 20.5 ? String(clamp(Math.round(w), 15, 20)) : "—"]], 870);
    g.strokeStyle = "rgba(222,200,156,.25)"; g.beginPath(); g.moveTo(110, 1100.5); g.lineTo(970, 1100.5); g.stroke();
    g.fillStyle = "rgba(243,237,226,.72)"; g.font = F(300, 26); g.textAlign = k.he ? "right" : "left"; g.direction = k.he ? "rtl" : "ltr";
    g.fillText(`${T.cardW.fit}: ${T.fit[fit]} · ${T.pieces[piece]}`, k.he ? 970 : 110, 1150);
    cardFoot(k, T.cardW.foot);
    download(k.c, `silavu-bracelet-${f1(w)}cm.png`, () => { saveMsg.textContent = T.saved; });
  });

  setMode("type"); update();
  return () => {};
}

/* ---------- entry ---------- */
export function mount(main, ctx) {
  const root = main.querySelector("[data-sz]"); if (!root) return;
  const K = kit(), lang = ctx && ctx.lang === "he" ? "he" : "en";
  const kind = root.dataset.sz;
  ctx = ctx || {}; if (!ctx.site) ctx.site = new URL("../../", import.meta.url).href;
  try {
    if (kind === "ring") ringPage(K, root, lang, ctx);
    else if (kind === "bracelet") braceletPage(K, root, lang, ctx);
    else if (kind === "print") root.querySelectorAll("[data-print]").forEach((b) => K.on(b, "click", () => window.print()));
  } catch (e) { console.error("sizing:", e); }
  root.classList.add("sz-ready");
  return () => K.done();
}
