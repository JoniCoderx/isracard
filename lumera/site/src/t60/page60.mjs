import fs from "node:fs";
import path from "node:path";
/* /test60/ (experimental, 16 Dec 2026): /test59/ with the panther's eyes following the cursor on desktop (e60.js).
   Its own copy of the builder (public/d60). /test59/ untouched. */
export function preview60(outDir) {
  const base = path.join(outDir, "test59/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const R = [
    ['window.__route="test59/"', 'window.__route="test60/"'],
    ['src="d59/design21.js"', 'src="d60/design21.js"'],
    ['"d59/engine.js", "d59/ui.js", "d59/design21.js"', '"d60/engine.js", "d60/ui.js", "d60/design21.js"'],
    ["ctx.drawImage(LOOP.v, g.x, g.y, g.w, g.h); ctx.globalAlpha = 1; }", "ctx.drawImage(LOOP.v, g.x, g.y, g.w, g.h); ctx.globalAlpha = 1; if (la >= 1 && window.__eye60) { try { window.__eye60(ctx, LOOP.v, g); } catch (e) { window.__eye60 = null; } } }"],
    /* the loop retimed for an alert panther: the original 2s closure replaced by one 0.67s blink (0.33s closed), built only
       from consecutive frames of the take at their own speed; an open-eyed breath before it, so it comes about every 9s */
    ['v.src = "pan59/loop-"', 'v.src = "pan60/loop-"'],
  ];
  for (const [x, y] of R) { if (h.indexOf(x) < 0) { console.warn("test60: not found " + x); return; } h = h.split(x).join(y); }
  const marker = "/* /test55/ the panther film scrubbed by the scroll.";
  const at = h.indexOf(marker); if (at < 0) { console.warn("test60: no panther script"); return; }
  const open = h.lastIndexOf("<script>", at);
  h = h.slice(0, open) + "<script>\n" + fs.readFileSync(new URL("e60.js", import.meta.url), "utf8") + "\n</script>\n" + h.slice(open);
  h = h.replace(/<\/head>/, () => "<style>\n" + fs.readFileSync(new URL("b60.css", import.meta.url), "utf8") + "\n</style></head>");
  if (/d59\//.test(h)) console.warn("test60: d59 still referenced");
  const dir = path.join(outDir, "test60"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test60");
}
