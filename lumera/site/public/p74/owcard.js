/* the design as a picture to keep: the photograph, the stone, what was chosen (after the card of the old designer). Fetched only when it is asked for */
const pic = (s) => new Promise((r) => { const i = new Image; i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
export async function card(D, T, photo) {
  const W = 1600, H = 2000, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"), cut = D.pattern[0].cut, rtl = document.documentElement.dir === "rtl", ink = "#f6f3ee", dim = "rgba(246,243,238,.6)", F = "Jost, Heebo, 'Noto Sans Arabic', sans-serif";
  const sym = document.getElementById("symb"), mark = sym ? pic("data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${sym.getAttribute("viewBox") || "0 0 875 1000"}"><g fill="${ink}">${sym.innerHTML}</g></svg>`)) : null;
  const [art, gem, m] = await Promise.all([pic(photo), pic(`cuts13/${cut}-600.webp`), mark]); if (!art) return null;
  try { await Promise.all(["300 60px Jost", "400 30px Jost", "300 60px Heebo", "400 30px Heebo"].map((f) => document.fonts.load(f))); } catch (e) {}
  x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.drawImage(art, 0, 0, art.naturalWidth, art.naturalHeight, 0, 420, W, W * art.naturalHeight / art.naturalWidth);
  if (m) { const h = 128, w = h * m.width / m.height; x.drawImage(m, (W - w) / 2, 116, w, h); }
  const put = (t, X, Y, f, col, sp) => { x.font = f; x.fillStyle = col; x.letterSpacing = (sp || 0) + "px"; x.fillText(t, X + (sp || 0) / 2, Y); }; x.textAlign = "center"; x.direction = "ltr"; put("SILAVU", W / 2, 316, `400 44px ${F}`, ink, 20);
  x.direction = rtl ? "rtl" : "ltr"; if (gem) { const h = 190, w = h * gem.width / gem.height; x.drawImage(gem, (W - w) / 2, 1360, w, h); }
  const w = D.wristExact && !D.wristSet ? D.wristExact : D.wristSet ? D.wrist : 0, L = [[T.r[0], T.cut[cut]], [T.r[1], D.base.toFixed(1) + " " + T.mm], [T.r[2], T.metal[D.metal]]]; if (w) L.push([T.r[3], w + " " + T.cm]); if (rtl) L.reverse();
  const g = L.length === 4 ? 350 : 440; L.forEach(([k, v], i) => { const X = W / 2 + (i - (L.length - 1) / 2) * g; put(k, X, 1650, `400 27px ${F}`, dim); put(v, X, 1704, `400 38px ${F}`, ink); if (i) { x.fillStyle = "rgba(246,243,238,.22)"; x.fillRect(X - g / 2, 1622, 1.5, 92); } });
  x.fillStyle = "rgba(246,243,238,.22)"; x.fillRect(W / 2 - 60, 1796, 120, 1.5); put(T.alt, W / 2, 1862, `400 30px ${F}`, dim); x.direction = "ltr"; put("silavu.com", W / 2, 1916, `400 32px ${F}`, ink, 2);
  const b = await new Promise((r) => c.toBlob(r, "image/jpeg", .93)), name = `silavu-${cut}-${String(D.base).replace(".", "-")}mm-${D.metal}.jpg`; return { b, name }; }
