// Airline logos. Delta, Southwest, Alaska, Frontier and American use the SVGs from Wikimedia Commons
// (saved in logos-official/). United is shown as a plain text name, not a logo.
// Airline names and logos are trademarks of their owners.
// LOGO_PILL(code, h, w) returns a white rounded badge with the logo fitted inside.
(function () {
  window.LOGO_BASE = window.LOGO_BASE || "logos-official/";
  const nameTag = (name, color, w) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 60"><text x="${w / 2}" y="45" text-anchor="middle" textLength="${w - 8}" lengthAdjust="spacingAndGlyphs" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="44" fill="${color}">${name}</text></svg>`);
  window.LOGO_SRC = {
    DL: () => LOGO_BASE + "DL.svg",
    WN: () => LOGO_BASE + "WN.svg",
    AS: () => LOGO_BASE + "AS-mark.svg", // official script + AIRLINES line
    F9: () => LOGO_BASE + "F9.svg",
    AA: () => LOGO_BASE + "AA-word.svg", // official wordmark, no flight symbol
    UA: () => nameTag("United", "#0B2A7A", 146), // plain text name
  };
  // Optical balance: share of the badge each logo may use (width, height). Wide wordmarks get less, Alaska/American more.
  window.LOGO_FIT = { DL: [.64, .6], UA: [.6, .6], WN: [.64, .6], F9: [.58, .62], AS: [.76, .84], AA: [.84, .6] };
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
