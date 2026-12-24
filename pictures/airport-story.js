/* The animated "trip through the airport" story, shared by story.html (my 2026) and make/anim.html (visitors' own flights).
   Needs window.FLIGHT_LOG, logos.js, US + WORLD map data, d3 and topojson. window.STORY_LOG and window.STORY_MAKE = links for the last buttons (leave out to hide them). */
const LOG = window.FLIGHT_LOG, AP = LOG.airports, Y = LOG.year, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"], fmt = n => Math.round(n).toLocaleString("en-US"), s1 = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`); // names can come from a shared link: always plain text
const mins = s => { const r = /(\d+):(\d+)\s*(AM|PM)/.exec(s || ""); return r ? (+r[1] % 12 + (r[3] === "PM" ? 12 : 0)) * 60 + +r[2] : null; };
const miles = (a, b) => { const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; return 7917.6 * Math.asin(Math.sqrt(h)); };
// a flight is "flown" once it has landed, in the arrival airport's local time
const sunday = (y, m, n) => Date.UTC(y, m, 1 + (7 - new Date(Date.UTC(y, m, 1)).getUTCDay()) % 7 + 7 * (n - 1));
const landed = f => { const [y, m, d] = f.d.split("-").map(Number), [dep, arr0] = (f.t || "").split("→").map(mins), arr = arr0 ?? (dep != null ? dep + 240 : 1439), day = Date.UTC(y, m - 1, d + (arr0 != null && dep != null ? f.plus ?? (arr0 < dep ? 1 : 0) : 0)), a = AP[f.to], dst = a.dst !== false && day >= sunday(y, 2, 2) && day < sunday(y, 10, 1); return day + (arr + ((a.tz ?? 8) - (dst ? 1 : 0)) * 60) * 6e4 <= Date.now(); };
const F = LOG.flights.filter(f => f.from !== f.to).sort((a, b) => (a.d + String(mins((a.t || "").split("→")[0]) ?? 0).padStart(4, "0")).localeCompare(b.d + String(mins((b.t || "").split("→")[0]) ?? 0).padStart(4, "0"))).map(f => ({ ...f, m: +f.d.slice(5, 7) - 1, day: +f.d.slice(8), mi: miles(AP[f.from], AP[f.to]), dep: mins((f.t || "").split("→")[0]), up: !landed(f) }));
const UP = F.filter(f => f.up).length;
const tally = l => Object.entries(l.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1]);
const TOTAL = F.reduce((s, f) => s + f.mi, 0), AIRS = tally(F.map(f => f.air)), ROUTES = tally(F.map(f => [f.from, f.to].sort().join("-"))), PORTS = tally(F.flatMap(f => [f.from, f.to]));
const [RA, RB] = ROUTES.length ? ROUTES[0][0].split("-") : [], RN = ROUTES.length ? ROUTES[0][1] : 0, LAP = Math.min(620, 6200 / Math.max(1, RN)), STEP = Math.min(560, 8400 / Math.max(1, F.length)), RED = F.filter(f => f.dep !== null && (f.dep >= 1320 || f.dep < 240)).length;
const early = F.filter(f => f.dep !== null && f.dep >= 240).sort((a, b) => a.dep - b.dep)[0], PCT = Math.max(1, Math.round(TOTAL / 24901 * 100)), color = a => (LOG.airlines[a] || {}).color || "#333";
const first = (LOG.name || "").trim().split(/\s+/)[0], who = first || "Traveler", city = c => AP[c].city.replace(/\s*\(.*\)|–.*/g, "");
const onDark = c => { const h = d3.hsl(c); if (h.l < .5) h.l = c === "#0B2A7A" ? .72 : Math.max(h.l, .5); return h.formatHex(); };
const PLANE = "M-9 -1.2 L4 -1.2 L9 0 L4 1.2 L-9 1.2 Z M-2 -1 L-5 -8 L-2.5 -8 L3 -1 Z M-2 1 L-5 8 L-2.5 8 L3 1 Z M-9 -1 L-10.5 -4.5 L-8.6 -4.5 L-6.5 -1 Z M-9 1 L-10.5 4.5 L-8.6 4.5 L-6.5 1 Z";
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;

