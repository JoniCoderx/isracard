/* SILAVU Guide — gold-calculator/: purity × weight × the live spot price → the melt value of the gold, in USD, ILS,
   EUR and AED. value = net grams × (fineness ÷ 1000) × (USD per troy ounce ÷ 31.1034768) × rate. Diamonds and other stones
   are not gold: their weight (1 carat = 0.2 g) can be taken off first. The price is the same real feed as gold-price/. */
import { getPrices, meltValue, rates, money, when, whenHTML, day, OZ, AED_PEG, CURRENCIES } from "./gold-data.js";

const S = {
  en: {
    loading: "Fetching the live price…", na: "Unavailable", enter: "Enter the weight in grams.",
    fail: "The live gold price is unavailable right now, so no value is shown. The gold content above is still exact.",
    lastOk: (t) => ` Last successful update in this session: ${t}.`,
    spot: (p, t) => `Spot gold ${p} per troy ounce, updated ${t}.`, fx: (d) => `ECB rates of ${d}; AED at the ${AED_PEG} peg.`, fxna: "ECB rates unavailable: ILS and EUR hidden.",
    pure: (g) => `${g} g of fine gold`, badFine: "Enter a fineness between 1 and 1000.", stonesOver: "The stones weigh as much as the piece: check the figures.",
    net: (g) => `Net metal: ${g} g`,
  },
  he: {
    loading: "טוענים את המחיר העדכני…", na: "לא זמין", enter: "הזינו את המשקל בגרמים.",
    fail: "מחיר הזהב העדכני אינו זמין כרגע, ולכן לא מוצג שווי. תכולת הזהב שלמעלה עדיין מדויקת.",
    lastOk: (t) => ` העדכון המוצלח האחרון בביקור הזה: ${t}.`,
    spot: (p, t) => `מחיר ספוט ${p} לאונקיית טרוי, עודכן ${t}.`, fx: (d) => `שערי הבנק המרכזי האירופי מ־${d}; דירהם לפי ההצמדה (${AED_PEG}).`, fxna: "שערי החליפין אינם זמינים: שקל ואירו מוסתרים.",
    pure: (g) => `${g} גרם זהב טהור`, badFine: "הזינו טוהר בין 1 ל־1000.", stonesOver: "משקל האבנים שווה למשקל התכשיט או גדול ממנו: בדקו את הנתונים.",
    net: (g) => `משקל מתכת נטו: ${g} גרם`,
  },
};
const LOC = { en: "en-GB", he: "he-IL" };
const num = (v, lang, d = 3) => new Intl.NumberFormat(LOC[lang], { maximumFractionDigits: d, minimumFractionDigits: 0 }).format(v);
const parse = (v) => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : NaN; };

export function compute(grams, stonesCt, fineness) {
  const net = grams - (stonesCt > 0 ? stonesCt * 0.2 : 0);
  return { net, pure: net * fineness / 1000 };
}

export function mountCalc(el, lang) {
  const s = S[lang], offs = [];
  const on = (n, ev, fn) => { n.addEventListener(ev, fn); offs.push(() => n.removeEventListener(ev, fn)); };
  const q = (x) => el.querySelector(x), qa = (x) => el.querySelectorAll(x);
  const wIn = q("[data-w]"), cIn = q("[data-ct]"), fIn = q("[data-fine]");
  let fine = 750, data = null, dead = false, timer = 0, primary = lang === "he" ? "ILS" : "AED";
  try { const c = sessionStorage.getItem("silavu.gold.cur"); if (CURRENCIES.includes(c)) primary = c; } catch (e) {}

  function setKt(b) {
    qa("[data-kt]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const custom = b.dataset.kt === "c"; el.classList.toggle("custom", custom);
    if (custom) { const v = parse(fIn.value); fine = v > 0 && v <= 1000 ? v : NaN; fIn.focus(); }
    else { fine = +b.dataset.f; fIn.value = fine; }
    paint();
  }
  function paint() {
    const g = parse(wIn.value), ct = cIn ? parse(cIn.value) || 0 : 0;
    const okW = g > 0, okF = fine > 0 && fine <= 1000;
    const r = okW && okF ? compute(g, ct, fine) : null, bad = r && r.net <= 0;
    q("[data-net]").textContent = r && ct > 0 ? (bad ? s.stonesOver : s.net(num(r.net, lang))) : "";
    q("[data-pure]").textContent = r && !bad ? s.pure(num(r.pure, lang, 4)) : (!okW ? s.enter : !okF ? s.badFine : "");
    const R = rates(data);
    qa("[data-v]").forEach((n) => { const c = n.dataset.v;
      const v = r && !bad ? meltValue(data, r.net, fine, c) : null;
      n.innerHTML = !data ? "—" : v != null ? `<bdi>${money(v, c, lang)}</bdi>` : (data.gold && R[c] == null ? s.na : (data.gold ? "—" : s.na));
      n.closest("li").classList.toggle("on", c === primary);
    });
    /* the arithmetic, in the open */
    const f = q("[data-formula]");
    if (r && !bad && data && data.gold) {
      const usd = meltValue(data, r.net, fine, "USD");
      f.innerHTML = `<bdi dir="ltr">${num(r.net, "en", 3)} g × ${(fine / 1000).toFixed(4).replace(/0+$/, "").replace(/\.$/, "")} × ${money(data.gold.usdOz, "USD", "en")} ÷ ${OZ} = ${money(usd, "USD", "en")}</bdi>`;
    } else f.textContent = "";
    const st = q("[data-status]");
    if (!data) st.textContent = s.loading;
    else if (!data.gold) st.textContent = s.fail + (data.last ? s.lastOk(when(data.last, lang)) : "");
    else st.innerHTML = `${s.spot(`<bdi>${money(data.gold.usdOz, "USD", lang)}</bdi>`, whenHTML(data.gold.at, lang))} ${data.fx ? s.fx(day(data.fx.date, lang)) : s.fxna}`;
    el.dataset.state = !data ? "loading" : data.gold ? "live" : "down";
  }
  async function load(force) {
    try { data = await getPrices(force); } catch (e) { data = { gold: null, fx: null, fetchedAt: Date.now(), last: null }; }
    if (dead) return; paint(); clearTimeout(timer); if (!document.hidden) timer = setTimeout(() => load(false), 60000);
  }
  qa("[data-kt]").forEach((b) => on(b, "click", () => setKt(b)));
  on(fIn, "input", () => { const b = q('[data-kt="c"]'); if (b.getAttribute("aria-pressed") !== "true") { qa("[data-kt]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); el.classList.add("custom"); } const v = parse(fIn.value); fine = v > 0 && v <= 1000 ? v : NaN; paint(); });
  on(wIn, "input", paint); if (cIn) on(cIn, "input", paint);
  qa("[data-pick]").forEach((b) => on(b, "click", () => { primary = b.dataset.pick; try { sessionStorage.setItem("silavu.gold.cur", primary); } catch (e) {} qa("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); paint(); }));
  qa("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.pick === primary)));
  on(document, "visibilitychange", () => { if (document.hidden) clearTimeout(timer); else load(false); });
  const pre = q('[data-kt][aria-pressed="true"]'); if (pre) { fine = pre.dataset.kt === "c" ? parse(fIn.value) : +pre.dataset.f; }
  paint(); load(false);
  return () => { dead = true; clearTimeout(timer); offs.forEach((f) => f()); };
}
