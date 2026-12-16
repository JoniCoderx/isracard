/* SILAVU Guide, chapter 04: the live gold price, shared by gold-price/ and gold-calculator/.
   Sources (keyless, free, CORS-enabled, called straight from the reader's browser):
   - spot gold in US dollars per troy ounce: gold-api.com, GET https://api.gold-api.com/price/XAU
     (free real-time endpoint, no key; their FAQ asks clients to cache each answer ~30 s; commercial use permitted by their terms)
   - US dollar to euro and shekel: the European Central Bank's daily reference rates, served by Frankfurter
     GET https://api.frankfurter.dev/v2/providers/ECB/rates?base=USD&quotes=EUR,ILS   (v1 as a second route)
   - US dollar to dirham: the UAE dirham is pegged by the Central Bank of the UAE at 3.6725 AED per USD (the ECB publishes
     no AED rate), so the dirham figure is the dollar figure at the peg, and is labelled so.
   Nothing here ever invents a number: if a request fails the page says the price is unavailable; the time of the last
   successful fetch (this session) is shown only when there really was one. */
export const OZ = 31.1034768;            // grams in one troy ounce (exact by definition)
export const AED_PEG = 3.6725;           // AED per USD, CBUAE peg
export const CURRENCIES = ["USD", "ILS", "EUR", "AED"];
export const SRC = {
  gold: "https://api.gold-api.com/price/XAU",
  fx: "https://api.frankfurter.dev/v2/providers/ECB/rates?base=USD&quotes=EUR,ILS",
  fx1: "https://api.frankfurter.dev/v1/latest?base=USD&symbols=EUR,ILS",
};
const KEY = "silavu.gold.v1", LAST = "silavu.gold.last", TTL = 60 * 1000;

const ss = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
};

async function getJSON(url, ms = 9000) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
  try { const r = await fetch(url, { signal: ac.signal, cache: "no-store", credentials: "omit" }); if (!r.ok) throw new Error("HTTP " + r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
const sane = (v, lo, hi) => typeof v === "number" && isFinite(v) && v > lo && v < hi;

async function fetchGold() {
  const j = await getJSON(SRC.gold);
  if (!j || j.symbol !== "XAU" || (j.currency && j.currency !== "USD") || !sane(j.price, 100, 100000)) throw new Error("unexpected gold answer");
  const at = Date.parse(j.updatedAt); if (!isFinite(at)) throw new Error("no timestamp");
  return { usdOz: j.price, at, url: SRC.gold };
}
async function fetchFx() {
  try {
    const j = await getJSON(SRC.fx); const m = {}; let date = "";
    for (const r of Array.isArray(j) ? j : []) if (r && r.base === "USD" && sane(r.rate, 0.01, 100)) { m[r.quote] = r.rate; date = r.date || date; }
    if (!m.EUR || !m.ILS) throw new Error("fx v2 incomplete");
    return { EUR: m.EUR, ILS: m.ILS, date, url: SRC.fx };
  } catch (e) {
    const j = await getJSON(SRC.fx1); const r = j && j.rates;
    if (!r || !sane(r.EUR, 0.01, 100) || !sane(r.ILS, 0.01, 100)) throw new Error("fx v1 failed");
    return { EUR: r.EUR, ILS: r.ILS, date: j.date || "", url: SRC.fx1 };
  }
}

let inflight = null;
/* → { gold: {usdOz, at, url} | null, fx: {EUR, ILS, date, url} | null, fetchedAt, cached, last } */
export function getPrices(force = false) {
  const c = ss.get(KEY);
  /* a manual refresh still waits 15 s between real requests: the feed itself only moves every ~30 s */
  if (c && c.gold && Date.now() - c.fetchedAt < (force ? 15000 : TTL)) return Promise.resolve({ ...c, cached: true, last: ss.get(LAST) });
  if (inflight) return inflight;
  inflight = Promise.allSettled([fetchGold(), fetchFx()]).then(([g, f]) => {
    const out = { gold: g.status === "fulfilled" ? g.value : null, fx: f.status === "fulfilled" ? f.value : null, fetchedAt: Date.now(), cached: false };
    if (out.gold) { ss.set(KEY, { gold: out.gold, fx: out.fx, fetchedAt: out.fetchedAt }); ss.set(LAST, out.fetchedAt); }
    if (g.status === "rejected") console.warn("gold price unavailable:", g.reason && g.reason.message);
    if (f.status === "rejected") console.warn("exchange rates unavailable:", f.reason && f.reason.message);
    out.last = ss.get(LAST);
    return out;
  }).finally(() => { inflight = null; });
  return inflight;
}

/* the rate from USD to each currency, or null where it is not known */
export function rates(d) {
  return { USD: 1, AED: AED_PEG, EUR: d && d.fx ? d.fx.EUR : null, ILS: d && d.fx ? d.fx.ILS : null };
}
/* melt value of `grams` of metal at `fineness` (parts per thousand), in `cur`, or null */
export function meltValue(d, grams, fineness, cur) {
  if (!d || !d.gold) return null; const r = rates(d)[cur]; if (r == null) return null;
  return (grams * (fineness / 1000) * d.gold.usdOz / OZ) * r;
}

const LOC = { en: "en-GB", he: "he-IL" };
export function money(v, cur, lang, digits = 2) {
  if (v == null || !isFinite(v)) return "—";
  return new Intl.NumberFormat(LOC[lang] || "en-GB", { style: "currency", currency: cur, currencyDisplay: cur === "AED" ? "code" : "narrowSymbol", minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
}
export function when(ms, lang, opts) {
  return new Intl.DateTimeFormat(LOC[lang] || "en-GB", opts || { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" }).format(new Date(ms));
}
export function day(iso, lang) {
  const t = Date.parse(iso + "T12:00:00Z"); if (!isFinite(t)) return iso || "";
  return new Intl.DateTimeFormat(LOC[lang] || "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(t));
}
/* the same moment for innerHTML, the clock and its zone kept left-to-right inside Hebrew text */
export function whenHTML(ms, lang) {
  const d = new Date(ms), L = LOC[lang] || "en-GB";
  const date = new Intl.DateTimeFormat(L, { day: "numeric", month: "short", year: "numeric" }).format(d);
  const time = new Intl.DateTimeFormat(L, { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" }).format(d);
  return `<time datetime="${d.toISOString()}">${date}, <bdi dir="ltr">${time}</bdi></time>`;
}
