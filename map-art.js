/* xData map art
   Detailed, layered SVG scenery for the under-18 planet maps and the 18+ orbital courtroom maps.
   Loaded by index.html after the XArt script and before the app script, so it upgrades
   XArt.scene / XArt.route / XArt.gate / XArt.goal without touching the app logic.
   All colours that belong to a theme come from css/maps-base.css, css/maps-youth.css and css/maps-adult.css. */
(function (root) {
  'use strict';
  const A = root.XArt;
  if (!A || A.__detailedMaps) return;
  A.__detailedMaps = true;
  const orig = { scene: A.scene, goal: A.goal, gate: A.gate, route: A.route };
  let uid = 0;

  /* ---------- helpers ---------- */
  const r1 = v => Math.round(v * 10) / 10;
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function blob(cx, cy, r, rand, pts) {
    pts = pts || 9;
    const P = [];
    for (let i = 0; i < pts; i++) { const a = i / pts * Math.PI * 2, rr = r * (.62 + rand() * .55); P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .8]); }
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const m0 = mid(P[pts - 1], P[0]);
    let d = 'M' + r1(m0[0]) + ' ' + r1(m0[1]);
    for (let i = 0; i < pts; i++) { const p = P[i], m = mid(P[i], P[(i + 1) % pts]); d += 'Q' + r1(p[0]) + ' ' + r1(p[1]) + ' ' + r1(m[0]) + ' ' + r1(m[1]); }
    return d + 'Z';
  }
  const poly = pts => 'M' + pts.map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z';

  /* ---------- planet worlds (under 18) ---------- */
  const ORDER = ['planet-data', 'planet-signal', 'planet-prism', 'planet-chat', 'planet-harbour'];
  const WORLDS = {
    'planet-data': { name: 'GARDEN', kind: 'terra', pal: ['#d9ffe6', '#2fb36c', '#093a3d', '#62f4a0'], land: '#6fd58a', shelf: '#9bf2c4', bg: ['#173a78', '#050a1a'], neb: ['#2fd68a', '#2a6bff'] },
    'planet-signal': { name: 'BEACON', kind: 'terra', pal: ['#d6efff', '#2d84df', '#08215f', '#62d8ff'], land: '#cfe9ff', shelf: '#7fd0ff', bg: ['#10306f', '#040918'], neb: ['#2aa6ff', '#6a4dff'] },
    'planet-prism': { name: 'PRISM', kind: 'crystal', pal: ['#f4dcff', '#9358dc', '#2a1163', '#ff7bd8'], bg: ['#2a1560', '#06040f'], neb: ['#d44bff', '#4b7bff'] },
    'planet-chat': { name: 'LUMA', kind: 'gas', pal: ['#ffe9b8', '#e8907c', '#4c2a69', '#ffbc73'], bg: ['#3a1f62', '#07040f'], neb: ['#ff8a5b', '#a14bff'] },
    'planet-harbour': { name: 'HARBOUR', kind: 'ice', pal: ['#c9fff6', '#2ba0b2', '#0d2b57', '#7cf0ff'], bg: ['#123a6a', '#040a18'], neb: ['#2fe0d0', '#4a6bff'] }
  };

  /* surface detail, drawn inside the planet's clip circle */
  function surface(kind, cx, cy, r, pal, rand, o) {
    let t = '';
    if (kind === 'terra') {
      const land = o.land || '#58cc7a', shelf = o.shelf || pal[3];
      for (let i = 0; i < 6; i++) {
        const bx = cx + (rand() - .5) * r * 1.5, by = cy + (rand() - .5) * r * 1.4, br = r * (.2 + rand() * .22), d = blob(bx, by, br, rand, 9);
        t += '<path d="' + d + '" fill="' + shelf + '" stroke="' + shelf + '" stroke-width="' + r1(r * .06) + '" stroke-linejoin="round" opacity=".4"/>' +
          '<path d="' + d + '" fill="' + land + '"/>' +
          '<path d="' + blob(bx + br * .12, by + br * .1, br * .5, rand, 7) + '" fill="#000" opacity=".16"/>';
      }
      t += '<ellipse cx="' + cx + '" cy="' + r1(cy - r * .98) + '" rx="' + r1(r * .6) + '" ry="' + r1(r * .2) + '" fill="#fff" opacity=".8"/>' +
        '<ellipse cx="' + cx + '" cy="' + r1(cy + r * .98) + '" rx="' + r1(r * .5) + '" ry="' + r1(r * .16) + '" fill="#fff" opacity=".55"/><g class="drift">';
      for (let i = 0; i < 7; i++) {
        const x = cx - r + rand() * r * 1.6, y = cy - r * .8 + rand() * r * 1.6, w = r * (.25 + rand() * .3);
        t += '<path d="M' + r1(x) + ' ' + r1(y) + ' q' + r1(w * .3) + ' ' + r1(-w * .22) + ' ' + r1(w * .6) + ' 0 t' + r1(w * .6) + ' 0" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="' + r1(r * .05 + 1) + '" stroke-linecap="round"/>';
      }
      t += '</g>';
      for (let i = 0; i < 18; i++) {
        const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r * .9, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
        if ((x - cx) + (y - cy) > r * .45) t += '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r=".9" fill="#ffe9a0" opacity=".9"/>';
      }
    } else if (kind === 'gas') {
      const cols = [pal[0], pal[1], pal[2], pal[3], pal[1], pal[0]], bands = 11;
      t += '<g class="drift">';
      for (let i = 0; i < bands; i++) {
        const y = cy - r + (i + .5) * (2 * r / bands), w = 2 * r / bands * (.9 + rand() * 1.2);
        t += '<path d="M' + r1(cx - r - 6) + ' ' + r1(y) + ' Q' + r1(cx - r * .5) + ' ' + r1(y - 6 + rand() * 12) + ' ' + r1(cx) + ' ' + r1(y) + ' T' + r1(cx + r + 6) + ' ' + r1(y) + '" fill="none" stroke="' + cols[i % cols.length] + '" stroke-width="' + r1(w) + '" opacity="' + r1(.18 + rand() * .34) + '"/>';
      }
      t += '</g><ellipse cx="' + r1(cx + r * .25) + '" cy="' + r1(cy + r * .3) + '" rx="' + r1(r * .22) + '" ry="' + r1(r * .11) + '" fill="' + pal[3] + '" opacity=".6"/>' +
        '<ellipse cx="' + r1(cx + r * .25) + '" cy="' + r1(cy + r * .3) + '" rx="' + r1(r * .13) + '" ry="' + r1(r * .06) + '" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/>';
    } else if (kind === 'crystal') {
      for (let i = 0; i < 12; i++) {
        const p = () => { const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; };
        const a = p(), b = [a[0] + (rand() - .5) * r * .8, a[1] + (rand() - .5) * r * .8], c = [a[0] + (rand() - .5) * r * .8, a[1] + (rand() - .5) * r * .8];
        t += '<path d="' + poly([a, b, c]) + '" fill="#fff" opacity="' + r1(.04 + rand() * .16) + '" stroke="' + pal[3] + '" stroke-opacity=".45" stroke-width=".8"/>';
      }
      for (let i = 0; i < 4; i++) {
        const x = cx - r * .6 + rand() * r * 1.2, y = cy - r * .6 + rand() * r * 1.2;
        t += '<path d="M' + r1(x) + ' ' + r1(y) + ' l' + r1((rand() - .3) * r * .7) + ' ' + r1((rand() - .3) * r * .7) + ' l' + r1((rand() - .5) * r * .5) + ' ' + r1(rand() * r * .5) + '" fill="none" stroke="' + pal[3] + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>';
      }
    } else { /* ice / rock moon */
      const n = Math.max(5, Math.round(r / 5));
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r * .82, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, cr = r * (.07 + rand() * .15);
        t += '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(cr) + '" fill="#000" opacity=".2"/><circle cx="' + r1(x - cr * .18) + '" cy="' + r1(y - cr * .18) + '" r="' + r1(cr) + '" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.1"/>';
      }
      if (o.lights) for (let i = 0; i < 10; i++) { t += '<circle cx="' + r1(cx + r * (.1 + i * .06)) + '" cy="' + r1(cy + r * (.2 + (i % 3) * .08)) + '" r="1" fill="#ffe9a0"/>'; }
    }
    return t;
  }
  function planet(cx, cy, r, kind, pal, rand, o) {
    o = o || {};
    const id = 'pl' + (++uid);
    return '<defs>' +
      '<radialGradient id="' + id + 'g" cx=".34" cy=".3" r=".86"><stop offset="0" stop-color="' + pal[0] + '"/><stop offset=".4" stop-color="' + pal[1] + '"/><stop offset="1" stop-color="' + pal[2] + '"/></radialGradient>' +
      '<radialGradient id="' + id + 'a"><stop offset=".8" stop-color="' + pal[3] + '" stop-opacity="0"/><stop offset=".85" stop-color="' + pal[3] + '" stop-opacity=".55"/><stop offset="1" stop-color="' + pal[3] + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + 's" cx=".3" cy=".27" r=".98"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>' +
      '<clipPath id="' + id + 'c"><circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '"/></clipPath></defs>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r * 1.22) + '" fill="url(#' + id + 'a)"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="url(#' + id + 'g)"/>' +
      '<g clip-path="url(#' + id + 'c)">' + surface(kind, cx, cy, r, pal, rand, o) + '</g>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="url(#' + id + 's)"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r - .8) + '" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.6"/>';
  }
  function ringSet(cx, cy, rx, ry, rot, pal) {
    const id = 'rg' + (++uid);
    const rings = [[1, 11, .5, pal[0]], [.84, 5, .42, pal[3]], [.7, 14, .28, pal[1]], [.58, 3, .5, pal[0]]];
    let e = '';
    rings.forEach(q => { e += '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx * q[0]) + '" ry="' + r1(ry * q[0]) + '" fill="none" stroke="' + q[3] + '" stroke-width="' + q[1] + '" stroke-opacity="' + q[2] + '"/>'; });
    const tf = 'rotate(' + rot + ' ' + r1(cx) + ' ' + r1(cy) + ')';
    return {
      back: '<g transform="' + tf + '">' + e + '</g>',
      front: '<defs><clipPath id="' + id + '"><rect x="' + r1(cx - rx - 20) + '" y="' + r1(cy) + '" width="' + r1(rx * 2 + 40) + '" height="' + r1(ry + 30) + '"/></clipPath></defs><g transform="' + tf + '"><g clip-path="url(#' + id + ')">' + e + '</g></g>'
    };
  }

  /* ---------- props ---------- */
  function station(x, y, s, rot, acc) {
    const id = 'st' + (++uid);
    let g = '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(rot) + ') scale(' + s + ')">' +
      '<defs><linearGradient id="' + id + 'p" x2="0" y2="1"><stop offset="0" stop-color="#3b6df0"/><stop offset="1" stop-color="#10236e"/></linearGradient>' +
      '<radialGradient id="' + id + 'h" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7d8bb5"/></radialGradient></defs>' +
      '<rect x="-64" y="-3" width="128" height="6" rx="2" fill="#7f8db3" stroke="#0a1030" stroke-width="1.5"/>';
    [-62, -40, 20, 42].forEach(px => {
      g += '<rect x="' + px + '" y="-17" width="20" height="34" rx="1.5" fill="url(#' + id + 'p)" stroke="#0a1030" stroke-width="1.5"/>' +
        '<path d="M' + (px + 7) + ' -17v34M' + (px + 13) + ' -17v34M' + px + ' 0h20" stroke="#9cc4ff" stroke-opacity=".55" stroke-width=".8"/>';
    });
    g += '<rect x="-5" y="-23" width="10" height="9" rx="2" fill="#a9b4d6" stroke="#0a1030" stroke-width="1.5"/><rect x="-5" y="14" width="10" height="9" rx="2" fill="#a9b4d6" stroke="#0a1030" stroke-width="1.5"/>' +
      '<circle r="13" fill="url(#' + id + 'h)" stroke="#0a1030" stroke-width="2"/><circle r="8" fill="none" stroke="' + acc + '" stroke-width="2"/><circle r="4" fill="' + acc + '"/>' +
      '<path d="M0 -23V-35" stroke="#0a1030" stroke-width="1.6"/><circle cy="-36" r="2.2" fill="' + acc + '"/></g>';
    return g;
  }
  function isoBox(x, y, a, c, cols, glow) {
    const b = a * .52;
    const t = [[x, y - c - b], [x + a, y - c], [x, y - c + b], [x - a, y - c]];
    const l = [[x - a, y - c], [x, y - c + b], [x, y + b], [x - a, y]];
    const rr = [[x, y - c + b], [x + a, y - c], [x + a, y], [x, y + b]];
    const face = (pts, fill) => '<path d="' + poly(pts) + '" fill="' + fill + '" stroke="' + cols[3] + '" stroke-opacity=".55" stroke-width="1" stroke-linejoin="round"/>';
    let s = glow ? '<ellipse cx="' + r1(x) + '" cy="' + r1(y + b) + '" rx="' + r1(a * 1.5) + '" ry="' + r1(b * 1.7) + '" fill="' + cols[3] + '" opacity=".22"/>' : '';
    s += face(l, cols[1]) + face(rr, cols[2]) + face(t, cols[0]);
    [.3, .55, .8].forEach(f => {
      const p0 = [l[0][0], l[0][1] + (l[3][1] - l[0][1]) * f], p1 = [l[1][0], l[1][1] + (l[2][1] - l[1][1]) * f];
      s += '<path d="M' + r1(p0[0] + 3) + ' ' + r1(p0[1]) + 'L' + r1(p1[0] - 2) + ' ' + r1(p1[1]) + '" stroke="' + cols[3] + '" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>';
    });
    return s;
  }
  function crystal(x, y, h, w, cols) {
    const L = [[x, y - h], [x - w, y - h * .55], [x - w * .7, y], [x, y + h * .12]];
    const R = [[x, y - h], [x + w, y - h * .55], [x + w * .7, y], [x, y + h * .12]];
    const T = [[x, y - h], [x - w, y - h * .55], [x, y - h * .38], [x + w, y - h * .55]];
    return '<ellipse cx="' + r1(x) + '" cy="' + r1(y + 2) + '" rx="' + r1(w * 1.5) + '" ry="' + r1(w * .45) + '" fill="' + cols[3] + '" opacity=".28"/>' +
      '<path d="' + poly(L) + '" fill="' + cols[1] + '"/><path d="' + poly(R) + '" fill="' + cols[2] + '"/><path d="' + poly(T) + '" fill="' + cols[0] + '" opacity=".95"/>' +
      '<path d="' + poly(L) + poly(R) + '" fill="none" stroke="' + cols[3] + '" stroke-opacity=".6" stroke-width="1" stroke-linejoin="round"/>' +
      '<path d="M' + r1(x) + ' ' + r1(y - h) + 'L' + r1(x) + ' ' + r1(y + h * .12) + '" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>';
  }
  function rock(x, y, r, rand) {
    return '<path d="' + blob(x, y, r, rand, 7) + '" fill="#6b6a86" stroke="#2a2a46" stroke-width="1"/><path d="' + blob(x - r * .2, y - r * .22, r * .55, rand, 6) + '" fill="#b4b3d0" opacity=".55"/>';
  }
  function ship(x, y, s, rot, acc) {
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + r1(rot) + ') scale(' + s + ')"><ellipse cy="19" rx="4" ry="7" fill="' + acc + '" opacity=".7"/>' +
      '<path d="M0-22 6-6 16 10 7 8 5 18 0 14-5 18-7 8-16 10-6-6Z" fill="#dfe8ff" stroke="#0a1030" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M-6 6 6 6M0-14V10" stroke="#8a97c4" stroke-width="1.2"/><ellipse cy="-8" rx="3" ry="6" fill="' + acc + '"/></g>';
  }
  function bubble(x, y, w, h, acc, dots) {
    let s = '<g opacity=".9"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r1(h * .38) + '" fill="' + acc + '" fill-opacity=".18" stroke="' + acc + '" stroke-width="1.6"/>' +
      '<path d="M' + r1(x + w * .22) + ' ' + (y + h) + 'l-5 9 12-9" fill="' + acc + '" fill-opacity=".18" stroke="' + acc + '" stroke-width="1.6" stroke-linejoin="round"/>';
    for (let i = 0; i < dots; i++) s += '<circle cx="' + r1(x + w * (.3 + i * .2)) + '" cy="' + r1(y + h / 2) + '" r="2.4" fill="' + acc + '"/>';
    return s + '</g>';
  }
  function pylon(x, y, s, acc, cols) {
    let g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + isoBox(0, 0, 9, 46, cols, true) + '<path d="M0-52V-72" stroke="#cfe9ff" stroke-width="2"/><circle cy="-74" r="3" fill="' + acc + '"/>';
    [0, 1, 2].forEach(k => { g += '<ellipse cy="-72" rx="' + (14 + k * 10) + '" ry="' + (5 + k * 3.5) + '" fill="none" stroke="' + acc + '" stroke-width="1.6" opacity="' + r1(.7 - k * .2) + '"/>'; });
    return g + '</g>';
  }
  function padlock(x, y, acc) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-7-2v-5a7 7 0 0 1 14 0v5" fill="none" stroke="' + acc + '" stroke-width="2.4"/><rect x="-10" y="-2" width="20" height="15" rx="3" fill="' + acc + '" opacity=".9"/><circle cy="5" r="2.2" fill="#0a2a22"/></g>';
  }

  /* ---------- planet map scene ---------- */
  function planetScene(key, H, variant) {
    const W = WORLDS[key], idx = Math.max(0, ORDER.indexOf(key)), v = Math.abs(Number(variant) || 0);
    const rand = rng(hash(key + '|' + H + '|' + v));
    const sec = WORLDS[ORDER[(idx + 1 + v) % ORDER.length]], ter = WORLDS[ORDER[(idx + 2 + v) % ORDER.length]];
    const u = 'ps' + (++uid), acc = W.pal[3];
    const tiles = Math.max(1, Math.round(H / 520)), Ht = H / tiles;
    let s = '<defs><linearGradient id="' + u + 'b" x2="0" y2="1"><stop offset="0" stop-color="' + W.bg[0] + '"/><stop offset=".55" stop-color="' + W.bg[1] + '"/><stop offset="1" stop-color="#02040c"/></linearGradient>' +
      '<filter id="' + u + 'f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="20"/></filter></defs>' +
      '<rect width="480" height="' + H + '" fill="url(#' + u + 'b)"/><g filter="url(#' + u + 'f)">';
    for (let k = 0; k < tiles * 3; k++) {
      s += '<ellipse cx="' + r1(rand() * 480) + '" cy="' + r1(rand() * H) + '" rx="' + r1(110 + rand() * 90) + '" ry="' + r1(40 + rand() * 50) + '" fill="' + W.neb[k % 2] + '" opacity="' + r1(.14 + rand() * .14) + '" transform="rotate(' + r1(-40 + rand() * 80) + ' 240 ' + r1(H / 2) + ')"/>';
    }
    s += '</g>';
    const stars = Math.round(H * .24);
    for (let i = 0; i < stars; i++) {
      const tw = i % 9 === 0, rr = .5 + Math.pow(rand(), 3) * 1.7;
      s += '<circle cx="' + r1(rand() * 480) + '" cy="' + r1(rand() * H) + '" r="' + r1(rr) + '" fill="' + (i % 7 === 0 ? acc : '#fff') + '" opacity="' + r1(.35 + rand() * .6) + '"' + (tw ? ' class="tw" style="animation-delay:-' + r1(rand() * 4) + 's"' : '') + '/>';
    }
    for (let i = 0; i < Math.max(3, tiles * 3); i++) {
      const x = rand() * 460 + 10, y = rand() * (H - 20) + 10;
      s += '<path class="tw" style="animation-delay:-' + r1(rand() * 4) + 's" d="M' + r1(x) + ' ' + r1(y - 6) + 'L' + r1(x + 1.2) + ' ' + r1(y - 1.2) + 'L' + r1(x + 6) + ' ' + r1(y) + 'L' + r1(x + 1.2) + ' ' + r1(y + 1.2) + 'L' + r1(x) + ' ' + r1(y + 6) + 'L' + r1(x - 1.2) + ' ' + r1(y + 1.2) + 'L' + r1(x - 6) + ' ' + r1(y) + 'L' + r1(x - 1.2) + ' ' + r1(y - 1.2) + 'Z" fill="#fff" opacity=".85"/>';
    }
    s += '<g class="scn3d">';
    for (let t = 0; t < tiles; t++) {
      const y0 = t * Ht, mir = t % 2 === 1, X = x => mir ? 480 - x : x, Y = f => y0 + f * Ht;
      const px = X(22), py = Y(.3), pr = 96 + rand() * 22;
      [36, 78, 132].forEach((d, i) => { s += '<circle cx="' + r1(px) + '" cy="' + r1(py) + '" r="' + r1(pr + d) + '" fill="none" stroke="' + acc + '" stroke-opacity="' + r1(.24 - i * .05) + '" stroke-dasharray="3 9"/>'; });
      s += planet(px, py, pr, W.kind, W.pal, rand, W);
      const gx = X(438), gy = Y(.68), gr = 54 + rand() * 12, rs = ringSet(gx, gy, gr * 2.1, gr * .5, mir ? 18 : -18, sec.pal);
      s += rs.back + planet(gx, gy, gr, 'gas', sec.pal, rand) + rs.front;
      s += planet(X(402), Y(.13), 19 + rand() * 6, 'ice', ter.pal, rand) + planet(X(84), Y(.87), 15 + rand() * 5, 'ice', sec.pal, rand, { lights: key === 'planet-harbour' });
      s += station(X(448), Y(.4), .72, -18 + rand() * 36, acc);
      for (let k = 0; k < 14; k++) {
        const f = k / 13, rx = X(250 + f * 210), ry = Y(.5) + Math.sin(f * 5) * 16 - f * 22;
        s += rock(rx, ry, 2.4 + rand() * 4.2, rand);
      }
      const p1 = [X(68), Y(.66)], p2 = [X(380), Y(.27)];
      if (key === 'planet-data') {
        const c = ['#c9ffd9', '#2fb36c', '#0f6b52', '#62f4a0'];
        s += isoBox(p1[0] - 4, p1[1] + 14, 15, 18, c, true) + isoBox(p1[0] + 2, p1[1] - 6, 15, 18, c, true) + isoBox(p2[0], p2[1], 12, 15, c, true) + padlock(p2[0] - 4, p2[1] - 14, '#eafff1');
      } else if (key === 'planet-signal') {
        const c = ['#d6efff', '#2d84df', '#143e99', '#62d8ff'];
        s += pylon(p1[0], p1[1] + 20, 1, acc, c) + pylon(p2[0], p2[1] + 14, .72, acc, c);
      } else if (key === 'planet-prism') {
        const c = ['#f4dcff', '#b46bf0', '#5a2aa8', '#ff7bd8'];
        s += crystal(p1[0] - 16, p1[1] + 14, 52, 15, c) + crystal(p1[0] + 10, p1[1] + 20, 38, 12, c) + crystal(p1[0] - 36, p1[1] + 22, 28, 10, c) + crystal(p2[0], p2[1] + 10, 44, 13, c);
        for (let k = 0; k < 6; k++) s += '<path d="M' + r1(p2[0]) + ' ' + r1(p2[1] - 20) + 'L' + r1(p2[0] + 90 * Math.cos(.2 + k * .35)) + ' ' + r1(p2[1] - 20 + 90 * Math.sin(.2 + k * .35)) + '" stroke="' + ['#ff7bd8', '#ffd43b', '#62f4ff', '#a78bfa', '#62f4a0', '#ff8a5b'][k] + '" stroke-width="1.6" opacity=".42"/>';
      } else if (key === 'planet-chat') {
        s += bubble(p1[0] - 34, p1[1] - 8, 66, 34, acc, 3) + bubble(p2[0] - 24, p2[1] - 6, 52, 28, '#ffe9b8', 2) +
          '<path d="M' + r1(p2[0] + 30) + ' ' + r1(p2[1] + 36) + 'c-14-8-18-18-9-20 5-1 8 3 9 5 1-2 4-6 9-5 9 2 5 12-9 20z" fill="#ff7bb0" opacity=".85"/>';
      } else {
        s += ship(p1[0], p1[1], 1.1, 24, acc) + ship(p1[0] + 40, p1[1] + 26, .8, -8, acc) + ship(p2[0], p2[1], .9, 200, acc);
      }
    }
    s += '</g><text x="14" y="18" font-size="9" fill="' + acc + '" opacity=".55" font-family="ui-monospace,Menlo,Consolas,monospace" letter-spacing="2">SECTOR 0' + (v + 1) + ' · ' + W.name + ' GRID</text>' +
      '<text x="466" y="' + (H - 10) + '" text-anchor="end" font-size="9" fill="' + acc + '" opacity=".5" font-family="ui-monospace,Menlo,Consolas,monospace" letter-spacing="2">NAV ' + String(hash(key) % 900 + 100) + '</text>';
    return s;
  }

  /* ---------- orbital courtroom scene (18+) ---------- */
  const SKIN = ['#f1c8a0', '#d9a07a', '#a8704a', '#7a4a2e', '#f6d9bd'];
  const CLOTH = ['#355c9a', '#8d3b4a', '#3d7a5a', '#6b5b95', '#c98b3a', '#4a4f5c', '#a05a2c'];
  const slab = (x, y, w, h, d, top, front, r) => '<rect x="' + x + '" y="' + (y + d) + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + front + '"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 3) + '" fill="' + top + '"/>' +
    '<rect x="' + (x + 1.5) + '" y="' + (y + 1) + '" width="' + (w - 3) + '" height="1.6" rx=".8" fill="#fff" opacity=".28"/>';
  const chair = (x, y, col) => '<rect x="' + x + '" y="' + (y + 3) + '" width="14" height="12" rx="4" fill="#000" opacity=".25"/><rect x="' + x + '" y="' + y + '" width="14" height="12" rx="4" fill="' + col + '"/>' +
    '<rect x="' + (x + 1) + '" y="' + (y - 3) + '" width="12" height="5" rx="2.5" fill="#000" opacity=".28"/><rect x="' + (x + 2) + '" y="' + (y + 1) + '" width="10" height="2" rx="1" fill="#fff" opacity=".22"/>';

  function courtScene(H, variant) {
    const v = Math.abs(Number(variant) || 0) % 3;
    const rand = rng(hash('court|' + H + '|' + v));
    const u = 'ct' + (++uid);
    const ACC = ['#62f4ff', '#ffbc73', '#c9a8ff'][v];
    const PL = [['#b5c8ff', '#7164bc', '#252c66', '#62f4ff'], ['#ffe2a8', '#d77e80', '#4c2a69', '#ffbc73'], ['#9bfff0', '#237d92', '#102b56', '#a78bfa']][v];
    const X0 = 18, W = 444, X1 = X0 + W, TOP = 16, PB = H - 34;
    const lobbyH = H < 420 ? 66 : 92, lobbyTop = PB - lobbyH, midTop = 150;
    const mid = lobbyTop - midTop - 6;
    const wellH = Math.max(70, Math.min(330, Math.round(mid * .56)));
    const wellBottom = Math.min(midTop + wellH, lobbyTop - 8);
    const compact = wellH < 150;
    const galTop = wellBottom + 16, galBottom = lobbyTop - 10;
    const person = (x, y) => '<ellipse cx="' + x + '" cy="' + (y + 4) + '" rx="7.5" ry="4.4" fill="' + CLOTH[(rand() * CLOTH.length) | 0] + '"/><circle cx="' + x + '" cy="' + r1(y - .5) + '" r="4" fill="' + SKIN[(rand() * SKIN.length) | 0] + '"/><path d="M' + (x - 4) + ' ' + r1(y - 1.5) + 'q4-5 8 0" fill="#2b1a12" opacity=".8"/>';
    const laptop = (x, y) => '<rect x="' + x + '" y="' + y + '" width="14" height="9" rx="1" fill="#1c2438"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="12" height="6" fill="' + ACC + '" opacity=".75"/>';
    const papers = (x, y, rot) => '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><rect x="' + x + '" y="' + y + '" width="10" height="13" fill="#f6f1e2" stroke="#bfb494" stroke-width=".6"/><path d="M' + (x + 2) + ' ' + (y + 4) + 'h6M' + (x + 2) + ' ' + (y + 7) + 'h6M' + (x + 2) + ' ' + (y + 10) + 'h4" stroke="#7a7360" stroke-width=".6"/></g>';

    let bg = '<defs>' +
      '<linearGradient id="' + u + 'sp" x2="0" y2="1"><stop offset="0" stop-color="#22336d"/><stop offset=".6" stop-color="#0a1030"/><stop offset="1" stop-color="#04060f"/></linearGradient>' +
      '<pattern id="' + u + 'wd" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#8a5a38"/>' +
      '<rect width="16" height="16" fill="#94613d"/><rect x="16" y="16" width="16" height="16" fill="#94613d"/><rect x="16" width="16" height="16" fill="#80522e"/><rect y="16" width="16" height="16" fill="#80522e"/>' +
      '<g stroke="#5a3820" stroke-width=".7" opacity=".75"><path d="M0 4h16M0 8h16M0 12h16M16 20h16M16 24h16M16 28h16M20 0v16M24 0v16M28 0v16M4 16v16M8 16v16M12 16v16"/></g><path d="M0 0h32v32H0z" fill="none" stroke="#4b2d1a" stroke-width="1"/></pattern>' +
      '<pattern id="' + u + 'mb" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#e8dec9"/><rect width="12" height="12" fill="#cbbfa5"/><rect x="12" y="12" width="12" height="12" fill="#cbbfa5"/><path d="M2 20 8 14 11 16M15 4 20 8" stroke="#a89b80" stroke-width=".6" fill="none" opacity=".7"/></pattern>' +
      '<linearGradient id="' + u + 'cp" x2="1"><stop offset="0" stop-color="#5c1220"/><stop offset=".18" stop-color="#8f1f31"/><stop offset=".5" stop-color="#a3293c"/><stop offset=".82" stop-color="#8f1f31"/><stop offset="1" stop-color="#5c1220"/></linearGradient>' +
      '<linearGradient id="' + u + 'wl" x2="0" y2="1"><stop offset="0" stop-color="#6a4332"/><stop offset="1" stop-color="#3a2219"/></linearGradient>' +
      '<linearGradient id="' + u + 'st" x2="1"><stop offset="0" stop-color="#9a8f7c"/><stop offset=".5" stop-color="#e2d8c3"/><stop offset="1" stop-color="#8b806d"/></linearGradient>' +
      '<linearGradient id="' + u + 'wn" x2="0" y2="1"><stop offset="0" stop-color="#27408a"/><stop offset="1" stop-color="#070b24"/></linearGradient>' +
      '<linearGradient id="' + u + 'br" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a6"/><stop offset=".5" stop-color="#c9a24f"/><stop offset="1" stop-color="#7d5a1f"/></linearGradient>' +
      '<radialGradient id="' + u + 'gl"><stop offset="0" stop-color="#fff0b8" stop-opacity=".55"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + u + 'vg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>' +
      '<radialGradient id="' + u + 'wp" cx=".35" cy=".3"><stop offset="0" stop-color="' + PL[0] + '"/><stop offset=".5" stop-color="' + PL[1] + '"/><stop offset="1" stop-color="' + PL[2] + '"/></radialGradient>' +
      '<linearGradient id="' + u + 'cn" x2="0" y2="1"><stop offset="0" stop-color="' + ACC + '" stop-opacity=".5"/><stop offset="1" stop-color="' + ACC + '" stop-opacity="0"/></linearGradient>' +
      '<clipPath id="' + u + 'pc"><rect x="' + X0 + '" y="' + TOP + '" width="' + W + '" height="' + (PB - TOP) + '" rx="16"/></clipPath></defs>' +
      '<rect width="480" height="' + H + '" fill="url(#' + u + 'sp)"/>';
    for (let i = 0; i < Math.round(H * .18); i++) {
      bg += '<circle cx="' + r1(rand() * 480) + '" cy="' + r1(rand() * H) + '" r="' + r1(.5 + Math.pow(rand(), 3) * 1.5) + '" fill="#fff" opacity="' + r1(.3 + rand() * .6) + '"' + (i % 10 === 0 ? ' class="tw" style="animation-delay:-' + r1(rand() * 4) + 's"' : '') + '/>';
    }
    bg += planet(-26, H * .3, 78, 'gas', PL, rand) + planet(506, H * .72, 64, 'ice', PL, rand);

    let b = '<g class="scn3d">';
    /* floating platform: extruded rim, thrusters */
    b += '<rect x="' + (X0 - 5) + '" y="' + (TOP + 16) + '" width="' + (W + 10) + '" height="' + (PB - TOP) + '" rx="20" fill="#120b08"/>' +
      '<rect x="' + (X0 - 3) + '" y="' + (TOP + 10) + '" width="' + (W + 6) + '" height="' + (PB - TOP) + '" rx="19" fill="#3a2a1d" stroke="#6a5030" stroke-width="1.5"/>' +
      '<rect x="' + (X0 + 6) + '" y="' + (PB + 5) + '" width="' + (W - 12) + '" height="4" rx="2" fill="' + ACC + '" opacity=".55"/>';
    [90, 240, 390].forEach(x => { b += '<rect x="' + (x - 14) + '" y="' + (PB + 14) + '" width="28" height="8" rx="3" fill="#2a2f48"/><ellipse cx="' + x + '" cy="' + (PB + 28) + '" rx="12" ry="7" fill="' + ACC + '" opacity=".55" class="tw"/>'; });
    b += '<g clip-path="url(#' + u + 'pc)"><rect x="' + X0 + '" y="' + TOP + '" width="' + W + '" height="' + (PB - TOP) + '" fill="url(#' + u + 'wd)"/>';

    /* lobby marble and aisle carpet */
    b += '<rect x="' + X0 + '" y="' + lobbyTop + '" width="' + W + '" height="' + (PB - lobbyTop) + '" fill="url(#' + u + 'mb)"/>' +
      '<rect x="' + X0 + '" y="' + (lobbyTop - 3) + '" width="' + W + '" height="5" fill="url(#' + u + 'br)"/>' +
      '<rect x="172" y="128" width="136" height="' + (lobbyTop - 126) + '" fill="url(#' + u + 'cp)"/>' +
      '<rect x="177" y="128" width="126" height="' + (lobbyTop - 126) + '" fill="none" stroke="#d9b45e" stroke-width="2"/><rect x="183" y="128" width="114" height="' + (lobbyTop - 126) + '" fill="none" stroke="#d9b45e" stroke-width=".8" opacity=".7"/>';
    for (let y = 150; y < lobbyTop - 10; y += 34) b += '<path d="M240 ' + (y - 9) + 'l9 9-9 9-9-9z" fill="none" stroke="#e8c871" stroke-width="1.4" opacity=".7"/><circle cx="240" cy="' + y + '" r="2" fill="#e8c871" opacity=".8"/>';
    /* back wall */
    b += '<rect x="' + X0 + '" y="' + TOP + '" width="' + W + '" height="110" fill="url(#' + u + 'wl)"/><rect x="' + X0 + '" y="' + (TOP + 70) + '" width="' + W + '" height="40" fill="#3d2418"/>';
    for (let x = X0 + 8; x < X1 - 20; x += 34) b += '<rect x="' + x + '" y="' + (TOP + 75) + '" width="28" height="30" rx="2" fill="#4a2c1e" stroke="#a9794d" stroke-width=".8"/>';
    b += '<rect x="' + X0 + '" y="' + (TOP + 68) + '" width="' + W + '" height="4" fill="url(#' + u + 'br)"/>';
    [[34, 0], [96, 1], [350, 2], [412, 3]].forEach(w => {
      const x = w[0], y = TOP + 14, ww = 36, hh = 54, rr = ww / 2;
      b += '<path d="M' + x + ' ' + (y + hh) + 'V' + (y + rr) + 'A' + rr + ' ' + rr + ' 0 0 1 ' + (x + ww) + ' ' + (y + rr) + 'V' + (y + hh) + 'Z" fill="url(#' + u + 'wn)" stroke="url(#' + u + 'br)" stroke-width="3.5"/>' +
        '<circle cx="' + (x + 8) + '" cy="' + (y + 22) + '" r="1" fill="#fff"/><circle cx="' + (x + 27) + '" cy="' + (y + 14) + '" r="1.2" fill="#fff"/><circle cx="' + (x + 24) + '" cy="' + (y + 40) + '" r=".9" fill="#fff"/>' +
        (w[1] % 2 === 0 ? '<circle cx="' + (x + 18) + '" cy="' + (y + 34) + '" r="11" fill="url(#' + u + 'wp)"/>' : '') +
        '<path d="M' + (x + 18) + ' ' + (y + 4) + 'V' + (y + hh) + 'M' + x + ' ' + (y + 30) + 'h' + ww + '" stroke="#c9a24f" stroke-width="1.4"/><rect x="' + (x - 3) + '" y="' + (y + hh) + '" width="' + (ww + 6) + '" height="4" fill="url(#' + u + 'br)"/>';
    });
    [150, 318].forEach(x => { b += '<rect x="' + x + '" y="' + TOP + '" width="12" height="66" fill="url(#' + u + 'st)" stroke="#6f6553" stroke-width=".8"/><rect x="' + (x - 2) + '" y="' + TOP + '" width="16" height="5" fill="#cfc4ad"/><rect x="' + (x - 2) + '" y="' + (TOP + 62) + '" width="16" height="5" fill="#cfc4ad"/>'; });
    b += '<circle cx="240" cy="' + (TOP + 34) + '" r="25" fill="#2b1a12" stroke="url(#' + u + 'br)" stroke-width="3.5"/><circle cx="240" cy="' + (TOP + 34) + '" r="20" fill="none" stroke="#c9a24f" stroke-width=".9"/>' +
      '<path d="M224 ' + (TOP + 28) + 'H256M240 ' + (TOP + 20) + 'V' + (TOP + 48) + 'M224 ' + (TOP + 28) + 'l-5 12h10zM256 ' + (TOP + 28) + 'l-5 12h10zM232 ' + (TOP + 48) + 'h16" fill="none" stroke="#f0d28a" stroke-width="1.8" stroke-linejoin="round"/>';

    /* judge's dais, bench, chair, flags, clerk */
    b += slab(112, 98, 256, 50, 8, '#8a5a38', '#4f321e', 6) + '<path d="M120 142h240M118 146h244" stroke="#3a2415" stroke-width="1.2" opacity=".6"/>' +
      '<rect x="222" y="62" width="36" height="42" rx="12" fill="#3a1f1d" stroke="#1d0f0e" stroke-width="1.4"/><path d="M230 70h20M228 80h24M228 90h24" stroke="#6b3a34" stroke-width="1.2"/>';
    [[150, '#8d1f2e'], [330, '#1f3d8d']].forEach(f => { b += '<path d="M' + f[0] + ' 46V104" stroke="url(#' + u + 'br)" stroke-width="2.4"/><path d="M' + f[0] + ' 48q14-5 24 0t0 24q-12 5-24 0z" fill="' + f[1] + '" stroke="#0e0a08" stroke-width="1"/><circle cx="' + f[0] + '" cy="45" r="2.4" fill="#f0d28a"/>'; });
    b += slab(136, 104, 208, 22, 14, '#b57a4c', '#6a4029', 4) + '<path d="M142 132h196M142 136h196" stroke="#d6b56d" stroke-width="1" opacity=".7"/>' +
      '<rect x="222" y="109" width="36" height="8" rx="1.5" fill="url(#' + u + 'br)"/>' + laptop(150, 108) + papers(180, 108, -8) + papers(196, 110, 6) +
      '<rect x="296" y="112" width="20" height="5" rx="1.5" fill="#3a2415" transform="rotate(-14 306 114)"/><circle cx="324" cy="113" r="3" fill="#8a5a38" stroke="#3a2415" stroke-width="1"/><circle cx="270" cy="110" r="2.6" fill="#222"/><path d="M270 110l-8 5" stroke="#222" stroke-width="1.4"/>';
    b += slab(122, 158, 46, 22, 6, '#a56f45', '#5e3822', 3) + laptop(130, 163) + papers(150, 163, 8) + chair(138, 184, '#2c3f6e') +
      slab(312, 158, 46, 22, 6, '#a56f45', '#5e3822', 3) + '<rect x="322" y="164" width="12" height="9" rx="1.5" fill="#222"/><path d="M322 168h12" stroke="#777" stroke-width=".8"/>' + chair(332, 184, '#2c3f6e');

    /* jury box and witness stand */
    const jh = compact ? 44 : Math.max(44, Math.min(124, wellH - 60)), jy = midTop + 2;
    b += slab(24, jy, 94, jh, 6, '#7f5638', '#4a2d1b', 5);
    const rows = jh >= 108 ? 3 : jh >= 76 ? 2 : 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) b += chair(34 + c * 26, jy + 12 + r * 30, r % 2 ? '#3a4f86' : '#2c3f6e') + (rand() < .55 ? person(41 + c * 26, jy + 8 + r * 30) : '');
    b += slab(24, jy + jh - 8, 94, 8, 5, '#c79762', '#6a4029', 2);
    const wh = compact ? 44 : 64;
    b += slab(372, jy, 86, wh, 8, '#7f5638', '#4a2d1b', 5) + chair(404, jy + 14, '#5a2a2a') + person(411, jy + 10) + '<rect x="428" y="' + (jy + 12) + '" width="3" height="10" fill="#222"/><circle cx="429.5" cy="' + (jy + 11) + '" r="3" fill="#444"/>' + slab(372, jy + wh - 8, 86, 8, 5, '#c79762', '#6a4029', 2);

    /* well of the court: counsel tables, evidence table, bar rail */
    const ey = midTop + Math.round(wellH * .5) + 14;
    if (!compact) {
      const ty = midTop + wellH - 56;
      b += slab(30, ty, 92, 30, 6, '#b07a4e', '#6a4029', 4) + laptop(40, ty + 7) + papers(62, ty + 6, -6) + papers(80, ty + 8, 10) + chair(48, ty + 38, '#2c3f6e') + chair(80, ty + 38, '#2c3f6e') +
        slab(358, ty, 92, 30, 6, '#b07a4e', '#6a4029', 4) + laptop(368, ty + 7) + papers(392, ty + 6, 8) + '<rect x="418" y="' + (ty + 8) + '" width="8" height="12" rx="3" fill="#7fd0ff" opacity=".8"/>' + chair(376, ty + 38, '#2c3f6e') + chair(408, ty + 38, '#2c3f6e');
    }
    b += '<ellipse cx="240" cy="' + (ey + 14) + '" rx="74" ry="32" fill="none" stroke="' + ACC + '" stroke-width="1.4" stroke-dasharray="4 7" opacity=".55"/><circle cx="' + r1(240 + 74 * Math.cos(.7)) + '" cy="' + r1(ey + 14 + 32 * Math.sin(.7)) + '" r="3" fill="' + ACC + '"/>' +
      '<ellipse cx="240" cy="' + (ey + 10) + '" rx="36" ry="21" fill="#4a2c1e"/><ellipse cx="240" cy="' + (ey + 4) + '" rx="36" ry="21" fill="#9a6a44" stroke="#d6b56d" stroke-width="1.4"/><ellipse cx="240" cy="' + (ey + 4) + '" rx="26" ry="14" fill="#2b1a12" opacity=".5"/>' +
      '<path d="M222 ' + (ey + 3) + 'L240 ' + (ey - 36) + 'L258 ' + (ey + 3) + 'Z" fill="url(#' + u + 'cn)"/>' + planet(240, ey - 30, 17, 'terra', PL, rand, { land: PL[3], shelf: PL[0] }) +
      '<ellipse cx="240" cy="' + (ey - 30) + '" rx="34" ry="8" fill="none" stroke="' + ACC + '" stroke-width="1.6" opacity=".85" class="orbit-spin"/>';
    [[-20, 8, '1'], [20, 10, '2'], [0, 14, '3']].forEach(m => { b += '<path d="M' + (240 + m[0] - 4) + ' ' + (ey + m[1]) + 'l4-7 4 7z" fill="#f6f1e2" stroke="#8d3434" stroke-width=".8"/><text x="' + (240 + m[0]) + '" y="' + (ey + m[1] - 1) + '" font-size="4.5" text-anchor="middle" fill="#8d3434" font-family="sans-serif">' + m[2] + '</text>'; });
    b += slab(24, wellBottom, 188, 6, 4, '#c79762', '#6a4029', 2) + slab(268, wellBottom, 188, 6, 4, '#c79762', '#6a4029', 2);
    for (let x = 28; x < 212; x += 11) b += '<rect x="' + x + '" y="' + (wellBottom + 10) + '" width="4" height="9" rx="1.5" fill="#7a4b2d"/>';
    for (let x = 272; x < 456; x += 11) b += '<rect x="' + x + '" y="' + (wellBottom + 10) + '" width="4" height="9" rx="1.5" fill="#7a4b2d"/>';
    b += '<circle cx="214" cy="' + (wellBottom + 3) + '" r="5" fill="url(#' + u + 'br)" stroke="#5a3f14" stroke-width="1"/><circle cx="266" cy="' + (wellBottom + 3) + '" r="5" fill="url(#' + u + 'br)" stroke="#5a3f14" stroke-width="1"/>';

    /* public gallery */
    if (galBottom - galTop > 26) {
      const rowsG = Math.floor((galBottom - galTop) / 22);
      for (let i = 0; i < rowsG; i++) {
        const y = galTop + i * 22;
        [26, 334].forEach(x => {
          b += '<rect x="' + x + '" y="' + (y - 4) + '" width="120" height="4" rx="2" fill="#3d2414"/>' + slab(x, y, 120, 11, 4, '#8f5a36', '#4d2f1c', 3);
          for (let k = 0; k < 6; k++) if (rand() < .36) b += person(x + 10 + k * 19, y + 2);
        });
      }
    }

    /* entrance lobby */
    const ly = lobbyTop + (PB - lobbyTop) * .42;
    b += '<circle cx="240" cy="' + r1(ly) + '" r="24" fill="#e8dec9" stroke="url(#' + u + 'br)" stroke-width="3"/><circle cx="240" cy="' + r1(ly) + '" r="17" fill="none" stroke="#a8844a" stroke-width="1"/><path d="M240 ' + r1(ly - 20) + 'L244 ' + r1(ly - 4) + ' 260 ' + r1(ly) + ' 244 ' + r1(ly + 4) + ' 240 ' + r1(ly + 20) + ' 236 ' + r1(ly + 4) + ' 220 ' + r1(ly) + ' 236 ' + r1(ly - 4) + 'Z" fill="#8d3434" stroke="#5a1d1d" stroke-width="1"/>';
    [44, 128, 352, 436].forEach(x => { b += '<ellipse cx="' + (x + 5) + '" cy="' + (lobbyTop + 22) + '" rx="10" ry="6" fill="#000" opacity=".3"/><circle cx="' + x + '" cy="' + (lobbyTop + 16) + '" r="9.5" fill="url(#' + u + 'st)" stroke="#6f6553" stroke-width="1.2"/><circle cx="' + x + '" cy="' + (lobbyTop + 16) + '" r="5.5" fill="none" stroke="#6f6553" stroke-width=".8"/>'; });
    b += '<rect x="184" y="' + (PB - 26) + '" width="112" height="28" rx="3" fill="#4a2d1c" stroke="url(#' + u + 'br)" stroke-width="2.4"/><rect x="190" y="' + (PB - 21) + '" width="48" height="23" fill="#7a4b2d" stroke="#d6b56d" stroke-width="1"/><rect x="242" y="' + (PB - 21) + '" width="48" height="23" fill="#7a4b2d" stroke="#d6b56d" stroke-width="1"/>' +
      '<circle cx="233" cy="' + (PB - 8) + '" r="2" fill="#f0d28a"/><circle cx="247" cy="' + (PB - 8) + '" r="2" fill="#f0d28a"/><ellipse cx="240" cy="' + (PB + 1) + '" rx="60" ry="9" fill="url(#' + u + 'gl)"/>' +
      '<text x="240" y="' + (PB - 31) + '" font-size="6.5" text-anchor="middle" fill="#a8844a" letter-spacing="2.4" font-family="ui-monospace,Menlo,Consolas,monospace">PUBLIC ENTRANCE</text>';
    [[32, PB - 20], [448, PB - 20]].forEach(p => { b += '<ellipse cx="' + p[0] + '" cy="' + (p[1] + 4) + '" rx="12" ry="7" fill="#000" opacity=".28"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="10" fill="#1e5a36"/><circle cx="' + (p[0] - 2) + '" cy="' + (p[1] - 2) + '" r="6.5" fill="#2f8a52"/><circle cx="' + (p[0] + 3) + '" cy="' + (p[1] + 2) + '" r="3.5" fill="#46b374"/>'; });
    b += slab(352, PB - 50, 72, 20, 5, '#a56f45', '#5e3822', 3) + '<rect x="362" y="' + (PB - 46) + '" width="14" height="9" rx="1.5" fill="#1c2438"/><rect x="363" y="' + (PB - 45) + '" width="12" height="6" fill="' + ACC + '" opacity=".75"/>';

    /* chandeliers and light */
    const lamps = [];
    for (let y = 190; y < PB - 24; y += 170) lamps.push(y);
    lamps.forEach(y => {
      b += '<circle cx="240" cy="' + y + '" r="50" fill="url(#' + u + 'gl)"/><circle cx="240" cy="' + y + '" r="14" fill="none" stroke="url(#' + u + 'br)" stroke-width="3"/>';
      for (let k = 0; k < 8; k++) b += '<circle cx="' + r1(240 + 14 * Math.cos(k * Math.PI / 4)) + '" cy="' + r1(y + 14 * Math.sin(k * Math.PI / 4)) + '" r="2.6" fill="#fff4c4"/>';
      b += '<path d="M240 ' + (y - 14) + 'V' + (y + 14) + 'M226 ' + y + 'h28" stroke="#c9a24f" stroke-width="1.4"/><circle cx="240" cy="' + y + '" r="4.5" fill="url(#' + u + 'br)"/>';
    });
    b += '<rect x="' + X0 + '" y="' + TOP + '" width="' + W + '" height="' + (PB - TOP) + '" fill="url(#' + u + 'vg)"/></g>' +
      '<rect x="' + X0 + '" y="' + TOP + '" width="' + W + '" height="' + (PB - TOP) + '" rx="16" fill="none" stroke="url(#' + u + 'br)" stroke-width="3.5"/></g>' +
      '<text x="30" y="' + (TOP - 4) + '" font-size="8" fill="' + ACC + '" opacity=".6" font-family="ui-monospace,Menlo,Consolas,monospace" letter-spacing="2.4">ORBITAL COURT · DECK 0' + (v + 1) + '</text>';
    return bg + b;
  }

  /* ---------- route, dock and goal ---------- */
  function route(n, H, doneCount) {
    const pts = [[70, H - 60]];
    for (let i = 0; i < n; i++) pts.push([i % 2 === 0 ? 290 : 160, 70 + 130 * (n - i)]);
    const gx = n % 2 === 0 ? 290 : 160;
    pts.push([gx, 70]);
    const seg = (a, b) => 'M' + a[0] + ' ' + a[1] + ' C' + a[0] + ' ' + ((a[1] + b[1]) / 2) + ' ' + b[0] + ' ' + ((a[1] + b[1]) / 2) + ' ' + b[0] + ' ' + b[1];
    let full = '', gold = '', stars = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const d = seg(pts[i], pts[i + 1]);
      full += d;
      if (i < n ? doneCount > i : doneCount === n) gold += '<path d="' + d + '"/>';
    }
    for (let i = 0; i < n; i++) {
      const a = pts[i + 1], b = pts[i + 2], sx = i % 2 === 0 ? 410 : 70, sy = (a[1] + b[1]) / 2 + 12;
      stars += '<text class="mstar' + (doneCount > i ? ' on' : '') + '" x="' + sx + '" y="' + sy + '">★</text>';
    }
    const cap = 'fill="none" stroke-linecap="round"';
    return {
      pts: pts,
      svg: '<g class="lane">' +
        '<path class="lane-shadow" d="' + full + '" ' + cap + ' stroke="#000" stroke-opacity=".45" stroke-width="30" transform="translate(0 9)"/>' +
        '<path class="lane-edge" d="' + full + '" ' + cap + ' stroke="#315577" stroke-width="28"/>' +
        '<path class="lane-base" d="' + full + '" ' + cap + ' stroke="#f5cb5b" stroke-width="20"/>' +
        '<path class="lane-core" d="' + full + '" ' + cap + ' stroke="#fff8d7" stroke-width="5" stroke-dasharray="10 14"/>' +
        '<g class="lane-done" ' + cap + ' stroke="#57c85b" stroke-width="9">' + gold + '</g></g>' + stars
    };
  }
  function gate(x, y) {
    return '<g class="gate3d dock" transform="translate(' + x + ' ' + y + ')">' +
      '<ellipse class="dock-shadow" cx="0" cy="38" rx="46" ry="9" fill="#000" fill-opacity=".35"/>' +
      '<path class="dock-base" d="M-44 28h88l-12 14h-64z" fill="#d6c4a0"/><path class="dock-step" d="M-36 34h72M-30 38h60" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>' +
      '<path class="dock-arch" d="M-34 28V-10Q-34 -42 0 -42T34 -10V28Z" fill="#344b87" stroke="#6feaff" stroke-width="6"/>' +
      '<path class="dock-inner" d="M-22 28V-6Q-22 -30 0 -30T22 -6V28Z" fill="#08b8ed"/><path class="dock-seam" d="M0 -30V28" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>' +
      '<rect class="dock-post" x="-44" y="-6" width="8" height="34" rx="2" fill="#26386e"/><rect class="dock-post" x="36" y="-6" width="8" height="34" rx="2" fill="#26386e"/>' +
      '<circle class="dock-lamp tw" cx="-40" cy="-10" r="4" fill="#ffd43b"/><circle class="dock-lamp tw" cx="40" cy="-10" r="4" fill="#ffd43b"/></g>';
  }
  function warpGoal(key, x, y, on) {
    const acc = WORLDS[key].pal[3], id = 'wg' + (++uid);
    let g = '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="' + acc + '"/><stop offset="1" stop-color="#0a1030"/></radialGradient></defs>' +
      '<ellipse cx="0" cy="46" rx="44" ry="10" fill="#000" fill-opacity=".35"/>' +
      '<circle r="40" fill="#0a1230" stroke="' + acc + '" stroke-width="6"/><circle r="30" fill="url(#' + id + ')"/><circle r="22" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 6" class="orbit-spin"/>' +
      '<circle r="12" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>';
    [0, 90, 180, 270].forEach(a => { g += '<rect x="-4" y="-52" width="8" height="14" rx="2" fill="#26386e" stroke="' + acc + '" stroke-width="1.5" transform="rotate(' + a + ')"/>'; });
    g += '<path d="M0-72 5-58 20-56 8-46 12-32 0-40-12-32-8-46-20-56-5-58Z" fill="#ffd43b" stroke="#b66a14" stroke-width="2" stroke-linejoin="round" transform="translate(0 4) scale(.75)"/>';
    return '<g class="goal' + (on ? ' on' : '') + '" transform="translate(' + x + ' ' + y + ')">' + g + '</g>';
  }
  function courtGoal(x, y, on) {
    const id = 'cg' + (++uid);
    const g = '<defs><linearGradient id="' + id + '" x2="1" y2="1"><stop offset="0" stop-color="#fbeab0"/><stop offset=".5" stop-color="#d4aa52"/><stop offset="1" stop-color="#8a621f"/></linearGradient></defs>' +
      '<ellipse cx="0" cy="48" rx="42" ry="9" fill="#000" fill-opacity=".35"/><circle r="40" fill="#5c1823" stroke="url(#' + id + ')" stroke-width="5"/><circle r="32" fill="#7a2230"/><circle r="32" fill="none" stroke="#f0d28a" stroke-opacity=".5" stroke-width="1" stroke-dasharray="2 4"/>' +
      '<rect x="-17" y="22" width="34" height="8" rx="2" fill="url(#' + id + ')"/><path d="M-6 22-4-22H4L6 22Z" fill="url(#' + id + ')"/><circle cy="-26" r="6" fill="url(#' + id + ')"/>' +
      '<path d="M-30-18Q0-34 30-18" fill="none" stroke="url(#' + id + ')" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M-28-18-36 6M-28-18-20 6M28-18 20 6M28-18 36 6" stroke="#f0d28a" stroke-width="1.6"/>' +
      '<path d="M-42 6Q-28 20-14 6Z" fill="url(#' + id + ')"/><path d="M14 6Q28 20 42 6Z" fill="url(#' + id + ')"/>';
    return '<g class="goal' + (on ? ' on' : '') + '" transform="translate(' + x + ' ' + y + ')">' + g + '</g>';
  }

  A.scene = function (key, H, variant) {
    if (WORLDS[key]) return planetScene(key, H, variant);
    if (key === 'adult-space') return courtScene(H, variant);
    return orig.scene(key, H, variant);
  };
  A.route = route;
  A.gate = gate;
  A.goal = function (key, x, y, on) {
    if (key === 'adult-space' || key === 'court') return courtGoal(x, y, on);
    if (WORLDS[key]) return warpGoal(key, x, y, on);
    return orig.goal(key, x, y, on);
  };
})(typeof self !== 'undefined' ? self : this);
