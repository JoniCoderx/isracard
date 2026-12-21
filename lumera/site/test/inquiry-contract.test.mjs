// The inquiry form of the test73 pages against the house backend's real
// contract. The pages are built the way the Pages workflow builds them (with
// the backend address), opened in a real browser, and every request to the
// backend is answered inside this process by the backend's own code: the
// enquiry function (supabase/functions/enquiry/handler.ts) in front of a
// local test database built from the real migrations. Nothing leaves the
// machine, and nothing is submitted to the house.
//
//   cd lumera/backend && npm install          (once, for the database client)
//   a local Postgres on /tmp:54329            (as for the backend's own tests)
//   node --experimental-strip-types --no-warnings --test --test-concurrency=1 lumera/site/test/inquiry-contract.test.mjs
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const SITE = new URL("..", import.meta.url).pathname, BACKEND = path.resolve(SITE, "../backend") + "/";
const pg = createRequire(BACKEND + "package.json")("pg");
let chromium;
try { chromium = createRequire(new URL("../../../package.json", import.meta.url))("playwright-core").chromium; }
catch (e) { chromium = createRequire(import.meta.url)("playwright").chromium; }

const F = BACKEND + "supabase/functions/";
const { handler } = await import(F + "enquiry/handler.ts");
const { powOk } = await import(F + "_shared/guard.ts");

const FN = "https://fn.silavu.test/functions/v1";
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "silavu-inq-")), DIST = path.join(TMP, "dist"), PAGE = SITE + "silavu-page.test-inq-" + process.pid + ".html";
const db = new pg.Client({ host: process.env.PGHOST || "/tmp", port: +(process.env.PGPORT || 54329), user: "postgres", database: "silavu_test" });
let server, base, origin, browser, env, outside = [], ipN = 0;

/* the backend's own dependencies: the database is real, the network is not there */
const deps = {
  env: (k) => env[k],
  fetch: async (u) => { outside.push(String(u)); return new Response("{}", { status: 200 }); },
  rpc: async (fn, args) => {
    const ks = Object.keys(args), v = (x) => x !== null && typeof x === "object" ? JSON.stringify(x) : x;
    await db.query("begin");
    try { await db.query("set local role service_role"); const r = await db.query(`select public.${fn}(${ks.map((k, i) => `${k} => $${i + 1}`).join(", ")}) as r`, Object.values(args).map(v)); await db.query("commit"); return r.rows[0].r; }
    catch (e) { await db.query("rollback"); throw e; }
  }
};

