/* "One bracelet. Every gold." The three photographs are the house's own, pixel-aligned (only the metal differs), so
   the change is exact: a soft wipe follows the chameleon. The chameleon is drawn here, in vectors, and takes on the
   colour of the metal it walks over. All of it follows the scroll; frames are drawn only when the scroll moves. */
(function () {
  var sec = document.getElementById("cham31"); if (!sec) return;
  var cv = document.getElementById("ch31c"), ctx = cv.getContext("2d"), lab = document.getElementById("ch31metal");
  var phone = matchMedia("(max-width: 760px)").matches, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var RES = phone ? 1000 : 1600, M = ["white", "yellow", "rose"], img = {}, raf = 0, cur = 0, target = 0, cw = 0, ch = 0, dpr = 1, lastName = "";
  var NAMES = { white: ["White gold", "זהב לבן"], yellow: ["Yellow gold", "זהב צהוב"], rose: ["Rose gold", "זהב אדום"] };
  /* the bracelet's front row in the photographs, as an ellipse in the picture's own proportions */
  var EL = { cx: .508, cy: .462, rx: .43, ry: .262 };
  /* the chameleon's colours: its own green, then each metal */
  var C = { green: [[34, 92, 58], [92, 160, 96], [176, 214, 140]], yellow: [[132, 96, 34], [214, 172, 92], [246, 226, 170]], rose: [[134, 74, 62], [214, 146, 124], [246, 206, 190]] };
  var sm = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  var mix = function (a, b, t) { return a.map(function (v, i) { return v.map(function (c, j) { return Math.round(c + (b[i][j] - c) * t); }); }); };
  var rgb = function (c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + (a == null ? 1 : a) + ")"; };
  function load() { if (load.done) return; load.done = 1;
    M.forEach(function (m) { fetch("line/round-" + m + "-" + RES + ".jpg").then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) { img[m] = bm; kick(); }).catch(function () {}); }); }
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); var w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
    if (w !== cw || h !== ch) { cw = cv.width = w; ch = cv.height = h; fit = null; } kick(); }
  /* ── the chameleon, facing +x, feet on y = 0, about 130 units nose to tail ── */
  function leg(hx, hy, fx, lift, col, w) {
    var fy = -lift, kx = (hx + fx) / 2 + 5, ky = Math.min(hy, fy) - 6;
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(kx, ky, fx, fy); ctx.stroke();
    ctx.lineWidth = w * .55; ctx.beginPath(); ctx.moveTo(fx - 4, fy + 1); ctx.lineTo(fx, fy - 1); ctx.lineTo(fx + 4, fy + 1); ctx.stroke();
  }
  function chameleon(x, y, ang, s, face, col, phi) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s * face, s);
    var dark = rgb(col[0]), base = rgb(col[1]), light = rgb(col[2]);
    /* its shadow on the stones */
    ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(0, 2, 46, 4, 0, 0, Math.PI * 2); ctx.fill();
    /* far legs, in shade */
    leg(20, -13, 24 + 8 * Math.sin(phi + Math.PI), 5 * Math.max(0, Math.cos(phi + Math.PI)), dark, 5);
    leg(-24, -11, -20 + 8 * Math.sin(phi), 5 * Math.max(0, Math.cos(phi)), dark, 5.5);
    /* the tail, curled */
    ctx.strokeStyle = base; ctx.lineCap = "round"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(-36, -15); ctx.bezierCurveTo(-52, -16, -64, -12, -70, -2); ctx.stroke();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, -2); ctx.bezierCurveTo(-74, 8, -62, 12, -58, 5); ctx.bezierCurveTo(-55, 0, -61, -3, -63, 1); ctx.stroke();
    ctx.strokeStyle = dark; ctx.lineWidth = .9; ctx.globalAlpha = .5; ctx.beginPath(); ctx.moveTo(-36, -19); ctx.bezierCurveTo(-52, -20, -66, -15, -73, -3); ctx.stroke(); ctx.globalAlpha = 1;
    /* the body */
    ctx.beginPath(); ctx.moveTo(-40, -16);
    ctx.bezierCurveTo(-36, -36, -8, -46, 14, -42); ctx.bezierCurveTo(26, -40, 32, -36, 36, -32);
    ctx.bezierCurveTo(40, -45, 50, -49, 57, -40); ctx.bezierCurveTo(62, -34, 67, -28, 66, -23);
    ctx.bezierCurveTo(64, -17, 56, -16, 48, -17); ctx.bezierCurveTo(40, -16, 34, -12, 26, -11);
    ctx.bezierCurveTo(10, -8, -20, -8, -34, -10); ctx.bezierCurveTo(-38, -11, -41, -13, -40, -16); ctx.closePath();
    var g = ctx.createLinearGradient(0, -46, 0, -8); g.addColorStop(0, dark); g.addColorStop(.45, base); g.addColorStop(1, light); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = 1.1; ctx.stroke();
    /* the crest, a side stripe and a few scales */
    ctx.save(); ctx.clip();
    ctx.strokeStyle = rgb(col[2], .55); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-34, -20); ctx.bezierCurveTo(-10, -26, 12, -27, 32, -22); ctx.stroke();
    ctx.fillStyle = rgb(col[2], .35); for (var i = 0; i < 14; i++) { var px = -32 + i * 4.6, py = -33 + Math.sin(i * 1.7) * 3 + Math.abs(px) * .08; ctx.beginPath(); ctx.arc(px, py, 1.1, 0, 6.3); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = dark; for (var k = 0; k < 9; k++) { var cx = -30 + k * 6, cy = -40 + Math.pow((cx - 8) / 40, 2) * 10; ctx.beginPath(); ctx.moveTo(cx - 2, cy + 1); ctx.lineTo(cx, cy - 2.4); ctx.lineTo(cx + 2, cy + 1); ctx.fill(); }
    /* the eye, a turret with its pupil looking ahead, and the mouth */
    ctx.fillStyle = light; ctx.beginPath(); ctx.arc(50, -30, 7, 0, 6.3); ctx.fill(); ctx.strokeStyle = dark; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#0b0a09"; ctx.beginPath(); ctx.arc(52.4, -30.2, 2.3, 0, 6.3); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(53.2, -31.2, .8, 0, 6.3); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(65, -22); ctx.quadraticCurveTo(58, -20, 49, -21); ctx.stroke();
    /* near legs */
    leg(22, -12, 26 + 8 * Math.sin(phi), 5 * Math.max(0, Math.cos(phi)), base, 5.5);
    leg(-22, -10, -18 + 8 * Math.sin(phi + Math.PI), 5 * Math.max(0, Math.cos(phi + Math.PI)), base, 6);
    ctx.restore();
  }
  /* the photographs resized once to the size they are shown at, so no frame has to scale them */
  var fit = null, fitting = false;
  function refit(dw, dh) { if (fitting) return; fitting = true; var w = Math.round(dw), h = Math.round(dh), out = {};
    Promise.all(M.filter(function (m) { return img[m]; }).map(function (m) { return createImageBitmap(img[m], { resizeWidth: w, resizeHeight: h, resizeQuality: "high" }).then(function (b) { out[m] = b; }); }))
      .then(function () { if (fit) M.forEach(function (m) { if (fit[m] && fit[m].close) fit[m].close(); }); fit = out; fit.w = w; fit.h = h; fitting = false; kick(); }, function () { fitting = false; }); }
  function draw() {
    if (!img.white) return; var p = cur;
    var iw = img.white.width, ih = img.white.height, k = Math.min(cw * (phone ? 1.08 : .86) / iw, ch * .92 / ih), dw = Math.round(iw * k), dh = Math.round(ih * k), ox = Math.round((cw - dw) / 2), oy = Math.round((ch - dh) / 2);
    var ready = 0; M.forEach(function (m) { if (img[m]) ready++; });
    if (!fit || fit.w !== dw || fit.h !== dh || Object.keys(fit).length - 2 < ready) refit(dw, dh);
    var pic = function (m) { var f = fit && fit.w === dw && fit[m]; return f || img[m]; };
    /* where it is: along the front row left to right, a turn, then back */
    var s1 = sm(.06, .46, p), turn = sm(.46, .56, p), s2 = sm(.56, .95, p), pass2 = p >= .51;
    /* it walks the front of the bracelet (not up its sides); the wipe runs the whole width so every link changes */
    var A0 = .86 * Math.PI, A1 = .14 * Math.PI, th = pass2 ? A1 + s2 * (A0 - A1) : A0 - s1 * (A0 - A1), dir = pass2 ? -1 : 1;
    var thw = pass2 ? s2 * Math.PI : Math.PI - s1 * Math.PI, WX = ox + (EL.cx + EL.rx * 1.08 * Math.cos(thw)) * dw;
    var X = ox + (EL.cx + EL.rx * Math.cos(th)) * dw, Y = oy + (EL.cy + EL.ry * Math.sin(th)) * dh - dh * .028;
    /* the metals: the one it has left behind is revealed up to it, with a soft edge */
    var from = pass2 ? "yellow" : "white", to = pass2 ? "rose" : "yellow", fe = dw * .05;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, cw, ch);
    var base = pic(from) || pic("white"); ctx.drawImage(base, ox, oy, dw, dh);
    var top = pic(to);
    if (top) { var full = !pass2 && s1 >= 1;
      /* revealed: everything behind the wipe at full strength, then a soft edge in a few thin strips */
      var edge = pass2 ? WX + fe * .5 : WX - fe * .5, strip = function (x0, x1, a) { var l = Math.max(ox, Math.min(x0, x1)), r = Math.min(ox + dw, Math.max(x0, x1)); if (r <= l) return;
        ctx.save(); ctx.beginPath(); ctx.rect(l, oy, r - l, dh); ctx.clip(); ctx.globalAlpha = a; ctx.drawImage(top, ox, oy, dw, dh); ctx.restore(); };
      if (full) strip(ox, ox + dw, 1);
      else if (pass2) { strip(edge, ox + dw, 1); for (var i = 0; i < 5; i++) strip(edge - fe * (i + 1) / 5, edge - fe * i / 5, 1 - (i + .5) / 5); }
      else { strip(ox, edge, 1); for (var j = 0; j < 5; j++) strip(edge + fe * j / 5, edge + fe * (j + 1) / 5, 1 - (j + .5) / 5); }
      ctx.globalAlpha = 1; }
    /* the chameleon: its own green turning to the metal it brings */
    var col = pass2 ? mix(C.yellow, C.rose, sm(.0, .25, s2)) : mix(C.green, C.yellow, sm(.0, .3, s1));
    /* it faces where it walks, feet always on the stones: moving right it is drawn as is, moving left it is mirrored;
       at the far end it turns round (a short squeeze through its profile) */
    var sp = A0 - A1, vx = pass2 ? -EL.rx * Math.sin(th) * sp : EL.rx * Math.sin(th) * sp, vy = (pass2 ? EL.ry * Math.cos(th) * sp : -EL.ry * Math.cos(th) * sp) * (dh / dw);
    var left = vx < 0, ang = left ? Math.atan2(-vy, -vx) : Math.atan2(vy, vx);
    var face = p < .46 ? 1 : p < .56 ? 1 - 2 * turn : -1; if (Math.abs(face) < .08) face = face < 0 ? -.08 : .08;
    var sc = dw * .00155 * (1 + .15 * Math.sin(th)), phi = (s1 + s2) * 46;
    var aShow = sm(.0, .06, p); ctx.globalAlpha = aShow; chameleon(X, Y, ang, sc, face, col, phi); ctx.globalAlpha = 1;
    var nm = pass2 ? (s2 > .5 ? "rose" : "yellow") : (s1 > .5 ? "yellow" : "white");
    if (nm !== lastName) { lastName = nm; lab.textContent = document.documentElement.lang === "he" ? NAMES[nm][1] : NAMES[nm][0]; }
  }
  function loop() { raf = 0; var d = target - cur; cur = Math.abs(d) < .0005 ? target : cur + d * .16; draw(); if (cur !== target) raf = requestAnimationFrame(loop); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function onScroll() { var r = sec.getBoundingClientRect(), span = r.height - innerHeight; target = reduce ? .5 : span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1; if (r.top < innerHeight && r.bottom > 0) kick(); }
  new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) load(); }, { rootMargin: "200% 0px" }).observe(sec);
  new MutationObserver(function () { lastName = ""; kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", size); size(); onScroll(); cur = target;
})();
