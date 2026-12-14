/* /test32/ builder (the house, 14 Dec 2026, from its own mockup): the real 3D studio on the left (on a phone, on top), the
   view controls under it; on the right the title and three accordions (Diamond shape, Stone size, Metal), one open at
   a time, each always showing the current choice; the enquiry at the foot. The studio's own controls are moved into the
   accordions, not copied, so the engine, its choices and the enquiry keep working exactly as before. */
addEventListener("DOMContentLoaded", function () {
  var sec = document.getElementById("build"); if (!sec) return; sec.classList.add("acc32s");
  var q = function (s) { return sec.querySelector(s); }, he = function () { return document.documentElement.lang === "he"; }, T = function (en, h) { return he() ? h : en; };
  var mq = matchMedia("(max-width: 760px)"), tick = function () { if (mq.matches && navigator.vibrate) try { navigator.vibrate(5); } catch (e) {} };
  var hdr = document.getElementById("header"); if (hdr) { var hh = function () { sec.style.setProperty("--hh", hdr.offsetHeight + "px"); }; hh(); addEventListener("resize", hh); }
  var head = q(".d21head"), cv = q("#d21-c"), wait = q("#d21-wait"), views = q("nav.views"), panel = q("aside.panel"), wear = q("#d21-wearbar"), cta = q(".cta");
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var ICON = {
    fs: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
    rot: '<svg viewBox="0 0 28 14" aria-hidden="true"><path d="M5 5.5C2.6 6.3 1.5 7.3 1.5 8.4c0 2.5 5.6 4.1 12.5 4.1s12.5-1.6 12.5-4.1c0-2.1-4-3.7-9.6-4.1M17 1.8l2.4 2.5L17 6.8"/></svg>',
    v3d: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z M4 7.5l8 4.5 8-4.5 M12 12v9"/></svg>',
    det: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M7.5 10.5h6M10.5 7.5v6M15.5 15.5l4.5 4.5"/></svg>',
    wri: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v18M16 3v18M8 9.5h8M8 14.5h8"/></svg>'
  };
  /* the left: the stage, a quiet hint, the three views */
  var left = el("div", "b32l"), stage = el("div", "b32stage");
  left.appendChild(stage); stage.appendChild(cv); if (wait) stage.appendChild(wait); if (wear) stage.appendChild(wear);
  var fs = el("button", "b32fs", ICON.fs); fs.type = "button"; fs.setAttribute("aria-label", T("Full screen", "מסך מלא")); fs.onclick = function () { var b = q("#d21-full"); if (b) b.click(); }; stage.appendChild(fs);
  left.appendChild(el("p", "b32hint", ICON.rot + '<span data-en="Drag to rotate" data-he="גררו כדי לסובב">' + T("Drag to rotate", "גררו כדי לסובב") + "</span>"));
  if (views) { left.appendChild(views);
    [["#d21-v-all", ICON.v3d], ["#d21-v-close", ICON.det], ["#d21-v-wrist", ICON.wri]].forEach(function (x) { var b = q(x[0]); if (b && !b.querySelector("svg")) b.insertAdjacentHTML("afterbegin", x[1]); }); }
  /* the right: the title, the accordions, the enquiry */
  var right = el("div", "b32r"), acc = el("div", "b32acc");
  var ITEMS = [["shape", "Diamond shape", "צורת היהלום", "#d21-cuts"], ["size", "Stone size", "גודל האבן", "#d21-base"], ["metal", "Metal", "מתכת", "#d21-metals"]];
  ITEMS.forEach(function (it, i) {
    var item = el("div", "b32i"), id = "b32-" + it[0]; item.setAttribute("data-k", it[0]);
    var btn = el("button", "b32h", '<span class="t" data-en="' + it[1] + '" data-he="' + it[2] + '">' + T(it[1], it[2]) + '</span><span class="v" id="' + id + '-v"></span><i class="pm" aria-hidden="true"></i>');
    btn.type = "button"; btn.id = id + "-h"; btn.setAttribute("aria-controls", id + "-b"); btn.setAttribute("aria-expanded", String(i === 0));
    var body = el("div", "b32b"), inner = el("div", "b32in"); body.id = id + "-b"; body.setAttribute("role", "region"); body.setAttribute("aria-labelledby", id + "-h");
    var src = q(it[3]); if (src) inner.appendChild(src); body.appendChild(inner); item.appendChild(btn); item.appendChild(body); acc.appendChild(item);
    if (i === 0) item.classList.add("open"); else body.setAttribute("inert", "");
    btn.addEventListener("click", function () { var open = !item.classList.contains("open");
      [].forEach.call(acc.children, function (x) { var on = open && x === item; x.classList.toggle("open", on); x.querySelector(".b32h").setAttribute("aria-expanded", String(on)); var b = x.querySelector(".b32b"); if (on) b.removeAttribute("inert"); else b.setAttribute("inert", ""); });
      tick(); });
  });
  right.appendChild(acc); if (cta) right.appendChild(cta);
  sec.insertBefore(head, sec.firstChild); sec.insertBefore(left, head.nextSibling); sec.insertBefore(right, left.nextSibling);
  /* the studio's panel stays (the engine measures it), empty, after everything: so the piece is centred in its stage */
  if (panel) sec.appendChild(panel);
  /* the current choices, always shown */
  var MET = { white: ["White gold", "זהב לבן"], yellow: ["Yellow gold", "זהב צהוב"], rose: ["Rose gold", "זהב אדום"], platinum: ["Platinum", "פלטינה"] };
  var raf = 0; function upd() { raf = 0;
    var cb = q("#d21-cuts [aria-pressed=true]"), cut = cb ? cb.id.replace("d21-cut-", "") : "", cn = cb ? (cb.querySelector("span") || cb).textContent.trim() : "";
    var sb = q("#d21-base [aria-pressed=true]"), mb = q("#d21-metals [aria-pressed=true]"), mk = mb ? mb.id.replace("d21-metal-", "") : "";
    var sv = document.getElementById("b32-shape-v"), zv = document.getElementById("b32-size-v"), mv = document.getElementById("b32-metal-v");
    if (sv && sv.textContent !== cn) sv.textContent = cn;
    var zt = sb ? (sb.firstChild ? sb.firstChild.textContent : "").trim() + " " + T("mm", "מ״מ") : ""; if (zv && zv.textContent !== zt) zv.textContent = zt;
    if (mv && mk && MET[mk]) { var mt = T(MET[mk][0], MET[mk][1]); if (mv.getAttribute("data-m") !== mk + document.documentElement.lang) { mv.setAttribute("data-m", mk + document.documentElement.lang); mv.innerHTML = '<i class="sw sw-' + mk + '"></i>' + mt; } }
    /* the sizes read in millimetres */
    [].forEach.call(sec.querySelectorAll("#d21-base button"), function (b) { var m = b.querySelector("em.mm"), t = " " + T("mm", "מ״מ"); if (!m) { m = document.createElement("em"); m.className = "mm"; b.appendChild(m); } if (m.textContent !== t) m.textContent = t; });
    /* the metals by their full names */
    [].forEach.call(sec.querySelectorAll("#d21-metals button"), function (b) { var k = b.id.replace("d21-metal-", ""), s = b.querySelector("span"); if (s && MET[k]) { var t = T(MET[k][0], MET[k][1]); if (s.textContent !== t) s.textContent = t; } });
    if (cut && sec.getAttribute("data-cut") !== cut) { sec.setAttribute("data-cut", cut); sec.style.setProperty("--cutimg", "url(cuts13/" + cut + "-240.webp)"); }
  }
  new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(upd); }).observe(sec, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed"] });
  new MutationObserver(function () { if (!raf) raf = requestAnimationFrame(upd); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  sec.addEventListener("click", function (e) { if (e.target.closest("#d21-cuts button, #d21-base button, #d21-metals button, nav.views button")) tick(); }, true);
  /* once the studio is up: no overlay space is reserved inside the stage any more, so the piece sits in its middle */
  var t = setInterval(function () { var d = window.__d21; if (!d) return; clearInterval(t); d.st.__siteTop = .01; d.st.__siteBottom = .01; dispatchEvent(new Event("resize")); upd(); }, 250);
  /* the booking bar steps aside while the builder is on a phone screen */
  new IntersectionObserver(function (es) { es.forEach(function (e) { document.body.toggleAttribute("data-b31", e.isIntersecting && mq.matches); }); }, { threshold: .35 }).observe(sec);
  upd();
});
