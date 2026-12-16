/* SILAVU Guide, chapter 04 — The Gold Atelier. One entry for the three pages (gold/, gold-price/, gold-calculator/):
   it mounts only what the page holds — the atelier ring (WebGL, lazy), the purity scale, the live price board or the
   calculator — and returns one cleanup that removes every listener, timer and GPU resource. */
const T = {
  en: { webgl: "The 3D view is not available on this device; a photograph of a SILAVU ring is shown instead.", loading: "Preparing the atelier…" },
  he: { webgl: "תצוגת התלת־ממד אינה זמינה במכשיר הזה; במקומה מוצג צילום של טבעת SILAVU.", loading: "מכינים את הסדנה…" },
};

/* the metals' notes for the caption under the ring */
const NOTES = {
  en: {
    yellow: ["Yellow gold, 18K", "75% gold with silver and copper in near-equal measure: the warm colour of the metal itself, simply strengthened."],
    white: ["White gold, 18K, rhodium-plated", "75% gold whitened with palladium (or nickel), then plated in rhodium for its bright, cool finish. The plate wears with time and is renewed."],
    rose: ["Rose gold, 18K", "75% gold with more copper than silver: the copper gives the blush, and a little more hardness."],
    platinum: ["Platinum 950", "Not a gold: 95% platinum, naturally white, heavy and dense. It needs no plating and slowly takes on a soft satin patina."],
  },
  he: {
    yellow: ["זהב צהוב, 18 קראט", "75% זהב, ועוד כסף ונחושת בחלקים כמעט שווים: הצבע החם של המתכת עצמה, רק חזק יותר."],
    white: ["זהב לבן, 18 קראט, בציפוי רודיום", "75% זהב שהולבן בפלדיום (או בניקל) וצופה ברודיום לגימור בהיר וקריר. הציפוי נשחק עם השנים ומחדשים אותו."],
    rose: ["זהב אדום (ורוד), 18 קראט", "75% זהב, עם יותר נחושת מכסף: הנחושת נותנת את הגוון הוורדרד ומעט יותר קשיחות."],
    platinum: ["פלטינה 950", "לא זהב: 95% פלטינה, לבנה מטבעה, כבדה וצפופה. אינה זקוקה לציפוי, ועם הזמן מקבלת פטינה סאטנית רכה."],
  },
};
const LIGHTS = {
  en: { studio: "Studio: soft, even boxes of light — how jewellers photograph metal.", day: "Daylight: a cool sky and a hard sun — the colour you see by a window.", candle: "Candlelight: low, warm flames — every metal turns warmer, and the four draw closer together." },
  he: { studio: "סטודיו: תיבות אור רכות ואחידות — כך מצלמים צורפים מתכת.", day: "אור יום: שמיים קרירים ושמש חדה — הצבע שרואים ליד חלון.", candle: "אור נרות: להבות נמוכות וחמות — כל מתכת מתחממת, וההבדלים בין הארבע מצטמצמים." },
};

/* purity: the karats, their hallmark fineness, and a few words on each */
const KARATS = {
  en: {
    9: ["375", "37.5% gold", "The UK's lowest legal standard for gold. Pale, hard-wearing and affordable; with less gold it can tarnish in contact with skin chemistry. Not sold as \"gold\" in the US, where the minimum is 10K."],
    14: ["585", "58.5% gold", "The workhorse of Israel, the US and much of Europe. Strong, a little paler than 18K, and kinder to the budget. 14/24 is 58.3%; the hallmark standard rounds up to 585."],
    18: ["750", "75% gold", "The fine-jewellery standard across Europe, and widely made in the UAE: deep colour, good resistance to tarnish, and — with the right alloy — as hard-wearing as lower carats."],
    21: ["875", "87.5% gold", "A traditional standard across the Gulf and the Middle East: rich and warm, softer than 18K, chosen for its gold content."],
    22: ["916", "91.6% gold", "The classic standard for gold in India and the Gulf: a saturated, buttery yellow. Soft for settings that must hold stones."],
    24: ["999", "99.9% gold", "Fine gold — bullion bars, coins, and some traditional pieces. Very soft: it scratches and bends easily."],
  },
  he: {
    9: ["375", "37.5% זהב", "התקן החוקי הנמוך ביותר לזהב בבריטניה. בהיר, עמיד וזול יחסית; עם מעט זהב הוא עלול להשחיר במגע עם העור. בארה״ב לא נמכר כ״זהב״ — המינימום שם הוא 10 קראט."],
    14: ["585", "58.5% זהב", "סוס העבודה של ישראל, ארה״ב ורוב אירופה: חזק, מעט חיוור יותר מ־18 קראט ונוח יותר לכיס. 14/24 הם 58.3%; תקן החותמת מעגל ל־585."],
    18: ["750", "75% זהב", "תקן התכשיטים העדינים באירופה, ונפוץ מאוד גם באמירויות: צבע עמוק, עמידות טובה להשחרה, ובסגסוגת הנכונה — עמיד בשחיקה כמו קראטים נמוכים יותר."],
    21: ["875", "87.5% זהב", "תקן מסורתי במפרץ ובמזרח התיכון: עשיר וחם, רך יותר מ־18 קראט, ונבחר בגלל תכולת הזהב."],
    22: ["916", "91.6% זהב", "התקן הקלאסי לזהב בהודו ובמפרץ: צהוב רווי וחמאתי. רך מדי לשיבוצים שצריכים להחזיק אבנים."],
    24: ["999", "99.9% זהב", "זהב טהור — מטילים, מטבעות ותכשיטים מסורתיים מסוימים. רך מאוד: נשרט ומתעקם בקלות."],
  },
};

