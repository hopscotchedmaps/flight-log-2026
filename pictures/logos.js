// Airline logos. Delta, Southwest, Alaska and Frontier are SVGs from Wikimedia Commons (saved in
// logos-official/). United and American are image files supplied by the site owner.
// Airline names and logos are trademarks of their owners.
// LOGO_PILL(code, h, w) returns a white rounded badge with the logo fitted inside.
(function () {
  window.LOGO_BASE = window.LOGO_BASE || "logos-official/";
  window.LOGO_SRC = {
    DL: () => LOGO_BASE + "DL.svg",
    WN: () => LOGO_BASE + "WN.svg",
    AS: () => LOGO_BASE + "AS-mark.svg", // official script + AIRLINES line
    F9: () => LOGO_BASE + "F9.svg",
    AA: () => LOGO_BASE + "AA.png",
    UA: () => LOGO_BASE + "UA.png?v=2", // the file has clear space around the logo, so it reads no bigger than the others
  };
  // Optical balance: share of the badge each logo may use (width, height). Wide wordmarks get less, Alaska/American more.
  window.LOGO_FIT = { DL: [.64, .6], UA: [.8, .6], WN: [.64, .6], F9: [.58, .62], AS: [.76, .84], AA: [.8, .8] };
  // More airlines for the flight log maker: official logos from Wikimedia Commons (public domain),
  // saved as logos-official/<code>.svg. Values are the same width/height shares as above.
  const MORE = {
    B6: [.52, .56], NK: [.5, .58], HA: [.62, .56], G4: [.52, .62], MX: [.6, .56], AC: [.84, .5], WS: [.8, .4], AM: [.74, .4], Y4: [.5, .84],
    BR: [.72, .44], CI: [.76, .42], JX: [.7, .4], JL: [.8, .55], NH: [.56, .5], KE: [.76, .44], CX: [.8, .55], SQ: [.8, .55], EK: [.5, .8],
    QR: [.8, .55], BA: [.8, .46], LH: [.74, .5], AF: [.8, .45], KL: [.5, .62], TK: [.66, .5], QF: [.7, .4],
  };
  Object.entries(MORE).forEach(([c, fit]) => { window.LOGO_SRC[c] = () => LOGO_BASE + c + ".svg"; window.LOGO_FIT[c] = fit; });
  window.LOGO_PILL = (code, h = 40, w = 128, extra = "") => {
    const [fw, fh] = LOGO_FIT[code] || [.8, .7];
    const ix = Math.round(w * (1 - fw) / 2), iy = Math.round(h * (1 - fh) / 2);
    return `<span class="logo" style="display:inline-grid;place-items:center;width:${w}px;height:${h}px;border-radius:${Math.round(h * .3)}px;background:#fff;box-shadow:0 0 0 1.5px rgba(0,0,0,.1);flex:none;position:relative;vertical-align:middle;box-sizing:border-box;${extra}"><img src="${LOGO_SRC[code]()}" alt="${code}" style="position:absolute;top:${iy}px;bottom:${iy}px;left:${ix}px;right:${ix}px;width:calc(100% - ${2 * ix}px);height:calc(100% - ${2 * iy}px);object-fit:contain;display:block"></span>`;
  };
})();

// Map labels for years with many airports: tries spots around each dot and keeps the one that overlaps least.
// PLACE_LABELS([[x, y], ...], labelWidth, textSize, gap, mapW, mapH) -> [{ x, y, anchor }] (y is the text baseline)
window.PLACE_LABELS = (pts, w, h, gap, W, H) => { const used = [], cap = h * .74, hit = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  return pts.map(([px, py], i) => { let best = null;
    [1, 2.1, 3.4].forEach((k, ring) => [[1, 0], [-1, 0], [1, -.8], [1, .8], [-1, -.8], [-1, .8], [0, -1], [0, 1]].forEach(([dx, dy], n) => {
      const anchor = dx > 0 ? "start" : dx < 0 ? "end" : "middle", x = px + dx * gap * (dy ? .8 : 1) * (ring ? 1 + ring * .35 : 1), mid = py + dy * (gap + cap / 2) * k, x0 = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2, b = [x0 - 2, mid - cap / 2 - 2, x0 + w + 2, mid + cap / 2 + 2];
      if (ring && !dy) return; const out = Math.max(0, -b[0]) + Math.max(0, b[2] - W) + Math.max(0, -b[1]) + Math.max(0, b[3] - H);
      const cost = used.reduce((s, u) => s + hit(b, u) * 3, 0) + pts.reduce((s, [qx, qy], j) => s + (j === i ? 0 : hit(b, [qx - gap * .6, qy - gap * .6, qx + gap * .6, qy + gap * .6])), 0) + out * 60 + n * 2 + ring * 30;
      if (!best || cost < best.cost) best = { cost, b, x, y: mid + cap / 2, anchor }; }));
    used.push(best.b); return best; }); };
