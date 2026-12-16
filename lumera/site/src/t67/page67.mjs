import fs from "node:fs";
import path from "node:path";
/* /test67/ (16 Dec 2026): /test66/ with the opening film asked for at once. It used to wait for the whole page to load
   (every image and script) and then for an idle moment, 7–10 s on a phone; now the right file (720p on a phone, 1080p,
   or 4K on a large screen on a fast line, exactly as before) is chosen and requested the moment the film's element
   exists. Saving data and 2G still get the still. The later loader sees a source and leaves it. /test66/ untouched. */
export function preview67(outDir) {
  const base = path.join(outDir, "test66/index.html");
  if (!fs.existsSync(base)) return;
  let h = fs.readFileSync(base, "utf8");
  const tag = h.match(/<video class="hv" id="herovid"[^>]*><\/video>/);
  if (!tag || h.indexOf('window.__route="test66/"') < 0) { console.warn("test67: hero film not found"); return; }
  const early = `<script>(function(){var v=document.getElementById("herovid");if(!v||v.src)return;var c=navigator.connection||{};if(c.saveData||/(^|[^0-9])2g$/.test(c.effectiveType||"")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var d=matchMedia("(min-width: 900px)").matches,s=v.getAttribute("data-src"),k=v.getAttribute("data-src-4k");
if(k&&d&&screen.width*(devicePixelRatio||1)>=2560&&(!c.effectiveType||c.effectiveType==="4g"))s=k;
v.preload="auto";v.src=d?s:(v.getAttribute("data-src-m")||s);v.addEventListener("canplay",function(){v.classList.add("on")},{once:true});var p=v.play();if(p&&p.catch)p.catch(function(){});})();</script>`;
  h = h.split('window.__route="test66/"').join('window.__route="test67/"').replace(tag[0], tag[0] + early);
  const dir = path.join(outDir, "test67"); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), h); console.log("preview written: test67");
}
