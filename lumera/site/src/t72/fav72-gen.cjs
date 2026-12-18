/* test72's tab icons (house, 18 Dec 2026: "apply the same rounded black background with transparent corners to all
   browser favicon PNG and ICO sizes … generate every favicon directly from the original vector master"). Run once
   with Node and Playwright: node src/t72/fav72-gen.cjs. Writes public/f72/{icon-16,icon-32,icon-48}.png, favicon.ico.
   - the white symbol is the one path of public/favicon.svg, untouched;
   - each size keeps the scale and centre of the icon it replaces (fitted to icon-16/32/48.png: 91%, 86.9%, 84.7% of
     the height), not the SVG's 78%: the small sizes' own optical sizing;
   - the black square takes the SVG's corner, 18.75% of the side (3, 6, 9 px), outside it is transparent;
   - drawn 16× larger and averaged (premultiplied) in light: linear at 32 and 48 px, so thin white strokes keep their
     weight; at 16 px with a 1.6 gamma, which keeps that weight while the gaps between the strokes stay dark;
   - at each size the symbol may move up to a quarter pixel to sit on the pixel grid (the sharpest placement), its
     shape and size unchanged. */
const { chromium } = require("playwright"); const fs = require("fs"); const path = require("path");
const ROOT = path.join(__dirname, "../.."), OUT = path.join(ROOT, "public/f72");
const svg = fs.readFileSync(path.join(ROOT, "public/favicon.svg"), "utf8"), d = svg.match(/ d="([^"]+)"/)[1];
const FIT = { 16: { s: 0.01456, tx: 1.63728, ty: 0.8 }, 32: { s: 0.02781, tx: 3.84703, ty: 2.265 }, 48: { s: 0.0406776, tx: 6.1704, ty: 3.85 } };
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  const res = await p.evaluate(({ d, FIT }) => {
    const P = new Path2D(d), SS = 16, LIN = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4), SRGB = v => v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055;
    const draw = (N, f, dx, dy) => { const lin = N === 16 ? v => Math.pow(v, 1.6) : LIN, srgb = N === 16 ? v => Math.pow(v, 1 / 1.6) : SRGB, M = N * SS, c = document.createElement("canvas"); c.width = c.height = M; const x = c.getContext("2d");
      x.fillStyle = "#000"; x.beginPath(); x.roundRect(0, 0, M, M, N * .1875 * SS); x.fill();
      x.setTransform(f.s * SS, 0, 0, f.s * SS, (f.tx + dx) * SS, (f.ty + dy) * SS); x.fillStyle = "#fff"; x.fill(P);
      const a = x.getImageData(0, 0, M, M).data, o = new Uint8ClampedArray(N * N * 4); let sharp = 0, outside = 0;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let al = 0, cl = 0;
        for (let v = 0; v < SS; v++) for (let u = 0; u < SS; u++) { const k = ((j * SS + v) * M + i * SS + u) * 4, A = a[k + 3] / 255; al += A; cl += lin(a[k] / 255) * A; if (A < 1 && a[k] > 8) outside++; }
        al /= SS * SS; const L = al ? cl / (SS * SS) / al : 0, g = Math.round(srgb(L) * 255), q = (j * N + i) * 4;
        o[q] = o[q + 1] = o[q + 2] = g; o[q + 3] = Math.round(al * 255); if (al > .99) sharp += Math.abs(L - .5); }
      return { o, sharp, outside }; };
    const out = {};
    for (const N of [16, 32, 48]) { let best = null;
      for (let dx = -.25; dx <= .25001; dx += .125) for (let dy = -.25; dy <= .25001; dy += .125) { const r = draw(N, FIT[N], dx, dy); if (!best || r.sharp > best.sharp) best = { ...r, dx, dy }; }
      const c = document.createElement("canvas"); c.width = c.height = N; const x = c.getContext("2d"); x.putImageData(new ImageData(best.o, N, N), 0, 0);
      out[N] = { png: c.toDataURL("image/png"), dx: best.dx, dy: best.dy, outside: best.outside }; }
    return out; }, { d, FIT });
  fs.mkdirSync(OUT, { recursive: true }); const pngs = {};
  for (const N of [16, 32, 48]) { pngs[N] = Buffer.from(res[N].png.split(",")[1], "base64"); fs.writeFileSync(path.join(OUT, `icon-${N}.png`), pngs[N]);
    console.log(N, "nudge", res[N].dx, res[N].dy, "symbol samples outside the rounded square:", res[N].outside, "bytes", pngs[N].length); }
  /* favicon.ico: the three PNGs, as the original holds them (16, 32, 48, 32-bit) */
  const list = [16, 32, 48], head = Buffer.alloc(6 + 16 * list.length); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(list.length, 4);
  let off = head.length; list.forEach((N, i) => { const o = 6 + 16 * i; head[o] = N; head[o + 1] = N; head[o + 2] = 0; head[o + 3] = 0; head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(pngs[N].length, o + 8); head.writeUInt32LE(off, o + 12); off += pngs[N].length; });
  fs.writeFileSync(path.join(OUT, "favicon.ico"), Buffer.concat([head, ...list.map(N => pngs[N])]));
  await b.close(); })();
