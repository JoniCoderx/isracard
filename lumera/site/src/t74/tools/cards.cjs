/* the picture a shared link shows in a message (public/p74/s/<piece>-<gold>.jpg, 1200 x 630): the piece worn, and beside it the piece itself.
   node cards.cjs <address of a built site> [part of] [parts] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const [,, base, k = 0, n = 1, only = ""] = process.argv, out = path.join(__dirname, "../../../public/p74/s");
const built = process.env.BUILT, dir = path.join(built, "test74/jewellery"), NAME = { w: "white", y: "yellow", r: "rose" };
(async () => {
  const slugs = fs.readdirSync(dir).filter(d => { try { return /<main class="rg"[^>]*data-p=/.test(fs.readFileSync(path.join(dir, d, "index.html"), "utf8")); } catch { return 0; } }).filter((d, i) => i % n == k && d.includes(only));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const s of slugs) {
    await p.goto(`${base}/test74/jewellery/${s}/`, { waitUntil: "load" });
    const kinds = await p.evaluate(() => document.querySelector(".rg").hasAttribute("data-s") ? ["", "plain-"] : [""]);
    for (const kd of kinds) for (const g of "wyr") {
      await p.evaluate(async ([g, kd]) => {
        document.documentElement.style.background = "#f6f6f6";
        const M = document.querySelector(".rg"), v = [...document.querySelectorAll(".gal .sl[data-v]")].map(e => e.dataset.v), P = M.dataset.p + kd, u = v => new URL(g74(P, g, v) + "-1254.webp", location.href).href;
        let c = document.getElementById("card"); if (c) c.remove(); c = document.createElement("div"); c.id = "card";
        c.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#f6f6f6;overflow:hidden;color:#111";
        const plain = v.find(x => x !== "worn" && x !== "signed");
        c.innerHTML = `<img src="${u("worn")}" style="position:absolute;left:0;top:0;width:600px;height:630px;object-fit:cover"><img src="${u(plain)}" style="position:absolute;left:640px;top:82px;width:520px;height:520px;object-fit:contain"><div style="position:absolute;left:600px;right:0;top:40px;display:flex;align-items:center;justify-content:center;gap:14px"><svg viewBox="0 0 875 1000" style="height:42px;width:auto;fill:#111;color:#111;stroke:none"><use href="#symb"/></svg><span style="font:300 27px/1 Jost;letter-spacing:.3em;margin-right:-.3em">SILAVU</span></div><div dir="ltr" style="position:absolute;left:600px;right:0;bottom:36px;text-align:center;font:300 25px/1.2 Jost;letter-spacing:.06em">${M.querySelector("h1").textContent}</div>`;
        document.body.append(c); await document.fonts.ready; await Promise.all([...c.querySelectorAll("img")].map(i => i.decode()));
      }, [g, kd]);
      await p.screenshot({ path: path.join(out, `${s}${kd ? "-plain" : ""}-${NAME[g]}.jpg`), type: "jpeg", quality: 84 });
    }
    console.log(s);
  }
  await b.close();
})().catch(e => { console.log(e.message); process.exit(1); });