export function mount(main, ctx) {
  const lang = ctx.lang === "he" ? "he" : "en", offs = [];
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let alive = true; const subs = [];

  /* ───── the purity scale ───── */
  const scale = main.querySelector("[data-gd-scale]");
  if (scale) {
    const bars = scale.querySelectorAll(".gd-comb i"), out = scale.querySelector("[data-gd-out]");
    const set = (k) => {
      const d = KARATS[lang][k]; if (!d) return;
      scale.style.setProperty("--k", k); scale.querySelector("[data-gd-fine]").textContent = d[0];
      scale.querySelector("[data-gd-pct]").textContent = d[1]; scale.querySelector("[data-gd-kt]").textContent = k;
      out.textContent = d[2];
      bars.forEach((b, i) => b.classList.toggle("on", i < k));
      const mk = scale.querySelector(".gd-ruler-mk"); if (mk) { mk.style.setProperty("--x", (+d[0] / 1000).toFixed(4)); mk.firstElementChild.textContent = d[0]; mk.classList.toggle("end", +d[0] > 900); }
      scale.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.k === k)));
    };
    scale.querySelectorAll("[data-k]").forEach((b) => on(b, "click", () => set(+b.dataset.k)));
    set(+(scale.querySelector('[data-k][aria-pressed="true"]') || { dataset: { k: 18 } }).dataset.k);
  }

  /* ───── the atelier ring ───── */
  const stage = main.querySelector("[data-gd-stage]");
  if (stage) {
    const canvas = stage.querySelector("canvas"), note = main.querySelector("[data-gd-note]"), lnote = main.querySelector("[data-gd-lnote]");
    let studio = null, metal = "yellow", lightK = "studio", angle = 0.6, io = null, idleT = 0, started = false;
    const caption = () => { if (note) { const n = NOTES[lang][metal]; note.querySelector("b").textContent = n[0]; note.querySelector("span").textContent = n[1]; } };
    main.querySelectorAll("[data-metal]").forEach((b) => on(b, "click", () => {
      metal = b.dataset.metal; main.querySelectorAll("[data-metal]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      stage.dataset.metal = metal; caption(); studio && studio.setMetal(metal);
    }));
    main.querySelectorAll("[data-light]").forEach((b) => on(b, "click", () => {
      lightK = b.dataset.light; main.querySelectorAll("[data-light]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (lnote) lnote.textContent = LIGHTS[lang][lightK]; studio && studio.setLight(lightK);
    }));
    const dial = main.querySelector("[data-gd-dial]");
    if (dial) on(dial, "input", () => { angle = (+dial.value / 180) * Math.PI; studio && studio.setLightAngle(angle); });

    const fail = () => { stage.classList.add("nogl"); const m = stage.querySelector("[data-gd-msg]"); if (m) m.textContent = T[lang].webgl; };
    const start = async () => {
      if (started || !alive) return; started = true;
      const probe = document.createElement("canvas"); if (!(probe.getContext("webgl2"))) return fail();
      stage.classList.add("loading");
      try {
        const m = await import("./gold-ring.js"); if (!alive) return;
        const qs = new URLSearchParams(location.search);
        studio = m.createRing(canvas, { metal, reduced, debug: qs.has("gddebug"), pourDur: +qs.get("gdpour") || 0, onFirstFrame: () => { stage.classList.remove("loading"); stage.classList.add("live"); } });
        if (lightK !== "studio") studio.setLight(lightK); if (angle !== 0.6) studio.setLightAngle(angle);
        canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); fail(); }, { once: true });
      } catch (e) { console.error(e); fail(); }
    };
    /* start only near the viewport, and only once the reader has stopped scrolling for a moment */
    let near = false;
    const tryStart = () => { clearTimeout(idleT); if (!near || started) return; idleT = setTimeout(start, 450); };
    io = new IntersectionObserver(([en]) => {
      near = en.isIntersecting;
      if (studio) studio.setActive(near && !document.hidden); else tryStart();
    }, { rootMargin: "300px 0px" });
    io.observe(stage);
    on(window, "scroll", tryStart, { passive: true });
    on(document, "visibilitychange", () => { studio && studio.setActive(near && !document.hidden); });
    caption();
    subs.push(() => { clearTimeout(idleT); io && io.disconnect(); if (studio) { studio.dispose(); studio = null; } });
  }

  /* ───── the price board and the calculator (their own modules) ───── */
  const board = main.querySelector("[data-gd-board]"), calc = main.querySelector("[data-gd-calc]");
  if (board) import("./gold-price.js").then((m) => { if (alive) subs.push(m.mountBoard(board, lang)); }).catch((e) => console.error(e));
  if (calc) import("./gold-calc.js").then((m) => { if (alive) subs.push(m.mountCalc(calc, lang)); }).catch((e) => console.error(e));

  return () => { alive = false; offs.forEach((f) => f()); subs.forEach((f) => { try { f && f(); } catch (e) { console.error(e); } }); };
}
