/* The jewellery guide at /guide/ (the house, 17 Dec 2026: "prepare the existing jewellery guide under /guide/ with
   clean permanent URLs and relevant internal links"). The same pages as /guide02/ (src/guide02, unchanged), written a
   second time with:
   - the permanent addresses: canonical, hreflang, breadcrumbs and structured data name https://silavu.com/guide/…;
   - one house: every "Organization SILAVU" in the guide's data points at the site's own entity (seo69 ORG_ID);
   - Hebrew pages that lead to the Hebrew site (/test69/he/…), and "Design your bracelet" to the designer's page;
   - on the pages where it helps, the house's own pieces that the page is about (ring sizes → the rings, a sapphire
     → BLUSH, a baguette → CADENCE and PROMISE, …), as plain links with their photographs.
   Kept out of search (noindex) like every preview; ROBOTS decides at production. */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { HOME, slug, shownPieces } from "./routes69.mjs";
import { CANON, ROBOTS, ORG_ID } from "./seo69.mjs";

const REL = {
  "ring-size/": ["ring", "promise", "blush"], "ring-size/printable/": ["ring", "promise", "blush"], "ring-resizing/": ["ring", "promise", "blush"],
  "bracelet-size/": ["designer", "cadence", "knot"],
  "diamonds/": ["designer", "cadence", "ring"], "diamonds/carat-size/": ["designer", "cadence"], "diamonds/compare/": ["designer", "cadence"],
  "diamonds/find-your-diamond/": ["designer", "cadence"], "diamonds/4cs/": ["designer", "ring", "aura"],
  "diamonds/round/": ["designer", "ring", "aura"], "diamonds/baguette/": ["cadence", "promise", "designer"],
  "diamonds/oval/": ["designer"], "diamonds/emerald-cut/": ["designer"], "diamonds/cushion/": ["designer"], "diamonds/princess/": ["designer"],
  "diamonds/marquise/": ["designer"], "diamonds/pear/": ["designer"], "diamonds/radiant/": ["blush", "designer"],
  "gemstones/sapphire/": ["blush"], "gold/": ["knot", "promise", "blush"], "gold-calculator/": ["knot", "promise", "blush"],
  "jewellery-care/": ["ring", "pave", "aura"],
};

export async function guide69({ root, outDir, PIECES }) {
  const { buildAs } = await import(pathToFileURL(path.join(root, "src/guide02/build.mjs")).href);
  const out = path.join(outDir, "guide");
  /* the guide's own scripts and styles, as /guide02/ has them */
  for (const d of ["assets", "js"]) fs.cpSync(path.join(root, "public/guide02", d), path.join(out, d), { recursive: true });
  const shown = shownPieces(PIECES), byId = Object.fromEntries(shown.map(p => [p.id, p]));
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  /* the house's entity, and the house at the head of every breadcrumb (SILAVU › The Guide › …) */
  const fixLd = (j, he) => { const walk = o => { if (Array.isArray(o)) return o.map(walk); if (o && typeof o === "object") {
      if (o["@type"] === "Organization" && o.name === "SILAVU") return { "@type": "Organization", "@id": ORG_ID, "name": "SILAVU" };
      if (o["@type"] === "BreadcrumbList" && Array.isArray(o.itemListElement)) o.itemListElement = [{ "@type": "ListItem", "position": 1, "name": "SILAVU", "item": CANON + (he ? "/he/" : "/") }]
        .concat(o.itemListElement.map((e, i) => Object.assign({}, e, { position: i + 2 })));
      for (const k of Object.keys(o)) o[k] = walk(o[k]); } return o; }; return walk(j); };
  const post = (html, p) => {
    const he = p.lang === "he", depth = p.path.split("/").filter(Boolean).length, site = ("../".repeat(depth) || "./") + "../";
    const H = HOME + (he ? "he/" : "");
    let h = html
      .replace(/<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${ROBOTS}">`)
      .replace(/https:\/\/jonicoderx\.github\.io\/isracard\/guide02\//g, CANON + "/guide/")
      .replace(/https:\/\/jonicoderx\.github\.io\/isracard\//g, CANON + "/")
      /* the house's pages in the reader's language; "Design your bracelet" opens the designer's own page */
      .replace(/(href=")((?:\.\/)?(?:\.\.\/)+)test69\/#build"/g, `$1$2${H}design-your-tennis-bracelet/"`)
      .replace(/(href=")((?:\.\/)?(?:\.\.\/)+)test69\/(?!he\/)/g, `$1$2${H}`)
      .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, b) => { try { return a + JSON.stringify(fixLd(JSON.parse(j), he)).replace(/</g, "\\u003c") + b; } catch (e) { return m; } });
    const key = he ? p.path.replace(/^he\//, "") : p.path, rel = REL[key];
    if (rel) {
      const item = id => {
        if (id === "designer") return `<li><a href="${site}${H}design-your-tennis-bracelet/"><img src="${site}img/cadence-macro-640.jpg" alt="" width="640" height="640" loading="lazy" decoding="async"><span>${he ? "עצבו צמיד טניס" : "Design your tennis bracelet"}</span></a></li>`;
        const x = byId[id]; if (!x) return "";
        const s = x.shots.find(t => /-worn$/.test(t.img)) || x.shots[0];
        const name = he ? (x.plainHe || x.plain) : x.plain || String(x.name.en).replace(/<[^>]+>/g, "");
        return `<li><a href="${site}${H}jewellery/${slug(id)}/"><img src="${site}img/${s.img}-640.jpg" alt="${esc(he ? s.alt.he || s.alt.en : s.alt.en)}" width="640" height="640" loading="lazy" decoding="async"><span>${esc(name)}</span></a></li>`;
      };
      const block = `<aside class="g69rel" aria-labelledby="g69relh"><h2 id="g69relh">${he ? "מהבית של SILAVU" : "From the house"}</h2><ul>${rel.map(item).join("")}</ul></aside>
<style>.g69rel{max-width:1080px;margin:clamp(48px,7vw,96px) auto 0;padding:0 clamp(16px,4vw,40px);text-align:center}.g69rel h2{margin:0 0 20px;font:400 .66rem/1 Jost,sans-serif;letter-spacing:.34em;text-transform:uppercase;color:#cdb68a}html[dir=rtl] .g69rel h2{letter-spacing:.04em;font-size:.85rem}.g69rel ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(12px,2vw,24px)}.g69rel li{width:min(220px,42vw)}.g69rel a{display:grid;gap:10px;color:inherit;text-decoration:none}.g69rel img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:4px;background:#0b0b0b}.g69rel span{font-size:.78rem;letter-spacing:.06em}.g69rel a:hover span,.g69rel a:focus-visible span{text-decoration:underline;text-underline-offset:4px}</style>`;
      h = h.replace("\n</main>", "\n" + block + "\n</main>");
    }
    return h;
  };
  return buildAs({ out, origin: CANON + "/guide/", post, name: "guide (test69)" });
}
