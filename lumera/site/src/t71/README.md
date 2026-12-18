# test71: the old builder's dependency map

The hidden old builder is test21's `#build-old` (display:none since perf69). Mapped on the test70 home, 18 Dec 2026,
before anything was removed.

## What it consisted of
- Markup: 191 elements, 23 ids: build-old configure stripwrap bcv stripcv handbar opts lsum est reserve carat
  sumStones sumOrigin sumMetal sumWrist eachMm stone1 lineLen eachCt eachLbl saveImg sendSpec tryonBtn2.
- s1.js: 16 of its 134 top-level statements name those ids (23 KB of 73.5 KB); 12 ms of s1's 226 ms on a phone load
  (4x CPU, first 5 s).
- A bar (`#cbar`) that s1 creates in body from it: always display:none.
- CSS: 1,232 rules that need one of its ids.

## Who reads it (kept working, checked identical to test70 in EN and HE)
| Reader | What it reads | How test71 keeps it |
|---|---|---|
| Photo try-on (s3.js; opened by `pmTry` in the piece window) | `window.__lineSpec`, computed by s1's `$e()` from `window.__build` | `$e()` still runs; the summary fields it writes are detached elements |
| Try-on "send" (`#tsend`) | the line's text and `#est` | the same detached fields; `rt()` names the cut from a table of the old buttons' EN/HE names |
| Enquiry selection (s1 `lt`, `st`, `tt`) | `#sumStones`, `#est` text | the same detached fields |
| In-page links, menu, compass | `#reserve` (null-safe in s1) | unchanged |
| Inline scripts @663, @764, @2783, s5.js | old ids, each behind `if (!x) return` | unchanged (they exit as before) |

## What does not read it
- The active builder (d69/design21.js, d68/engine.js, d68/ui.js): none of the old globals (`__build`, `__lineSpec`,
  `__wristShot`, `__strip`, …).
- The save window (d68's makeCard) and the builder's "enquire" (`#d21-enq` writes `#fMsg` itself).
- s7.js: draws only in `#macro`, which the home does not have; its script tag is left out.

## Removed in test71
The section; s1's wiring of `#opts` (listeners, option decoration, `#cbar`) and of the old "Reserve" button; the
1,232 CSS rules; s7.js. Not removed: the inline scripts that hold old-builder code together with other sections
(7 ms each), s3.js (the try-on is reachable from the piece window), s5.js (also drives the hero and the wrist frame).

## Noted, not changed
The old builder's default line, still used by the try-on's "send", says "Lab-grown" (`origin: "lab"`), as in test69
and test70. SILAVU does not sell lab-grown diamonds; the try-on is not reachable from the home page today.