before(async () => {
  execFileSync("bash", [BACKEND + "test/reset.sh"], { stdio: "pipe" });
  await db.connect();
  const benv = { ...process.env, SILAVU_FUNCTIONS_URL: FN, SILAVU_PAGE_OUT: PAGE, SILAVU_RELEASE: path.join(TMP, "none.json") };
  execFileSync("node", ["build.mjs"], { cwd: SITE + "src", env: benv, stdio: "pipe" });
  const log = execFileSync("node", ["gen-static.mjs", PAGE, DIST, "http://127.0.0.1/"], { cwd: SITE, env: benv, stdio: "pipe" }).toString();
  assert.ok(!/test73 pages skipped/.test(log), "the test73 pages were built");
  fs.cpSync(SITE + "public", DIST, { recursive: true });
  server = http.createServer((q, s) => {
    let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html";
    const f = path.join(DIST, p);
    if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); return s.end(); }
    const t = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2" }[path.extname(f)] || "application/octet-stream";
    s.writeHead(200, { "content-type": t }); fs.createReadStream(f).pipe(s);
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  origin = `http://127.0.0.1:${server.address().port}`; base = origin + "/test73/";
  env = { ALLOWED_ORIGINS: origin, RATE_SALT: "test" };
  browser = await chromium.launch({ ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}), args: ["--no-sandbox", "--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
});
after(async () => { await browser?.close(); server?.close(); await db.end().catch(() => {}); fs.rmSync(PAGE, { force: true }); fs.rmSync(TMP, { recursive: true, force: true }); });

/* A visitor. `reply` decides who answers the backend address: "real" is the
   backend's own code; anything else is a refusal or a fault made up here. */
async function visitor({ lang = "en" } = {}) {
  const he = lang === "he";
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  await ctx.addInitScript(() => { try { localStorage.setItem("silavu-seen", "1"); localStorage.setItem("silavu-staff", "1"); } catch (e) {} });
  const v = { ctx, he, lang, sent: [], answers: [], reply: "real", ip: "203.0.113." + (++ipN), errs: [], stray: [] };
  await ctx.route("**/*", async (route) => {
    const rq = route.request(), u = rq.url();
    if (u.startsWith(origin + "/")) return route.continue();
    if (u !== FN + "/enquiry") { if (rq.method() === "POST") v.stray.push(u); return route.abort(); }
    const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST, OPTIONS" };
    if (rq.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
    const text = rq.postData(); let body = null; try { body = JSON.parse(text); } catch (e) {}
    v.sent.push(body);
    if (v.reply === "offline") { v.answers.push({ status: 0 }); return route.abort("failed"); }
    if (v.reply !== "real") { v.answers.push({ status: v.reply.status, body: v.reply.body }); return route.fulfill({ status: v.reply.status, headers: cors, contentType: v.reply.type || "application/json", body: typeof v.reply.body === "string" ? v.reply.body : JSON.stringify(v.reply.body) }); }
    const h = await rq.allHeaders();
    const res = await handler(new Request(u, { method: "POST", headers: { "content-type": "application/json", origin: v.origin || h.origin || origin, "x-forwarded-for": v.ip, "user-agent": h["user-agent"] || "" }, body: text }), deps);
    const out = await res.text(); let j = null; try { j = JSON.parse(out); } catch (e) {}
    v.answers.push({ status: res.status, body: j });
    return route.fulfill({ status: res.status, headers: cors, contentType: "application/json", body: out });
  });
  v.page = await ctx.newPage();
  v.page.on("pageerror", (e) => v.errs.push(e.message.slice(0, 120)));
  return v;
}
const pre = (v) => v.lang === "en" ? "" : v.lang + "/";
const U = (v, p) => base + pre(v) + p;
const go = async (v, p) => { await v.page.goto(U(v, p), { waitUntil: "load" }); await v.page.waitForTimeout(1200); };
const follow = async (v, sel, txt) => {
  await Promise.all([v.page.waitForNavigation({ waitUntil: "load" }), v.page.evaluate(([s, t]) => {
    const all = [...document.querySelectorAll(s)].filter(a => !t || new RegExp(t).test(a.textContent));
    (all.find(x => x.getBoundingClientRect().height > 0) || all[0]).click();
  }, [sel, txt || ""])]);
  await v.page.waitForTimeout(1400);
};
const fill = (v, o) => v.page.evaluate((o) => { for (const id in o) { const e = document.getElementById(id); e.value = o[id]; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); } }, o);
const WHO = { fName: "Preview Test", fContact: "preview@example.invalid" };
/* press Send and wait until the form has dealt with the answer */
async function send(v) {
  const n = v.answers.length;
  await v.page.evaluate(() => document.getElementById("csend").click());
  await v.page.waitForFunction(() => { const b = document.getElementById("csend"); return !b.disabled && !b.hasAttribute("aria-busy"); }, null, { timeout: 30000 }).catch(() => {});
  for (let i = 0; i < 100 && v.answers.length === n; i++) await v.page.waitForTimeout(100);
  await v.page.waitForTimeout(500);
  return { payload: v.sent[v.sent.length - 1], answer: v.answers.length > n ? v.answers[v.answers.length - 1] : null, state: await state(v) };
}
const state = (v) => v.page.evaluate(() => {
  const q = (s) => document.querySelector(s), vis = (e) => !!e && !e.hidden && getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden" && e.getBoundingClientRect().height > 0;
  const f = q("#cform"), b = q("#csend");
  return { delivered: f.classList.contains("delivered"), sentClass: f.classList.contains("sent"), thanksShown: vis(q("#cthanks")), thanksText: vis(q("#cthanks")) ? q("#cthanks").textContent.replace(/\s+/g, " ").trim() : "",
    err: vis(q("#cerr")) ? q("#cerr").textContent.trim() : "", errLink: (q("#cerr a") || {}).href || "", contactInvalid: q("#fContact").getAttribute("aria-invalid") === "true", nameInvalid: q("#fName").getAttribute("aria-invalid") === "true",
    fieldErr: [...document.querySelectorAll("#cform .ferr, #cform [role=alert]")].filter(vis).map(e => e.textContent.trim()).filter(Boolean).join(" | "),
    name: q("#fName").value, contact: q("#fContact").value, city: (q("#fCity") || {}).value || "", msg: q("#fMsg").value,
    chip: ((document.querySelector("#enquire .want .chip.on") || {}).textContent || "").trim(), box: vis(q("#csel")) ? (q("#cselAct").textContent + " | " + q("#cselTxt").textContent).trim() : "",
    button: !b.disabled && !b.hasAttribute("aria-busy"), lang: document.documentElement.lang };
});
const row = async (id) => (await db.query("select * from public.enquiries where id = $1", [id])).rows[0];
const count = async () => +(await db.query("select count(*) n from public.enquiries")).rows[0].n;

/* the journeys, as a visitor takes them */
const openBuilder = async (v) => {
  const p = v.page;
  await p.evaluate(() => document.getElementById("build").scrollIntoView());
  await p.waitForFunction(() => (window.__d21 && window.__d21.st) || window.__d21f, null, { timeout: 40000 });
  await p.evaluate(() => { document.getElementById("d21-cut-oval").click(); document.getElementById("d21-metal-rose").click(); });
  await p.waitForTimeout(600);
  await p.evaluate(() => { const x = [...document.querySelectorAll("#build button")]; const b = x.find(e => /^3\.5/.test(e.textContent.trim())); if (b) b.click(); const w = x.find(e => /^18(\s|$)/.test(e.textContent.trim())); if (w) w.click(); });
  await p.waitForTimeout(1200);
  await p.evaluate(() => document.getElementById("d21-enq").click());
  await p.waitForTimeout(1600);
};
const openVow = async (v) => {
  const p = v.page;
  await p.evaluate(() => { const s = document.getElementById("pan54"); s.scrollIntoView(); scrollTo(0, s.offsetTop + s.offsetHeight - innerHeight); });
  await p.waitForTimeout(2500);
  await p.evaluate(() => { if (window.__vow73) window.__vow73.toggle(); });
  await p.waitForTimeout(900);
  await p.evaluate(() => document.querySelector(".vow73go").click());
  await p.waitForTimeout(1600);
};
const JOURNEYS = {
  product: { run: async (v) => { await go(v, "jewellery/icon-diamond-ring/"); await follow(v, 'a[href*="for=piece"]'); },
    saved: (r, v) => { assert.equal(r.product_ref, "SLV·R·001"); assert.match(r.spec_text, /^Product inquiry · (SILAVU ICON Ring|טבעת SILAVU ICON|خاتم SILAVU ICON) · SLV·R·001/); assert.match(r.spec_text, /Collection: ICON/); assert.match(r.spec_text, /jewellery\/icon-diamond-ring\//); assert.equal(r.page, "/test73/" + pre(v) + "jewellery/icon-diamond-ring/"); assert.ok(!/viewing/i.test(r.spec_text), "not labelled a viewing"); } },
  viewing: { run: async (v) => { await go(v, "jewellery/icon-diamond-ring/"); await follow(v, 'a[href*="for=viewing"]', v.he ? "פגישה" : v.lang === "ar" ? "معاينة" : "private viewing"); },
    saved: (r, v) => { assert.equal(r.product_ref, "SLV·R·001"); assert.match(r.spec_text, /^Private viewing of a product · (SILAVU ICON Ring|טבעת SILAVU ICON|خاتم SILAVU ICON) · SLV·R·001/); assert.match(r.spec_text, /Collection: ICON/); assert.equal(r.page, "/test73/" + pre(v) + "jewellery/icon-diamond-ring/"); assert.equal(r.want, "Private viewing"); /* the subject is a fixed word for the house, in either language */ } },
  vow: { run: async (v) => { await go(v, ""); await openVow(v); },
    saved: (r) => { assert.match(r.spec_text, /^Product inquiry · VOW/); assert.match(r.spec_text, /Collection: Bridal/); assert.equal(r.product_ref, null); } },
  builder: { run: async (v) => { await go(v, ""); await openBuilder(v); },
    saved: (r) => { assert.match(r.spec_text, /^Bracelet design inquiry/); assert.match(r.spec_text, /Shape: oval/); assert.match(r.spec_text, /3\.5 mm/); assert.match(r.spec_text, /Metal: rose/); assert.match(r.spec_text, /Wrist: 18 cm/); assert.match(r.message, /3\.5/); assert.match(r.message, /18/); assert.equal(r.product_ref, null); } },
  general: { run: async (v) => { await go(v, "jewellery/icon-diamond-ring/"); await follow(v, 'a[href*="for=general"]'); },
    saved: (r) => { assert.match(r.spec_text, /^General inquiry/); assert.ok(!/ICON|SLV/.test(r.spec_text + r.want + r.message), "no product invented"); assert.equal(r.product_ref, null); } }
};
/* what the backend reads from the body; any other key is dropped unseen, so the page must not rely on one */
const KNOWN = ["idem", "pow", "website", "name", "contact", "email", "phone", "city", "channel", "want", "product", "ref", "spec", "selection", "message", "lang", "page", "utm", "reply", "consent_marketing"];

for (const lang of ["en", "he", "ar"]) for (const [name, J] of Object.entries(JOURNEYS)) {
  test(`${lang} · ${name}: the backend accepts and saves what the page sends`, async () => {
    const v = await visitor({ lang }), before = await count();
    try {
      await J.run(v);
      await fill(v, WHO);
      const { payload, answer, state: s } = await send(v);
      assert.ok(payload, "the page sent to the backend address");
      assert.deepEqual(Object.keys(payload).filter(k => !KNOWN.includes(k)), [], "only keys the backend reads");
      assert.ok(!("product" in payload), "no catalogue key is claimed (the backend refuses one it does not know)");
      assert.ok(await powOk(payload.idem, payload.pow), "the proof of work is the backend's own");
      assert.equal(answer.status, 200, "accepted: " + JSON.stringify(answer.body));
      assert.equal(answer.body.ok, true); assert.match(answer.body.ref, /\S/);
      assert.ok(s.delivered && s.thanksShown, "the thank-you is shown");
      assert.ok(s.thanksText.includes(answer.body.ref), "with the saved reference");
      assert.equal(await count(), before + 1, "saved once");
      const r = await row(answer.body.id);
      assert.equal(r.name, "Preview Test"); assert.equal(r.email, "preview@example.invalid"); assert.equal(r.lang, lang); assert.equal(r.product_key, null); assert.equal(r.spec, null);
      J.saved(r, v);
      assert.deepEqual(v.errs, [], "no script errors"); assert.deepEqual(v.stray, [], "nothing sent anywhere else");
    } finally { await v.ctx.close(); }
  });
}

const REFUSALS = {
  "400 contact refused": { status: 400, body: { error: "invalid", message: "Some details need another look.", fields: ["email"] } },
  "400 name refused": { status: 400, body: { error: "invalid", fields: ["name"] } },
  "400 proof of work refused": { status: 400, body: { error: "invalid", message: "Please reload the page and send again.", fields: ["pow"] } },
  "400 product refused": { status: 400, body: { error: "invalid", fields: ["product"] } },
  "400 unreadable": { status: 400, body: { error: "invalid", message: "The enquiry could not be read." } },
  "403 origin": { status: 403, body: { error: "origin" } },
  "405 method": { status: 405, body: { error: "method" } },
  "413 too large": { status: 413, body: { error: "too_large" } },
  "429 rate limited": { status: 429, body: { error: "rate_limited" } },
  "500 server": { status: 500, body: { error: "server" } },
  "503 not json": { status: 503, body: "<html>Service Unavailable</html>", type: "text/html" },
  "200 but ok is false": { status: 200, body: { ok: false } },
  "200 without a reference": { status: 200, body: { ok: true, id: "x" } },
  "200 with an error body": { status: 200, body: { error: "invalid", fields: ["email"] } },
  "200 not json": { status: 200, body: "OK", type: "text/plain" },
  "the network fails": "offline"
};
const TYPED_EN = { fName: "Dana Levi", fContact: "dana@example.invalid", fCity: "Tel Aviv", fMsg: "My own words about an anniversary.\nSecond line." }, TYPED = TYPED_EN;
/* an Arabic inquiry, as a client in the Gulf would write it: it must arrive and be stored letter for letter */
const TYPED_AR = { fName: "نورة آل مكتوم", fContact: "noura@example.invalid", fCity: "دبي", fMsg: "أرغب في معاينة خاصة لخاتم ICON بمناسبة ذكرى زواجنا.\nالسطر الثاني: مقاس ٥٢ — «هدية»." };

for (const lang of ["en", "he", "ar"]) {
  const TYPED = lang === "ar" ? TYPED_AR : TYPED_EN;
  test(`${lang} · a refused or failed request never shows success, and keeps what the customer wrote`, async () => {
    const v = await visitor({ lang }), before = await count();
    try {
      await JOURNEYS.product.run(v);
      await fill(v, TYPED);
      const start = await state(v);
      assert.match(start.box, /ICON/, "the piece is selected");
      let idem = null;
      for (const [label, reply] of Object.entries(REFUSALS)) {
        v.reply = reply;
        const { payload, state: s } = await send(v);
        assert.ok(payload, label + ": a request was made");
        assert.equal(s.delivered, false, label + ": not marked delivered");
        assert.equal(s.thanksShown, false, label + ": no thank-you on screen");
        assert.ok(s.err || s.contactInvalid || s.nameInvalid, label + ": the customer is told it was not sent");
        assert.deepEqual([s.name, s.contact, s.city, s.msg], [TYPED.fName, TYPED.fContact, TYPED.fCity, TYPED.fMsg], label + ": the customer's words are kept");
        assert.equal(s.box, start.box, label + ": the chosen piece is kept"); assert.equal(s.chip, start.chip, label + ": the chosen subject is kept");
        assert.ok(s.button, label + ": Send can be pressed again");
        if (lang !== "en" && s.err) assert.ok(!/[A-Za-z]{4,}/.test(s.err.replace(/SILAVU/g, "")), label + ": the notice is in the page's language: " + s.err);
        if (idem) assert.equal(payload.idem, idem, label + ": a retry carries the same key"); idem = payload.idem;
      }
      /* the same holds across a reload of the page */
      await v.page.reload({ waitUntil: "load" }); await v.page.waitForTimeout(1500);
      const re = await state(v);
      assert.deepEqual([re.name, re.contact, re.msg], [TYPED.fName, TYPED.fContact, TYPED.fMsg], "kept across a reload");
      assert.equal(re.box, start.box, "the chosen piece is kept across a reload");
      assert.equal(await count(), before, "nothing was saved by the refusals");
      /* then the backend answers: one record, and only now the thank-you */
      v.reply = "real";
      const ok = await send(v);
      assert.equal(ok.answer.status, 200, JSON.stringify(ok.answer.body));
      assert.ok(ok.state.delivered && ok.state.thanksShown && ok.state.thanksText.includes(ok.answer.body.ref));
      assert.equal(await count(), before + 1);
      const r = await row(ok.answer.body.id);
      assert.equal(r.name, TYPED.fName); assert.equal(r.city, TYPED.fCity); assert.ok(r.message.includes(TYPED.fMsg.split("\n")[0]) && r.message.includes(TYPED.fMsg.split("\n")[1]), "the message is stored as written: " + r.message); assert.equal(r.lang, lang); assert.equal(r.product_ref, "SLV·R·001");
      assert.deepEqual(v.errs, []);
    } finally { await v.ctx.close(); }
  });
}

test("the backend's own refusals (not made up here) never show success", async () => {
  /* an address the backend does not allow */
  let v = await visitor(); const before = await count();
  try {
    await JOURNEYS.product.run(v); await fill(v, TYPED);
    v.origin = "https://elsewhere.example";
    let r = await send(v);
    assert.equal(r.answer.status, 403); assert.equal(r.state.delivered, false); assert.equal(r.state.thanksShown, false); assert.ok(r.state.err); assert.equal(r.state.msg, TYPED.fMsg);
    /* too many from one place: the sixth within ten minutes */
    v.origin = null;
    for (let i = 0; i < 5; i++) await deps.rpc("svc_rate_hit", { p_bucket: "enq10m:" + await sha(env.RATE_SALT + "|" + v.ip), p_limit: 5, p_window: 600 });
    r = await send(v);
    assert.equal(r.answer.status, 429); assert.equal(r.answer.body.error, "rate_limited");
    assert.equal(r.state.delivered, false); assert.equal(r.state.thanksShown, false); assert.ok(r.state.err, "told to try later");
    assert.deepEqual([r.state.name, r.state.contact, r.state.msg], [TYPED.fName, TYPED.fContact, TYPED.fMsg]);
    assert.equal(await count(), before);
  } finally { await v.ctx.close(); }
});

test("the contract itself: what the backend refuses, so the page must never send it", async () => {
  const solve = async (idem) => { for (let n = 0; ; n++) if (await powOk(idem, String(n))) return String(n); };
  const post = async (body, ip) => { if (body.idem && body.pow === undefined) body.pow = await solve(body.idem); const r = await handler(new Request(FN + "/enquiry", { method: "POST", headers: { "content-type": "application/json", origin, "x-forwarded-for": ip }, body: JSON.stringify(body) }), deps); return { status: r.status, body: await r.json() }; };
  const good = () => ({ idem: crypto.randomUUID(), name: "Preview Test", contact: "preview@example.invalid", email: "preview@example.invalid", lang: "en", want: "A piece from the collection", selection: "Product inquiry · SILAVU ICON Ring", ref: "SLV·R·001", page: "/test73/jewellery/icon-diamond-ring/", channel: "email", website: "" });
  assert.equal((await post(good(), "198.51.100.1")).status, 200);
  /* the regression of edeb95c: a product name in the catalogue-key field */
  const named = await post({ ...good(), product: "SILAVU ICON Ring" }, "198.51.100.2");
  assert.equal(named.status, 400); assert.deepEqual(named.body.fields, ["product"]);
  const nopow = await post({ ...good(), pow: "" }, "198.51.100.3"); assert.equal(nopow.status, 400); assert.deepEqual(nopow.body.fields, ["pow"]);
  const lang = await post({ ...good(), lang: "xx" }, "198.51.100.4"); assert.equal(lang.status, 400);
  const mail = await post({ ...good(), contact: "nope@", email: "nope@" }, "198.51.100.5"); assert.equal(mail.status, 400);
  const noname = await post({ ...good(), name: "" }, "198.51.100.6"); assert.equal(noname.status, 400);
  assert.deepEqual(outside.filter(u => !/^https:\/\/api\.resend\.com|^https:\/\/api\.telegram\.org/.test(u)), [], "the backend reached nowhere unexpected");
});

async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join(""); }
