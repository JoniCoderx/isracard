/* SILAVU — The Jewellery Guide, chapter 05 (Care). One module for both care pages:
   - the care finder: metal + stone → a method and cautions, computed from the rule table printed on the page (#cr-data)
   - the cleaning ritual: the illustration follows the step being read (or tapped)
   - the storage box: a compartment and its reason light together
   - the resizing check: metal + design + distance → the most limiting rule decides (#rz-data)
   mount(main, ctx) returns a cleanup that removes every listener and observer. */

const W = {
  en: {
    bath: { soak: "Warm soapy water, soft brush", wipe: "Damp cloth only, no soaking", pearl: "Soft cloth; occasional soapy wipe" },
    mach: { pro: "Professional only", no: "Avoid" },
    heat: { true: "Sensitive: avoid", false: "Tolerant" },
    steps: {
      soak: ["Fill a bowl with warm, not hot, water and a few drops of mild washing-up liquid.", "Soak for a few minutes to loosen lotion and skin oil.", "Brush gently behind and under the stones with a very soft brush.", "Rinse in a second bowl of clean warm water, never over an open drain.", "Pat dry with a lint-free cloth and let it air-dry fully before storing."],
      wipe: ["Dampen a soft cloth in warm water with a drop of mild soap.", "Wipe the piece gently; do not immerse it.", "Wipe again with a cloth dampened in clean water.", "Dry at once with a soft, lint-free cloth."],
      pearl: ["After each wear, wipe the pearls with a very soft, dry cloth.", "For an occasional clean, wipe with a soft cloth dampened in warm, mildly soapy water; no brush.", "Wipe again with a cloth dampened in clean water.", "Lay strands flat until the silk is completely dry before wearing or storing."],
    },
    brief: "Keep the soak brief: a minute or two.",
    pro: "Ultrasonic and steam are usually safe for this combination, but they are not home tools: a jeweller checks the setting before and after, because vibration can loosen stones.",
    always: "Anything loose, bent or doubtful goes to a jeweller before the piece is worn again.",
    rz: {
      down: "Smaller: a short section of metal is removed from the base of the band. Generally the simpler and less costly direction.",
      up: "Larger: matching metal is added at the base of the band.",
      stretch: "A plain band this close to the right size can sometimes simply be stretched, with no cut.",
      far: "More than about two sizes: the band can distort and the setting weaken. A remake in the new size is often the better answer.",
      altDown: "Alternatives for a ring that is too large: a remake in the right size or, for a small difference, sizing beads, a sizing bar or a spring insert inside the band.",
      altUp: "The usual alternative is a remake in the new size.",
      by: { metal: "Decided by the metal", design: "Decided by the design", dist: "Decided by the size of the change", all: "No limiting factor" },
      cap: { down: "Smaller: a short section is removed at the base of the band and the ends are joined.", up: "Larger: a piece of matching metal is inserted at the base of the band." },
    },
  },
  he: {
    bath: { soak: "מים פושרים וסבון, מברשת רכה", wipe: "מטלית לחה בלבד, ללא השריה", pearl: "מטלית רכה; ניגוב בסבון מדי פעם" },
    mach: { pro: "רק אצל איש מקצוע", no: "להימנע" },
    heat: { true: "רגישה: להימנע", false: "עמידה" },
    steps: {
      soak: ["ממלאים קערה במים פושרים, לא חמים, ומוסיפים כמה טיפות סבון כלים עדין.", "משרים כמה דקות, כדי לרכך שאריות קרם ושומני עור.", "מברישים בעדינות מאחורי האבנים ומתחתן במברשת רכה מאוד.", "שוטפים בקערה שנייה של מים פושרים נקיים, לעולם לא מעל פתח ניקוז.", "סופגים במטלית שאינה משאירה סיבים ומניחים להתייבש לגמרי לפני האחסון."],
      wipe: ["מרטיבים מטלית רכה במים פושרים עם טיפת סבון עדין.", "מנגבים את התכשיט בעדינות, בלי לטבול אותו.", "מנגבים שוב במטלית לחה במים נקיים.", "מייבשים מיד במטלית רכה שאינה משאירה סיבים."],
      pearl: ["אחרי כל ענידה, מנגבים את הפנינים במטלית רכה ויבשה.", "לניקוי מדי פעם, מנגבים במטלית רכה לחה במים פושרים עם מעט סבון; בלי מברשת.", "מנגבים שוב במטלית לחה במים נקיים.", "מניחים את המחרוזת שטוחה עד שחוט המשי מתייבש לגמרי, לפני ענידה או אחסון."],
    },
    brief: "השריה קצרה בלבד: דקה או שתיים.",
    pro: "אולטרסוני וקיטור בדרך כלל בטוחים לשילוב הזה, אבל הם אינם כלים ביתיים: צורף בודק את השיבוץ לפני ואחרי, כי הרטט עלול לרופף אבנים.",
    always: "כל דבר רופף, כפוף או מעורר ספק עובר לצורף לפני הענידה הבאה.",
    rz: {
      down: "הקטנה: קטע מתכת קצר מוסר מתחתית הטבעת. בדרך כלל הכיוון הפשוט והזול יותר.",
      up: "הגדלה: מוסיפים מתכת תואמת בתחתית הטבעת.",
      stretch: "טבעת חלקה שקרובה כל כך למידה הנכונה אפשר לעתים פשוט למתוח, בלי לחתוך.",
      far: "יותר משתי מידות בערך: הטבעת עלולה להתעוות והשיבוץ להיחלש. ייצור מחדש במידה החדשה הוא לעתים קרובות הפתרון הטוב יותר.",
      altDown: "חלופות לטבעת גדולה מדי: ייצור מחדש במידה הנכונה, או, להפרש קטן, חרוזי הקטנה, פס הקטנה או קפיץ בתוך הטבעת.",
      altUp: "החלופה המקובלת היא ייצור מחדש במידה החדשה.",
      by: { metal: "הגורם הקובע: המתכת", design: "הגורם הקובע: העיצוב", dist: "הגורם הקובע: גודל השינוי", all: "אין גורם מגביל" },
      cap: { down: "הקטנה: קטע קצר מוסר מתחתית הטבעת והקצוות מחוברים.", up: "הגדלה: קטע ממתכת תואמת מוכנס בתחתית הטבעת." },
    },
  },
};