/* split-flap: tiles rattle through letters, then land on the right one */
const ABC = "ABCDEFGHJKLMNPRSTUVXYZ0123456789";
const flap = (s, x = "") => `<span class="flap" aria-label="${s}" data-s="${s}" ${x}>${[...s].map(c => c === " " ? `<i style="width:.3em"></i>` : "<b></b>").join("")}</span>`;
const blank = s => `<span class="flap" aria-hidden="true">${[...s].map(c => c === " " ? `<i style="width:.3em"></i>` : "<b></b>").join("")}</span>`; // an empty row on the board
function spin(el, t, turns = 7, gap = 55) {
  const s = el.dataset.s; [...el.children].forEach((b, i) => {
    if (s[i] === " ") return; const k = (t - i * gap) / 60, done = k >= turns, c = k < 0 ? "" : done ? s[i] : ABC[(Math.floor(k) * 7 + i * 11 + s.charCodeAt(i)) % ABC.length];
    if (b.textContent !== c) b.textContent = c; b.style.transform = done || k < 0 ? "" : `scaleY(${.62 + .38 * (k % 1)})`; });
}
const number = (el, n) => { const s = fmt(n); if (el.textContent !== s) el.textContent = s; };
// airline colors, eased toward warm paper so they sit together
const soft = (a, k = .2) => d3.interpolateLab(color(a), "#f3e6d6")(k);
const plane = (s, c) => `<path d="${PLANE}" fill="${c}" transform="scale(${s})"/>`;

// the departures board shows 14 flights at a time and flips through as many pages as the year needs
const PAGES = Math.max(1, Math.ceil(F.length / 14)), PT = PAGES === 1 ? 1e9 : Math.max(450, Math.min(3400, 14000 / PAGES));
const boardRows = p => { const L = F.slice(p * 14, p * 14 + 14); return L.map(f => `<div class="rw">${flap(MON[f.m] + " " + String(f.day).padStart(2, "0"))}${flap(f.from)}<svg viewBox="-11 -9 21 18"><path d="${PLANE}" fill="${d3.interpolateLab(onDark(color(f.air)), "#fff")(.25)}"/></svg>${flap(f.to, 'style="--fc:#f1cf8a"')}<span class="ok${f.up ? " up2" : ""}">${f.up ? "Soon" : "Landed"}</span></div>`).join("") + Array.from({ length: 14 - L.length }, () => `<div class="rw off">${blank("--- --")}${blank("---")}<span></span>${blank("---")}<span></span></div>`).join(""); };

