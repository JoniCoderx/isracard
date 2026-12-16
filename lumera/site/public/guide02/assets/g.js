/* SILAVU — The Jewellery Guide: moving between the guide's pages without a reload. Every page is a complete static file
   (so a visitor from a search lands on it directly); here, a click on a link inside the guide fetches that file, swaps
   <main>, the title, the description, the canonical and alternate links, the language and direction, the chapter mark
   and the breadcrumb, and moves the history. Each page's interactive part is a module (js/<mod>.js) that exports
   mount(main, ctx) and returns a cleanup function: it is imported only when its page is shown and cleaned up when the
   reader leaves it (GPU resources disposed, listeners removed). Anything unexpected falls back to a normal navigation. */
const ROOT = new URL("../", import.meta.url);            // …/guide02/
const cache = new Map();
let cleanup = null, busy = 0;

function inGuide(u) { return u.origin === location.origin && u.pathname.startsWith(ROOT.pathname) && !/\.[a-z0-9]{2,5}$/i.test(u.pathname); }

async function mount(main) {
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  const mod = main.getAttribute("data-mod"); if (!mod) return;
  try {
    const m = await import(new URL("js/" + mod + ".js", ROOT).href);
    const lang = document.documentElement.lang === "he" ? "he" : "en";
    const r = m.mount && m.mount(main, { lang, root: ROOT.href, site: new URL("../", ROOT).href, path: location.pathname.slice(ROOT.pathname.length) });
    cleanup = typeof r === "function" ? r : (r && r.then ? null : null);
    if (r && r.then) r.then((f) => { if (typeof f === "function") cleanup = f; });
  } catch (e) { console.error("guide: module " + mod + " failed", e); main.classList.add("g-nomod"); }
}

async function fetchPage(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url, { credentials: "same-origin" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); });
  cache.set(url, p); p.catch(() => cache.delete(url)); return p;
}

function swapHead(doc) {
  document.title = doc.title;
  const sel = ['meta[name="description"]', 'link[rel="canonical"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:url"]', 'meta[property="og:image"]', 'meta[property="og:locale"]'];
  for (const s of sel) { const a = document.head.querySelector(s), b = doc.head.querySelector(s); if (a && b) { for (const k of ["content", "href"]) if (b.hasAttribute(k)) a.setAttribute(k, b.getAttribute(k)); } }
  document.head.querySelectorAll('link[rel="alternate"]').forEach((n) => n.remove());
  const can = document.head.querySelector('link[rel="canonical"]');
  doc.head.querySelectorAll('link[rel="alternate"]').forEach((n) => can.after(document.importNode(n, true)));
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
  doc.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => document.head.appendChild(document.importNode(n, true)));
}

async function go(url, push, hash) {
  const id = ++busy; document.documentElement.classList.add("g-busy");
  let html;
  try { html = await fetchPage(url.href.split("#")[0]); } catch (e) { location.href = url.href; return; }
  if (id !== busy) return;
  const doc = new DOMParser().parseFromString(html, "text/html"), nm = doc.querySelector("main#g-main");
  if (!nm) { location.href = url.href; return; }
  const H = document.documentElement, D = doc.documentElement;
  if (push) history.pushState({ g: 1 }, "", url.href);
  swapHead(doc);
  H.lang = D.lang; H.dir = D.dir; H.setAttribute("data-ch", D.getAttribute("data-ch") || "");
  // the header changes wholesale when the language does; otherwise only the chapter mark and the language link move
  /* every link in the frame is written relative to its own page's depth, so the header, the breadcrumb and the footer
     always come with the page (a header kept from a shallower page would point its links at the wrong folder) */
  const swapEl = (s) => { const a = document.querySelector(s), b = doc.querySelector(s); if (a && b) a.replaceWith(document.importNode(b, true)); };
  const navX = (document.querySelector(".g-ch") || {}).scrollLeft || 0;
  swapEl(".g-top"); swapEl(".g-foot"); swapEl(".g-skip"); swapEl(".g-crumbs");
  const nch = document.querySelector(".g-ch"); if (nch) { nch.scrollLeft = navX; const cur = nch.querySelector("[aria-current]"); if (cur && nch.scrollWidth > nch.clientWidth) { const r = cur.getBoundingClientRect(), n = nch.getBoundingClientRect(); if (r.left < n.left || r.right > n.right) nch.scrollTo({ left: nch.scrollLeft + (r.left - n.left) - 24, behavior: "smooth" }); } }
  const old = document.querySelector("main#g-main"), fresh = document.importNode(nm, true);
  old.replaceWith(fresh); fresh.classList.add("g-in");
  H.classList.remove("g-busy");
  if (hash) { const t = document.getElementById(decodeURIComponent(hash.slice(1))); if (t) t.scrollIntoView(); else scrollTo(0, 0); }
  else if (push) scrollTo(0, 0);
  fresh.focus({ preventScroll: true });
  await mount(fresh);
  document.dispatchEvent(new CustomEvent("g:page", { detail: { url: url.href } }));
}

addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.target || a.hasAttribute("download") || a.dataset.reload !== undefined) return;
  const u = new URL(a.href, location.href); if (!inGuide(u)) return;
  if (u.pathname === location.pathname && u.hash) return;           // an anchor on this page: let the browser scroll
  e.preventDefault(); go(u, true, u.hash);
});
addEventListener("popstate", () => { go(new URL(location.href), false, location.hash); });
// warm the next page on intent (hover or touch), so the change feels immediate
const warm = (e) => { const a = e.target.closest && e.target.closest("a[href]"); if (!a) return; const u = new URL(a.href, location.href); if (inGuide(u) && u.pathname !== location.pathname) fetchPage(u.href.split("#")[0]).catch(() => {}); };
addEventListener("pointerover", warm, { passive: true }); addEventListener("touchstart", warm, { passive: true });
history.scrollRestoration = "auto";
/* on a phone the chapter strip scrolls; on arrival it shows the chapter you are in */
(function () { const n = document.querySelector(".g-ch"), c = n && n.querySelector("[aria-current]"); if (n && c && n.scrollWidth > n.clientWidth) { const r = c.getBoundingClientRect(), b = n.getBoundingClientRect(); if (r.left < b.left || r.right > b.right) n.scrollLeft += (r.left - b.left) - 24; } })();
mount(document.querySelector("main#g-main"));