const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const read = (main, id) => { const n = main.querySelector("#" + id); try { return n ? JSON.parse(n.textContent) : null; } catch (e) { return null; } };
const val = (form, name) => { const r = form.querySelector(`input[name="${name}"]:checked`); return r ? r.value : null; };
const li = (html) => { const n = document.createElement("li"); n.innerHTML = html; return n; };   // trusted strings from the page's own rule table

/* the care finder: exported for tests */
export function careAnswer(data, metalId, stoneId) {
  const m = data.metals.find((x) => x.id === metalId), s = data.stones.find((x) => x.id === stoneId);
  if (!m || !s) return null;
  return { metal: m, stone: s, bath: s.bath, ultra: s.ultra, steam: s.steam, heat: s.heat, brief: s.id === "turquoise", pro: s.ultra === "pro" || s.steam === "pro" };
}
/* the resizing check: the most limiting factor decides; a fully limiting metal or design (3) outranks distance */
export function rzAnswer(data, metalId, designId, dir, stepId) {
  const m = data.metals.find((x) => x.id === metalId), d = data.designs.find((x) => x.id === designId), st = data.steps.find((x) => x.id === stepId);
  if (!m || !d || !st) return null;
  const dist = st.v > 2 ? 2 : 0;
  const level = Math.max(m.level, d.level, dist);
  let by = "all";
  if (level > 0) by = m.level === level ? "metal" : d.level === level ? "design" : "dist";
  return { m, d, st, dir, level, by, far: st.v > 2, stretch: d.id === "plain" && dir === "up" && st.v <= 0.5 && m.level < 3 };
}