/* ---------- scenes: draw() returns HTML, tick(t, el) moves things; t is milliseconds since the scene opened ---------- */
const SHOW = AIRS, SX = 50, SY = 102.5, OX = 30, OY = 19.5; // the loop between the two usual airports
const SC = [
  { bg: "linear-gradient(#fbf6ed, #f3e8da)", fg: "#232842", lab: "Window seat", dur: 6000,
    draw: () => `<div class="win"><div class="pane"><div class="sun"></div>
      <div class="cl" style="top:60cqw;animation-duration:17s;animation-delay:-6s"></div><div class="cl" style="top:71cqw;animation-duration:12s;animation-delay:-9s"></div><div class="cl" style="top:79cqw;animation-duration:9s;animation-delay:-3s;opacity:.95;width:60cqw"></div>
      <svg class="wing" viewBox="0 0 200 90"><defs><linearGradient id="wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdf9f2"/><stop offset="1" stop-color="#b9bdd0"/></linearGradient></defs><path d="M200 84 L200 58 L40 22 Q32 21 35 26 L150 84 Z" fill="url(#wg)"/><path d="M200 66 L52 26 L58 31 L200 74 Z" fill="#8f97b3" opacity=".45"/><path d="M40 22 L29 5 Q28 2 32 3 L39 5 L55 25 Z" fill="#d9765a"/></svg><div class="shade"></div></div></div>
      <div class="cover up" style="--d:1.6s">${Y} <i>in the air</i></div>` },

  { bg: "linear-gradient(#232a47, #1b2038)", fg: "#f6efe2", lab: "Departures", dur: PAGES === 1 ? 7800 : 900 + PAGES * PT + 1200,
    draw: () => `<div class="ttl up">Departures</div><div class="board"><div class="hd"><span>Date</span><span>From</span><span></span><span>To</span><span></span></div>
${boardRows(0)}</div>
      <div class="cap up" style="--d:${PAGES > 1 ? 1 : F.length > 6 ? 5 : 2.4}s">${UP ? `${F.length - UP} flown, ${UP} still to come` : F.length === 1 ? "One flight, safely landed" : `${F.length} flights, all safely landed`}</div>`,
    tick: (t, el) => { const p = Math.max(0, Math.min(PAGES - 1, Math.floor((t - 500) / PT))), lt = t - 600 - p * PT, one = PAGES === 1, gap = one ? 260 : Math.min(130, PT * .03);
      if ((el._p || 0) !== p) { el._p = p; el.querySelectorAll(".rw").forEach(r => r.remove()); el.querySelector(".board").insertAdjacentHTML("beforeend", boardRows(p)); }
      el.querySelectorAll(".rw:not(.off)").forEach((r, i) => { const s = lt - i * gap; r.querySelectorAll(".flap").forEach((x, k) => spin(x, s - k * (one ? 90 : 15), one ? 7 : 3, one ? 55 : 8)); r.lastElementChild.style.opacity = s > (one ? 1000 : 260) ? 1 : 0; }); } },

  { bg: "#bcd2df", fg: "#232842", lab: "In the air", dur: 1400 + F.length * STEP + 1900,
    draw: () => MAP.html, tick: (t, el) => MAP.tick(t, el) },

  { bg: "linear-gradient(#f6d5c3, #efbfa8)", fg: "#232842", lab: "Baggage claim", dur: 6600,
    draw: () => { let BC = 3; while (Math.ceil(SHOW.length / BC) * 47 * 86 / (BC * 30 - 4) > 104) BC++; // more airlines: more, smaller suitcases per row
      const few = SHOW.length < 3, bag = ([a, n], i) => { const c = (LOG.airlines[a] || {}).code, h = soft(a, .16), dk = d3.interpolateLab(h, "#1b1f36")(.28), lt = d3.interpolateLab(h, "#ffffff")(.2);
        return `<div class="bag" style="--d:${.35 + i * Math.min(.16, 1.6 / SHOW.length)}s"><svg viewBox="0 0 100 124"><ellipse cx="50" cy="121" rx="42" ry="3.4" fill="#7a3f30" opacity=".22"/><path d="M36 25 V9 Q36 4 41 4 H59 Q64 4 64 9 V25" fill="none" stroke="#4b4f66" stroke-width="3"/><rect x="20" y="114" width="9" height="7" rx="3" fill="#34384f"/><rect x="71" y="114" width="9" height="7" rx="3" fill="#34384f"/><defs><linearGradient id="b${i}" x1="0" x2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".35" stop-color="${h}"/><stop offset="1" stop-color="${dk}"/></linearGradient></defs><rect x="8" y="22" width="84" height="94" rx="13" fill="url(#b${i})"/><path d="M24 30 V108 M37 30 V108 M50 30 V108 M63 30 V108 M76 30 V108" stroke="${dk}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></svg>
        <div class="lg${window.STORY_TAGS ? " tg" : ""}">${window.STORY_TAGS ? flTag(a, color(a), { w: 100, h: 34, attrs: 'style="width:100%;height:100%"', edge: "#e9e0d0" }) : window.LOGO_SRC && LOGO_SRC[c] ? `<img src="${LOGO_SRC[c]()}" alt="${esc(a)}">` : `<span style="font-size:${Math.min(3.4, (few ? 42 : 28) / Math.max(6, a.length)).toFixed(1)}cqw">${esc(a)}</span>`}</div><p>${n}</p></div>`; };
      return `<div class="ttl up">${AIRS.length} <i>suitcase${AIRS.length === 1 ? "" : "s"}</i></div><div class="bags${few ? " few" : ""}"${BC > 3 ? ` style="right:auto;width:${BC * 30 - 4}cqw;transform:scale(${86 / (BC * 30 - 4)});transform-origin:0 0"` : ""}>${SHOW.map(bag).join("")}</div>
      <div class="cap up" style="--d:1.9s">${AIRS.length === 1 ? `${esc(AIRS[0][0])} all the way` : AIRS[0][1] === AIRS[1][1] ? `One for each airline` : `${esc(AIRS[0][0])} carried me most, ${AIRS[0][1]} times`}</div>`; } },

  { bg: "linear-gradient(#d9d2e6, #c4bcd9)", fg: "#232842", lab: "The usual", dur: 1500 + RN * LAP + 2000, skip: RN < 2,
    draw: () => `<svg class="orbit" viewBox="0 0 100 177.8"><ellipse cx="${SX}" cy="${SY}" rx="${OX}" ry="${OY}" fill="none" stroke="#232842" stroke-opacity=".28" stroke-width=".45" stroke-dasharray="1.4 1.8" stroke-linecap="round"/><g id="pl">${plane(.62, "#232842")}</g></svg>
      <div class="ttl up">My <i>usual</i></div><div class="stop up" style="top:40cqw;--d:.5s"><p style="margin-bottom:2cqw">${city(RA)}</p><b>${RA}</b></div><div class="times"><span id="cn">0</span><small>times</small></div><div class="stop up" style="top:129cqw;--d:.7s"><b>${RB}</b><p style="margin-top:5cqw">${city(RB)}</p></div>`,
    tick: (t, el) => { const k = Math.max(0, Math.min(RN, (t - 1500) / LAP)), i = Math.min(RN - 1, Math.floor(k)), a = (i + ease(k - i)) * Math.PI - Math.PI / 2, x = SX + OX * Math.cos(a), y = SY + OY * Math.sin(a), r = Math.atan2(OY * Math.cos(a), -OX * Math.sin(a)) * 180 / Math.PI;
      el.querySelector("#pl").setAttribute("transform", `translate(${x} ${y}) rotate(${r})`); number(el.querySelector("#cn"), Math.floor(k + .02)); } },

  { bg: "linear-gradient(#1a2040 0%, #2c3159 48%, #6f5a7c 78%, #c98d86)", fg: "#fbf3e4", lab: "Red-eyes", dur: 5800, skip: !RED,
    draw: () => `${Array.from({ length: 40 }, (_, i) => `<i class="star" style="left:${(i * 37 + 9) % 100}%;top:${33 + (i * 53 + 4) % 44}%;animation-delay:-${(i % 9) * .4}s;scale:${.6 + i % 3 * .45}"></i>`).join("")}
      <svg class="moon" viewBox="0 0 100 100"><path d="M62 6 A46 46 0 1 0 94 66 A37 37 0 0 1 62 6 Z" fill="#fbeecb"/><path d="M27 56 q6 5.4 12 0 M50 66 q6 5.4 12 0" fill="none" stroke="#a58b67" stroke-width="2" stroke-linecap="round"/></svg><div class="haze" style="bottom:-6cqw"></div>
      <div class="ttl up">${RED < 11 ? ["","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"][RED] : RED} <i>red-eye${RED === 1 ? "" : "s"}</i></div>
      <div class="cap up" style="--d:1.3s">${early && early.dep < 480 ? `Zero sleep, plus one ${early.t.split(" → ")[0]} takeoff` : "Zero sleep. Goodnight from seat 14A"}</div>` },

  { bg: "linear-gradient(#f8e3b4, #f2cf95)", fg: "#232842", lab: "Distance", dur: 6600,
    draw: () => `<div class="ttl up">${PCT >= 100 ? `${(PCT / 100).toFixed(1)}×` : `${PCT}%`} <i>around Earth</i></div><svg style="position:absolute;left:11cqw;top:49cqw;width:78cqw;overflow:visible" viewBox="-60 -60 120 120"><defs><radialGradient id="oc" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#cfe0e8"/><stop offset="1" stop-color="#86a9c2"/></radialGradient><radialGradient id="sh" cx=".35" cy=".3" r=".8"><stop offset=".55" stop-color="#232842" stop-opacity="0"/><stop offset="1" stop-color="#232842" stop-opacity=".28"/></radialGradient></defs><ellipse cy="53" rx="26" ry="2.6" fill="#a9742f" opacity=".2"/><circle r="41" fill="url(#oc)"/><g id="gl"></g><circle r="41" fill="url(#sh)"/><circle r="52" fill="none" stroke="#232842" stroke-opacity=".2" stroke-width=".7"/><circle id="rg" r="52" fill="none" stroke="#d9765a" stroke-width="1.8" stroke-linecap="round" transform="rotate(-90)" pathLength="100" stroke-dasharray="0 100"/><g id="op">${plane(.72, "#232842")}</g></svg>
      <div class="foot"><div class="num" id="nn">0</div><p>miles flown</p></div>`,
    tick: (t, el) => { const k = ease((t - 500) / 3600), a = k * PCT / 100 * 360 - 90, r = a * Math.PI / 180; el.querySelector("#rg").setAttribute("stroke-dasharray", `${Math.min(100, k * PCT)} 100`); el.querySelector("#op").setAttribute("transform", `translate(${52 * Math.cos(r)} ${52 * Math.sin(r)}) rotate(${a + 90})`); number(el.querySelector("#nn"), k * TOTAL);
      const p = d3.geoOrthographic().scale(41).translate([0, 0]).rotate([100 - t / 90, -20]); el.querySelector("#gl").innerHTML = `<path d="${d3.geoPath(p)(MAP.land) || ""}" fill="#f7efdf"/>`; } },

  { bg: "linear-gradient(#f4cdb9, #e9ad97)", fg: "#232842", lab: "The end", dur: 0,
    draw: () => `${reduce ? "" : Array.from({ length: 22 }, (_, i) => `<i class="conf" style="left:${(i * 31 + 3) % 100}%;background:${["#f8e3b4", "#d9765a", "#c4bcd9", "#fffaf0", "#9fbccd"][i % 5]};animation-delay:-${(i * .83) % 7}s;animation-duration:${6 + i % 5 * .9}s;scale:${.7 + i % 3 * .3}"></i>`).join("")}
      <div class="ttl up">${UP ? "So far, <i>so good</i>" : "What <i>a year</i>"}</div><div class="pass"><header><span>Boarding pass</span><span>${Y}</span></header><h3 style="font-size:${Math.min(17, 66 / (Math.max(1, who.length) * .47)).toFixed(1)}cqw">${esc(who)}</h3>
      <dl><div><dt>Miles</dt><dd>${fmt(TOTAL)}</dd></div><div><dt>Flights</dt><dd>${F.length}</dd></div><div><dt>Airlines</dt><dd>${AIRS.length}</dd></div><div><dt>Home base</dt><dd class="city">${esc(city(PORTS[0][0]))}</dd></div><div><dt>Airports</dt><dd>${PORTS.length}</dd></div><div><dt>Red-eyes</dt><dd>${RED}</dd></div></dl><div class="cut"></div><div class="code"></div></div>
      <div class="acts">${window.STORY_LOG ? `<a class="up" style="--d:1.1s" id="toLog" href="${STORY_LOG}">See my flight log</a>` : ""}<div class="row2 up" style="--d:1.3s">${window.STORY_MAKE ? `<a href="${STORY_MAKE}" target="_blank" rel="noopener">Make yours</a>` : ""}<button id="again" type="button">Watch again</button></div></div>` },
].filter(s => !s.skip);
if (!F.length) SC.splice(0, SC.length, { bg: "linear-gradient(#cfdfe8, #f3d9c6)", fg: "#232842", lab: "Ready for takeoff", dur: 0, draw: () => `<div class="ttl up" style="top:74cqw;text-align:center">Ready for <i>takeoff</i></div><div class="cap up" style="--d:.6s;text-align:center">Add a flight to begin</div><svg class="up" style="position:absolute;left:40cqw;top:108cqw;width:20cqw" viewBox="-12 -10 23 20">${plane(1, "#232842")}</svg>` });

/* the map is drawn once and reused */
const MAP = F.length && (() => {
  const W = 360, H = 640, land = topojson.feature(WORLD, WORLD.objects.countries), codes = Object.keys(AP).filter(c => PORTS.some(p => p[0] === c)), lo = codes.map(c => AP[c].lon), la = codes.map(c => AP[c].lat);
  // fit to the airports, with some room for a single short hop; world trips get a globe-like flat map
  const cx = (Math.min(...lo) + Math.max(...lo)) / 2, cy = (Math.min(...la) + Math.max(...la)) / 2, sx = Math.max(9, Math.max(...lo) - Math.min(...lo)) / 2, sy = Math.max(5, Math.max(...la) - Math.min(...la)) / 2, world = sx > 45 || sy > 28;
  const pj = (world ? d3.geoNaturalEarth1() : d3.geoMercator()).rotate([-cx, 0]).fitExtent(world ? [[34, 210], [W - 34, 430]] : [[66, 196], [W - 66, 442]], { type: "MultiPoint", coordinates: [[cx - sx, cy - sy], [cx + sx, cy + sy], [cx - sx, cy + sy], [cx + sx, cy - sy]] }).clipExtent([[-20, -20], [W + 20, H + 20]]), path = d3.geoPath(pj), P = Object.fromEntries(codes.map(c => [c, pj([AP[c].lon, AP[c].lat])])), seen = {};
  const arcs = F.map((f, i) => { const k = [f.from, f.to].sort().join("-"), n = seen[k] = (seen[k] || 0) + 1, A = P[f.from], B = P[f.to], dx = B[0] - A[0], dy = B[1] - A[1], s = (f.from < f.to ? 1 : -1) * (n % 2 ? 1 : -1), b = (.12 + .055 * ((n - 1) % 6 + 1)) * s; return `<path class="arc" d="M${A} Q${(A[0] + B[0]) / 2 - dy * b},${(A[1] + B[1]) / 2 + dx * b} ${B}" fill="none" stroke="${soft(f.air, .08)}" stroke-width="2.4" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="1.02"/>`; }).join("");
  const named = new Set(PORTS.slice(0, 9).map(p => p[0]));
  const spots = codes.length > 5 && window.PLACE_LABELS ? PLACE_LABELS([...named].map(c => P[c]), 24, 11, 9, W, H) : null;
  const lab = codes.map(c => { const [x, y] = P[c], spot = spots && named.has(c) ? spots[[...named].indexOf(c)] : null, near = codes.find(o => o !== c && Math.hypot(P[o][0] - x, P[o][1] - y) < 40), left = near ? P[near][0] > x : x > W - 80; return `<g><circle cx="${x}" cy="${y}" r="4" fill="#faf5ec" stroke="#232842" stroke-width="1.8"/><text class="apt"${named.has(c) ? "" : " hidden"} x="${spot ? spot.x : x + (left ? -9 : 9)}" y="${spot ? spot.y : y + (near && !left ? 14 : 4)}" text-anchor="${spot ? spot.anchor : left ? "end" : "start"}">${c}</text></g>`; }).join("");
  const html = `<svg class="mapbox" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><path d="${path(land)}" fill="#f7f0e3" stroke="#a9bfcb" stroke-width="${world ? .4 : .9}"/><path d="${path(topojson.mesh(US, US.objects.states, (a, b) => a !== b))}" fill="none" stroke="#e4d8c3" stroke-width="${world ? .3 : .9}"/>${arcs}${lab}<g id="mp"><path d="${PLANE}" fill="#232842" stroke="#faf5ec" stroke-width="1.6" stroke-linejoin="round" paint-order="stroke"/></g></svg><div class="veil"></div>
    <div class="ttl"><i id="mm" style="display:inline-block;padding:.1em .3em;margin:-.1em -.3em"></i></div><div class="foot"><div class="num" id="nn">0</div><p>miles and counting</p></div>`;
  const cum = F.map((_, i) => F.slice(0, i).reduce((s, f) => s + f.mi, 0)), FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return { land, html, tick(t, el) { const k = Math.max(0, Math.min(F.length - .0001, (t - 1000) / STEP)), i = Math.floor(k), p = ease(k - i), A = el.querySelectorAll(".arc"); A.forEach((a, j) => { a.style.strokeDashoffset = j < i ? 0 : j === i ? 1 - p + (p ? 0 : .02) : 1.02; a.style.opacity = j < i ? .85 : 1; });
      const L = A[i].getTotalLength(), q = A[i].getPointAtLength(L * p), q2 = A[i].getPointAtLength(Math.min(L, L * p + 1)), q1 = A[i].getPointAtLength(Math.max(0, L * p - 1)); el.querySelector("#mp").setAttribute("transform", `translate(${q.x} ${q.y}) rotate(${Math.atan2(q2.y - q1.y, q2.x - q1.x) * 180 / Math.PI}) scale(1.25)`);
      const m = FULL[F[i].m], e = el.querySelector("#mm"); if (e.textContent !== m) { e.textContent = m; if (!reduce) e.animate([{ opacity: 0, transform: "translateY(3cqw)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }); } number(el.querySelector("#nn"), cum[i] + F[i].mi * p); } };
})();

/* ---------- player ---------- */
const $ = id => document.getElementById(id), frame = $("frame"), stage = $("stage");
$("ini").textContent = (first[0] || "✈").toUpperCase(); $("nm").textContent = first.toLowerCase() || "my flights"; $("bars").innerHTML = SC.map(() => "<span><i></i></span>").join("");
const fills = [...$("bars").querySelectorAll("i")]; let cur = -1, t = 0, last = 0, paused = false, el = null;
const fitTitle = el => el.querySelectorAll(".ttl, .cover").forEach(x => { const k = x.clientWidth / x.scrollWidth; if (k < 1) x.style.fontSize = parseFloat(getComputedStyle(x).fontSize) * k * .98 + "px"; }) || el.querySelectorAll(".city").forEach(x => { // long city names shrink a little, then use two lines
  const k = x.clientWidth / x.scrollWidth; if (!(k < 1)) return; const z = parseFloat(getComputedStyle(x).fontSize); if (k > .68 || !/[\s-]/.test(x.textContent)) { x.style.fontSize = z * k * .98 + "px"; return; }
  x.classList.add("two"); const k2 = x.clientWidth / x.scrollWidth; if (k2 < 1) x.style.fontSize = parseFloat(getComputedStyle(x).fontSize) * k2 * .98 + "px"; });
// "See my flight log": inside the flight log page, scroll up to its map; inside the maker, switch to the log preview; on its own, follow the link
function openLog(e) {
  if (window.self === window.top) return;
  try { const P = window.parent.document, tab = P.getElementById("tLog"), map = P.querySelector(".mapcard"); if (tab) tab.click(); else if (map) { const y = map.getBoundingClientRect().top; map.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); setTimeout(() => { if (Math.abs(map.getBoundingClientRect().top - y) < 5) map.scrollIntoView(); }, 450); } else { e.currentTarget.target = "_top"; return; } e.preventDefault(); } catch (x) { e.currentTarget.target = "_top"; }
}
function show(i) {
  i = Math.max(0, Math.min(SC.length - 1, i)); const s = SC[i], old = el, back = i < cur; cur = i; t = 0;
  el = document.createElement("div"); el.className = "scene " + (s.cls || ""); el.style.cssText = `--bg:${s.bg};--fg:${s.fg};--wx:${back ? "12%" : "88%"}`; el.innerHTML = s.draw(); stage.append(el); fitTitle(el);
  if (old) { [...stage.children].slice(0, -2).forEach(x => x.remove()); old.classList.add("under");
    // the old scene empties first (its background stays), then the new one fades in: the two are never readable at once
    [...old.children].forEach(c => c.animate([{ opacity: getComputedStyle(c).opacity }, { opacity: 0 }], { duration: reduce ? 1 : 200, easing: "ease-out", fill: "forwards" })); setTimeout(() => old.remove(), 900); }
  frame.classList.toggle("end", !s.dur); frame.style.setProperty("--bg", s.bg); frame.style.setProperty("--fg", s.fg); $("lab").textContent = s.lab; fills.forEach((f, j) => f.style.width = j < i ? "100%" : "0");
  const log = el.querySelector("#toLog"); if (log) log.onclick = openLog;
  const again = el.querySelector("#again"); if (again) again.onclick = () => { setPaused(false); show(0); };
  if (reduce) t = 1e5; if (s.tick) s.tick(t, el); if (reduce) t = 0;
}
function loop(now) {
  const s = SC[cur]; if (!paused) { t += Math.min(100, now - last); if (s.tick && !reduce) s.tick(t, el); fills[cur].style.width = s.dur ? Math.min(100, t / s.dur * 100) + "%" : "100%"; if (s.dur && t >= s.dur) show(cur + 1); }
  last = now; requestAnimationFrame(loop);
}
function setPaused(p) { if (p === paused) return; paused = p; $("paused").hidden = !p; el.getAnimations({ subtree: true }).forEach(a => p ? a.pause() : a.play()); }
let timer, held = false;
[["tp", -1], ["tn", 1]].forEach(([id, dir]) => { const e = $(id);
  e.addEventListener("pointerdown", () => { held = false; timer = setTimeout(() => { held = true; setPaused(true); }, 220); });
  e.addEventListener("pointerup", () => { clearTimeout(timer); if (held) { held = false; setPaused(false); } else { setPaused(false); show(cur + dir); } });
  ["pointerleave", "pointercancel"].forEach(n => e.addEventListener(n, () => { clearTimeout(timer); if (held) { held = false; setPaused(false); } })); e.addEventListener("contextmenu", x => x.preventDefault()); });
frame.addEventListener("keydown", e => { if (e.target !== frame) return; if (e.key === "ArrowRight") { setPaused(false); show(cur + 1); } else if (e.key === "ArrowLeft") { setPaused(false); show(cur - 1); } else if (e.key === " ") setPaused(!paused); else return; e.preventDefault(); });
const at = /[#&]s(\d+)(?:@(\d+))?$/.exec(location.hash); // #s3 opens scene 3; #s3@2500 freezes it at 2.5 seconds (for checking)
document.fonts.ready.then(() => { show(at ? +at[1] : 0); if (at && at[2]) { t = +at[2]; if (SC[cur].tick) SC[cur].tick(t, el); setPaused(true); $("paused").hidden = true; el.getAnimations({ subtree: true }).forEach(a => a.currentTime = t); fills[cur].style.width = "50%"; } requestAnimationFrame(n => { last = n; loop(n); }); });
