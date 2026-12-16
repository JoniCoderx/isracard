/* SILAVU Guide — gold-price/: the live board. Spot gold (gold-api.com, USD per troy ounce) × ECB reference rates
   (Frankfurter) and the AED peg; per gram and per troy ounce in USD, ILS, EUR and AED, and per gram by carat.
   Every figure on it is computed from a real answer of those sources; if one fails, its figures say "unavailable". */
import { getPrices, rates, money, when, day, OZ, AED_PEG, CURRENCIES } from "./gold-data.js";

const KT = [[24, 999], [22, 916], [21, 875], [18, 750], [14, 585], [9, 375]];
const S = {
  en: {
    loading: "Fetching the live price…", live: "Live", na: "Unavailable",
    fail: "The live gold price is unavailable right now. No figures are shown rather than old or estimated ones.",
    lastOk: (t) => `Last successful update in this session: ${t}.`, fxFail: "Exchange rates are unavailable: ILS and EUR figures are hidden; USD and AED (at the peg) are shown.",
    spot: (t) => `Spot gold updated ${t}`, fx: (d) => `ECB reference rates of ${d}`, peg: `AED at the official peg of ${AED_PEG} per US dollar`,
    checked: (t) => `checked ${t}`,
  },
  he: {
    loading: "טוענים את המחיר העדכני…", live: "עדכני", na: "לא זמין",
    fail: "מחיר הזהב העדכני אינו זמין כרגע. במקום להציג נתונים ישנים או משוערים, לא מוצגים נתונים כלל.",
    lastOk: (t) => `העדכון המוצלח האחרון בביקור הזה: ${t}.`, fxFail: "שערי החליפין אינם זמינים: הסכומים בשקלים ובאירו מוסתרים; דולר ודירהם (לפי ההצמדה) מוצגים.",
    spot: (t) => `מחיר הספוט עודכן ${t}`, fx: (d) => `שערי הייחוס של הבנק המרכזי האירופי מ־${d}`, peg: `דירהם לפי שער ההצמדה הרשמי, ${AED_PEG} לדולר`,
    checked: (t) => `נבדק ${t}`,
  },
};

export function mountBoard(el, lang) {
  const s = S[lang], offs = [];
  const on = (n, ev, fn) => { n.addEventListener(ev, fn); offs.push(() => n.removeEventListener(ev, fn)); };
  let cur = lang === "he" ? "ILS" : "AED", data = null, timer = 0, dead = false;
  try { const c = sessionStorage.getItem("silavu.gold.cur"); if (CURRENCIES.includes(c)) cur = c; } catch (e) {}
  const q = (sel) => el.querySelector(sel), qa = (sel) => el.querySelectorAll(sel);
  const bdi = (t) => `<bdi>${t}</bdi>`;

  function paint() {
    const R = rates(data), ok = data && data.gold;
    el.dataset.state = !data ? "loading" : ok ? "live" : "down";
    el.dataset.cur = cur;
    qa("[data-cur]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cur === cur)));
    const g = (fine, c) => (ok && R[c] != null ? (data.gold.usdOz / OZ) * (fine / 1000) * R[c] : null);
    /* the headline: fine gold per gram and per ounce in the chosen currency */
    const g24 = g(1000, cur);
    q("[data-f=g]").innerHTML = ok ? bdi(R[cur] != null ? money(g24, cur, lang) : s.na) : (data ? s.na : "—");
    q("[data-f=oz]").innerHTML = ok && R[cur] != null ? bdi(money(data.gold.usdOz * R[cur], cur, lang)) : (data ? s.na : "—");
    /* the four currencies */
    qa("tr[data-c]").forEach((tr) => { const c = tr.dataset.c, has = ok && R[c] != null;
      tr.querySelector("[data-g]").innerHTML = has ? bdi(money(g(1000, c), c, lang)) : (data ? s.na : "—");
      tr.querySelector("[data-oz]").innerHTML = has ? bdi(money(data.gold.usdOz * R[c], c, lang)) : (data ? s.na : "—");
      tr.classList.toggle("on", c === cur); });
    /* by carat, per gram */
    qa("tr[data-kt]").forEach((tr) => { const f = +tr.dataset.f;
      tr.querySelectorAll("td[data-c]").forEach((td) => { const c = td.dataset.c, has = ok && R[c] != null; td.innerHTML = has ? bdi(money(g(f, c), c, lang)) : (data ? s.na : "—"); td.classList.toggle("on", c === cur); });
    });
    qa("th[data-c]").forEach((th) => th.classList.toggle("on", th.dataset.c === cur));
    /* the source line, always with the real times */
    const st = q("[data-status]"), src = q("[data-src]");
    if (!data) { st.textContent = s.loading; return; }
    if (!ok) { st.innerHTML = `<b>${s.na}</b> ${s.fail}${data.last ? " " + s.lastOk(when(data.last, lang)) : ""}`; src.hidden = true; return; }
    src.hidden = false;
    st.innerHTML = `<b>${s.live}</b> ${s.spot(`<time datetime="${new Date(data.gold.at).toISOString()}">${when(data.gold.at, lang)}</time>`)} · ${s.checked(when(data.fetchedAt, lang, { hour: "2-digit", minute: "2-digit", second: "2-digit" }))}${data.fx ? "" : `<br>${s.fxFail}`}`;
    q("[data-src-fx]").textContent = data.fx ? s.fx(day(data.fx.date, lang)) : s.na;
    el.dispatchEvent(new CustomEvent("gd:prices", { detail: data }));
  }
  async function load(force) {
    const btn = q("[data-refresh]"); if (btn) btn.disabled = true;
    try { data = await getPrices(force); } catch (e) { data = { gold: null, fx: null, fetchedAt: Date.now(), last: null }; }
    if (dead) return; if (btn) btn.disabled = false; paint(); schedule();
  }
  function schedule() { clearTimeout(timer); if (!document.hidden) timer = setTimeout(() => load(false), 60000); }
  qa("[data-cur]").forEach((b) => on(b, "click", () => { cur = b.dataset.cur; try { sessionStorage.setItem("silavu.gold.cur", cur); } catch (e) {} paint(); }));
  const rb = q("[data-refresh]"); if (rb) on(rb, "click", () => load(true));
  on(document, "visibilitychange", () => { if (document.hidden) clearTimeout(timer); else load(false); });
  paint(); load(false);
  return () => { dead = true; clearTimeout(timer); offs.forEach((f) => f()); };
}
export { KT };