export function mount(main, ctx) {
  const w = W[ctx.lang === "he" ? "he" : "en"], he = ctx.lang === "he";
  const offs = [];
  const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); offs.push(() => el.removeEventListener(ev, fn, o)); };
  const L = (o) => (he ? o.he : o.en);

  /* ---- care finder ---- */
  const cd = read(main, "cr-data"), cf = main.querySelector("#cf");
  if (cd && cf) {
    const $ = (id) => main.querySelector("#" + id);
    const paint = () => {
      const a = careAnswer(cd, val(cf, "cf-metal"), val(cf, "cf-stone")); if (!a) return;
      $("cf-for").textContent = L(a.metal) + " · " + L(a.stone);
      const set = (id, text, tone) => { const n = $(id); n.textContent = text; n.dataset.tone = tone; };
      set("cf-bath", w.bath[a.bath], a.bath === "soak" ? "ok" : "care");
      set("cf-ultra", w.mach[a.ultra], a.ultra === "pro" ? "care" : "no");
      set("cf-steam", w.mach[a.steam], a.steam === "pro" ? "care" : "no");
      set("cf-heat", w.heat[a.heat], a.heat ? "no" : "ok");
      const ol = $("cf-steps"); ol.replaceChildren(...w.steps[a.bath].map((t, i) => li(i === 1 && a.brief ? t + " " + w.brief : t)));
      const notes = [L(a.stone.note), L(a.metal.note)];
      if (a.pro) notes.push(w.pro);
      notes.push(w.always);
      $("cf-notes").replaceChildren(...notes.map(li));
      // the matching row in the visible rule table is marked, so the answer can be checked against its source
      main.querySelectorAll("#cr-stones tbody tr").forEach((tr, i) => tr.classList.toggle("on", cd.stones[i + 1] && cd.stones[i + 1].id === a.stone.id));
      main.querySelectorAll("#cr-metals tbody tr").forEach((tr, i) => tr.classList.toggle("on", cd.metals[i].id === a.metal.id));
    };
    on(cf, "change", paint); paint();
  }

  /* ---- the ritual: the drawing follows the step being read ---- */
  const svg = main.querySelector(".rt-svg"), steps = [...main.querySelectorAll(".rt-steps > li")], num = main.querySelector("#rt-n");
  let raf = 0;
  if (svg && steps.length) {
    const setStep = (i) => { svg.dataset.s = i; if (num) num.textContent = i; steps.forEach((s) => s.classList.toggle("on", +s.dataset.i === i)); steps.forEach((s) => s.querySelector(".rt-b").setAttribute("aria-current", +s.dataset.i === i ? "step" : "false")); };
    // the active step is the last one whose top has passed a line just below the middle of the screen (works for
    // ordinary scrolling and for jumps to #step-n alike); measured once per frame, only while the list is on screen
    let cur = 0;
    const measure = () => {
      raf = 0; const line = innerHeight * 0.56, list = steps[0].parentElement.getBoundingClientRect();
      if (list.bottom < 0 || list.top > innerHeight) return;
      let i = 1; for (const s of steps) if (s.getBoundingClientRect().top < line) i = +s.dataset.i;
      if (i !== cur) { cur = i; setStep(i); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    setStep(1); on(window, "scroll", onScroll, { passive: true }); on(window, "resize", onScroll); onScroll();
    steps.forEach((s) => on(s.querySelector(".rt-b"), "click", () => { cur = +s.dataset.i; setStep(cur); s.scrollIntoView({ block: "center", behavior: reduce() ? "auto" : "smooth" }); }));
  }

  /* ---- storage: a compartment and its reason ---- */
  const box = main.querySelector(".st-svg"), keys = [...main.querySelectorAll(".st-k")];
  if (box && keys.length) {
    const pick = (k) => { box.dataset.k = k; keys.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k))); };
    pick(keys[0].dataset.k);
    keys.forEach((b) => on(b, "click", () => pick(b.dataset.k)));
    box.querySelectorAll(".st-c").forEach((g) => on(g, "click", () => pick(g.dataset.k)));
  }

  /* ---- the resizing check ---- */
  const rd = read(main, "rz-data"), rz = main.querySelector("#rz");
  if (rd && rz) {
    const $ = (id) => main.querySelector("#" + id), dia = main.querySelector(".rz-svg"), cap = main.querySelector("#rz-cap");
    const paint = () => {
      const a = rzAnswer(rd, val(rz, "rz-metal"), val(rz, "rz-design"), val(rz, "rz-dir"), val(rz, "rz-step")); if (!a) return;
      const lv = $("rz-lv"); lv.textContent = rd.levels[a.level]; lv.className = "rz-lv l" + a.level;
      $("rz-why").textContent = w.rz.by[a.by];
      const notes = [];
      if (a.level < 3) notes.push(a.stretch ? w.rz.stretch : w.rz[a.dir]);
      notes.push(L(a.m.note), L(a.d.note));
      if (a.far && a.level < 3) notes.push(w.rz.far);
      if (a.level === 3 || a.far) notes.push(a.dir === "down" ? w.rz.altDown : w.rz.altUp);
      $("rz-notes").replaceChildren(...notes.map(li));
      if (dia) dia.dataset.dir = a.dir;
      if (cap) cap.textContent = w.rz.cap[a.dir];
    };
    on(rz, "change", paint); paint();
  }

  return () => { offs.forEach((f) => f()); if (raf) cancelAnimationFrame(raf); };
}
