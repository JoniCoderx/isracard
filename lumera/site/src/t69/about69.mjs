/* /test69/about/: About as /about14/ has it (about13.mjs, the house's words and portrait), in the home page's chrome.
   Its own header, phone menu and footer are taken off; its links go through routes69; it sits one folder deeper,
   so every path back to the root gains a step. */
import { wrap, legacy } from "./chrome69.mjs";
import { cut } from "./extract69.mjs";

export async function aboutPage({ c, PIECES, ABOUT, markDefs, markUse, root }) {
  let about13Page;
  try { ({ about13Page } = await import("../t13/about13.mjs")); } catch (e) { return null; }
  let h = about13Page({ ABOUT, PIECES, markDefs, markUse, root, v14: true });
  if (!h) return null;
  const R = "../../";
  /* one step deeper: "../x" becomes "../../x" wherever a path is written */
  h = h.replace(/(["'(,\s])\.\.\/(?!\.\.\/)/g, "$1../../");
  h = legacy(h, R);
  const head = h.slice(h.indexOf("<head>") + 6, h.indexOf("</head>"));
  const main = cut(h, "<main", "main");
  if (!main) return null;
  const scripts = [...h.slice(h.lastIndexOf("</main>")).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
    .filter(s => !/pm14|\.lng14|querySelector\("\.lng"\)/.test(s));
  const defs = h.match(/<svg[^>]*style="[^"]*display:\s*none[^"]*"[\s\S]*?<\/svg>|<svg[^>]*width="0"[\s\S]*?<\/svg>/);
  return wrap({ c, R, head, main: (defs ? defs[0] : markDefs()) + "\n" + main, extraJs: scripts.join("\n"), PIECES });
}
