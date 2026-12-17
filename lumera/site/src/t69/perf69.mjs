/* Main-thread work on the /test69/ home (the house, 17 Dec 2026: "GO. Continue optimizing test69"), found with
   performance traces of a cold phone load (iPhone 13 emulation, 4x CPU). Each change keeps what is seen exactly:
   1. The status bar's colour, read from the hero film every 300 ms (unchanged), no longer forces the browser to
      recompute the whole page's style and layout to find where the film is: the position comes from an
      IntersectionObserver, which the browser computes in its own frame anyway. The cost of each style recalc is
      high on this page (about 4,600 CSS rules), so the forced ones were the largest single script cost.
   2. The pulse around the VOW dot ran for ever, even while the dot is invisible (opacity 0) or off screen: it now
      runs only while the dot is shown (.ready and not .open), when it looks the same as before.
   3. The old builder (#build-old, test21) is already invisible (visibility: hidden, inert, aria-hidden), placed
      absolutely so it takes no room; it is now display: none, so its 335 elements are no longer styled, laid out
      and painted on every frame. Nothing that is shown reads it (its scripts check before they use it). */
export function perf69(h) {
  const must = (x, y) => { const k = h.split(x).length - 1; if (k !== 1) throw new Error("perf69: expected 1 of " + x.slice(0, 70) + ", found " + k); h = h.split(x).join(y); };
  /* 1 */
  must(`  function atTop() { var r = v.getBoundingClientRect(); return r.top <= 2 && r.bottom > 24 && r.height > 0; }`,
    `  var R = null; try { new IntersectionObserver(function (es) { R = es[es.length - 1].boundingClientRect; if (!on) check(); }, { threshold: Array.apply(null, Array(101)).map(function (x, i) { return i / 100; }) }).observe(v); } catch (e) {}
  function rect() { return R || v.getBoundingClientRect(); }
  function atTop() { var r = rect(); return r.top <= 2 && r.bottom > 24 && r.height > 0; }`);
  must(`    var r = v.getBoundingClientRect(), w = v.videoWidth, h = v.videoHeight;`, `    var r = rect(), w = v.videoWidth, h = v.videoHeight;`);
  /* 4: the hero's two progress lines: drawn by the compositor (one Web Animation per film, timed by the film itself and
     re-timed on every play, pause, seek and stall), instead of a style write on every frame for as long as the page
     is open, even far below the hero. The crossfade still starts 1.2 s before the end, from the film's own clock. */
  must(`  function tick() {
    var v = vid(cur), d = v.duration;
    if (d && isFinite(d)) {
      fills.forEach(function (f, i) { f.style.transform = "scaleX(" + (i === cur ? Math.min(1, v.currentTime / d) : i < cur ? 1 : 0).toFixed(4) + ")"; });
      if (!busy && !v.paused && d - v.currentTime <= FADE / 1000) go(cur ? 0 : 1);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);`, `  var anim = [null, null], fadeT = 0;
  function line(i) { var v = vid(cur), d = v.duration, f = fills[i]; if (anim[i]) { anim[i].cancel(); anim[i] = null; }
    if (i !== cur || !d || !isFinite(d)) { f.style.transform = "scaleX(" + (i < cur ? 1 : 0) + ")"; return; }
    var p = Math.min(1, v.currentTime / d); f.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (v.paused || v.readyState < 3 || p >= 1) return;
    anim[i] = f.animate([{ transform: "scaleX(" + p.toFixed(4) + ")" }, { transform: "scaleX(1)" }], { duration: (d - v.currentTime) * 1000 / (v.playbackRate || 1), easing: "linear", fill: "forwards" }); }
  function tick() { line(0); line(1); clearTimeout(fadeT); var v = vid(cur), d = v.duration;
    if (d && isFinite(d) && !v.paused) fadeT = setTimeout(fade, Math.max(0, (d - v.currentTime - FADE / 1000) * 1000)); }
  /* as before: from 1.2 s before the end, the next film is tried until it is ready (or the film ends and loops) */
  function fade() { var v = vid(cur), was = cur; if (v.paused) return; if (!busy) go(cur ? 0 : 1); if (cur === was && !v.ended) fadeT = setTimeout(fade, 100); }
  [a, b].forEach(function (v) { ["playing", "pause", "seeked", "waiting", "ratechange", "loadedmetadata", "emptied"].forEach(function (ev) { v.addEventListener(ev, function () { if (v === vid(cur)) tick(); }); }); });
  tick();`);
  must(`    cur = n; hero.classList.toggle("h41b", n === 1);`, `    cur = n; hero.classList.toggle("h41b", n === 1); tick();`);
  /* 5: the star sky of the collections woke 100 px before its section, which begins exactly at the bottom of a
     phone's first screen, so it drew at 30 frames a second from the first second, unseen. It wakes as its first
     pixel comes into view (its first frame is drawn on the next frame, before anyone could notice). */
  must(`kick(); }, { rootMargin: "100px 0px" }).observe(sec);
  document.addEventListener("visibilitychange", function () { if (document.hidden) { vis = false; return; } var r = sec.getBoundingClientRect(); vis = r.bottom > -100 && r.top < innerHeight + 100;`,
    `kick(); }, { rootMargin: "0px" }).observe(sec);
  document.addEventListener("visibilitychange", function () { if (document.hidden) { vis = false; return; } var r = sec.getBoundingClientRect(); vis = r.bottom > 0 && r.top < innerHeight;`);
  /* 2 */
  h = h.replace("</head>", `<style>/* perf69: the VOW pulse only while its dot is shown */ #pan54 .v68:not(.ready) .v68dot::after, #pan54 .v68.open .v68dot::after { animation: none; }
/* perf69: the old builder, already invisible, is not rendered */ #build-old.old21 { display: none !important; }</style></head>`);
  return h;
}
