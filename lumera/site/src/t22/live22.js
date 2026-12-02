/* /test22/: the photograph comes alive. The bracelet leans toward the reader's finger (or the phone's tilt): the near
   stones move more than the far ones (depth from the ring's own geometry), and the light catches the diamonds as it turns. */
(function () {
  var sec = document.getElementById("build"); if (!sec || !sec.classList.contains("l22")) return;
  var stage = sec.querySelector(".l22stage"), phs = sec.querySelectorAll(".l22ph");
  var cv = document.createElement("canvas"); cv.className = "l22gl"; cv.setAttribute("aria-hidden", "true");
  var gl = cv.getContext("webgl", { premultipliedAlpha: false, antialias: false }); if (!gl) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
  var FS = "precision mediump float;varying vec2 v;uniform sampler2D A,B;uniform float k,tx,ty,t;" +
    /* the ring's depth: the front arc (low in the frame) is near, the back arc far; the table under it farther still */
    "float dep(vec2 u){float ring=smoothstep(.22,.78,u.y);return ring;}" +
    "vec4 S(sampler2D s,vec2 u){float d=dep(u)-.5;vec2 o=vec2(tx,ty)*d*.042;o.y+=ty*.006*(u.x-.5);return texture2D(s,clamp(u+o,0.001,.999));}" +
    "void main(){vec4 c=mix(S(A,v),S(B,v),k);" +
    /* the light moving across the stones: a soft band that follows the tilt, only where the picture is already bright */
    "float l=dot(c.rgb,vec3(.3,.59,.11));float band=exp(-pow((v.x-.5-tx*.55)*2.6+(v.y-.55-ty*.4)*1.4,2.));" +
    "c.rgb+=c.rgb*smoothstep(.35,.95,l)*band*.55;gl_FragColor=vec4(c.rgb,1.);}";
  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ["A", "B", "k", "tx", "ty", "t"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  function tex(unit) { var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (w) { gl.texParameteri(gl.TEXTURE_2D, w, gl.CLAMP_TO_EDGE); });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; }
  var TA = tex(0), TB = tex(1); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
  function put(t, unit, img) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); }
  /* the sparks: found once per photograph where the stones are brightest; each one flares as the light passes it */
  var sp = document.createElement("canvas"); sp.className = "l22sp"; sp.setAttribute("aria-hidden", "true"); var g2 = sp.getContext("2d"), stars = [];
  function findStars(img) {
    var w = 220, h = Math.round(w * img.naturalHeight / img.naturalWidth), c = document.createElement("canvas"); c.width = w; c.height = h;
    var x = c.getContext("2d"); x.drawImage(img, 0, 0, w, h); var d; try { d = x.getImageData(0, 0, w, h).data; } catch (e) { return []; }
    var L = function (i, j) { var o = (j * w + i) * 4; return d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11; }, out = [];
    for (var j = 2; j < h - 2; j += 1) for (var i = 2; i < w - 2; i += 1) { var l = L(i, j); if (l < 185) continue; var m = true;
      for (var b = -2; b <= 2 && m; b++) for (var a = -2; a <= 2; a++) if ((a || b) && L(i + a, j + b) > l) { m = false; break; }
      if (m) out.push({ x: i / w, y: j / h, l: l, ph: Math.random() * 6.28, s: .6 + Math.random() * .8 }); }
    out.sort(function (p, q) { return q.l - p.l; }); return out.slice(0, 70);
  }
  var cur = { img: null }, k = 1, kT = 1, from = null, tx = 0, ty = 0, gx = 0, gy = 0, hand = 0, last = 0, W = 0, H = 0, on = false, raf = 0;
  function size() { var r = stage.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
    cv.width = Math.round(W * d); cv.height = Math.round(H * d); sp.width = cv.width; sp.height = cv.height; gl.viewport(0, 0, cv.width, cv.height); }
  function star(x, y, r, a) { var gr = g2.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(255,255,255," + a + ")"); gr.addColorStop(.25, "rgba(255,246,230," + a * .45 + ")"); gr.addColorStop(1, "rgba(255,240,220,0)");
    g2.fillStyle = gr; g2.beginPath(); g2.arc(x, y, r, 0, 6.29); g2.fill();
    g2.strokeStyle = "rgba(255,255,255," + a * .7 + ")"; g2.lineWidth = Math.max(1, r * .05); g2.beginPath(); g2.moveTo(x - r * 1.8, y); g2.lineTo(x + r * 1.8, y); g2.moveTo(x, y - r * 1.8); g2.lineTo(x, y + r * 1.8); g2.stroke(); }
  function draw(now) {
    raf = on ? requestAnimationFrame(draw) : 0; var t = now / 1000, dt = Math.min(.05, t - (last || t)); last = t;
    /* the hand leads; with no hand, a slow breath of its own */
    var idle = hand < t - 2.5 && !reduce; var ax = idle ? Math.sin(t * .45) * .55 : gx, ay = idle ? Math.sin(t * .31 + 1) * .3 : gy;
    tx += (ax - tx) * Math.min(1, dt * 5); ty += (ay - ty) * Math.min(1, dt * 5); k += (kT - k) * Math.min(1, dt * 5.5);
    gl.uniform1f(U.k, k); gl.uniform1f(U.tx, tx); gl.uniform1f(U.ty, ty); gl.uniform1f(U.t, t); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    g2.clearRect(0, 0, sp.width, sp.height); var d = sp.width / W, band = .5 + tx * .55;
    for (var i = 0; i < stars.length; i++) { var s = stars[i], near = Math.exp(-Math.pow((s.x - band) * 3.2, 2)), tw = Math.max(0, Math.sin(t * 2.2 * s.s + s.ph + tx * 9));
      var a = Math.min(1, (near * .85 + .15) * tw * tw * 1.2) * k; if (a < .04) continue;
      var dx = (s.y - .22) / .56 - .5; star((s.x + tx * dx * .042) * sp.width, (s.y + ty * dx * .042) * sp.height, (6 + 12 * a * s.s) * d, a); }
  }
  /* a new photograph: it becomes texture B and the mix runs to it, then B becomes A */
  function load(img) {
    var go = function () { if (!cur.img) { put(TA, 0, img); put(TB, 1, img); cur.img = img; stars = findStars(img); k = kT = 1; return; }
      put(TA, 0, cur.img); put(TB, 1, img); k = 0; kT = 1; cur.img = img; stars = findStars(img); };
    if (img.complete && img.naturalWidth) go(); else img.addEventListener("load", go, { once: true });
  }
  stage.appendChild(cv); stage.appendChild(sp); sec.classList.add("live");
  size(); addEventListener("resize", size);
  /* follow whichever photograph the page shows */
  var obs = new MutationObserver(function () { var a = sec.querySelector(".l22ph.on"); if (a && a.currentSrc && (!cur.img || a.currentSrc !== cur.img.src)) { var im = new Image(); im.src = a.currentSrc; load(im); } });
  phs.forEach(function (p) { obs.observe(p, { attributes: true, attributeFilter: ["class", "src"] }); });
  var a0 = sec.querySelector(".l22ph"); var im0 = new Image(); im0.src = a0.currentSrc || a0.src; load(im0);
  /* the reader's hand: the pointer over the piece, a finger dragged across it, the phone's own tilt */
  function lean(cx, cy) { var r = stage.getBoundingClientRect(); gx = Math.max(-1, Math.min(1, ((cx - r.left) / r.width - .5) * 2)); gy = Math.max(-1, Math.min(1, ((cy - r.top) / r.height - .5) * 2)); hand = performance.now() / 1000; }
  stage.addEventListener("pointermove", function (e) { lean(e.clientX, e.clientY); });
  stage.addEventListener("pointerleave", function () { gx = gy = 0; });
  stage.style.touchAction = "pan-y";
  var tilt = function (e) { if (e.gamma == null) return; gx = Math.max(-1, Math.min(1, e.gamma / 22)); gy = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); hand = performance.now() / 1000; };
  var asked = false;
  stage.addEventListener("click", function () { if (asked) return; asked = true;
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then(function (s) { if (s === "granted") addEventListener("deviceorientation", tilt); }).catch(function () {}); });
  if (window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission) addEventListener("deviceorientation", tilt);
  /* draw only while it is on screen */
  new IntersectionObserver(function (es) { on = es.some(function (e) { return e.isIntersecting; }); if (on && !raf) { last = 0; raf = requestAnimationFrame(draw); } }, { rootMargin: "80px" }).observe(stage);
})();
