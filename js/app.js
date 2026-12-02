/*
 * Not There: the engine. It draws whatever house is in window.NOT_THERE_HOUSE
 * (see houses/example.js and CREATE_YOUR_HOUSE.md). You should not need to edit
 * this file to add your own home.
 */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var H = window.NOT_THERE_HOUSE;
  if (!H) {
    document.body.innerHTML = '<div class="fatal"><h1>House not found</h1><p>There is no file <code>houses/' +
      String(window.NOT_THERE_HOUSE_FILE).replace(/[<>&"]/g, "") + '.js</code>, or it has a typo that stops it from loading. Open the browser console for details, or go back to the <a href="index.html?house=example">example home</a>.</p></div>';
    return;
  }
  var PARAMS = new URLSearchParams(location.search);
  var KEY = "notthere:" + (H.id || window.NOT_THERE_HOUSE_FILE || "house") + (H.layoutVersion ? ":v" + H.layoutVersion : "");

  // ---------- furniture types and catalog ----------
  var TYPES = {
    sofa: { n: "Sofa", s: "sofa", w: 210, d: 92 },
    sofa2v: { n: "Velvet 2-seat sofa", s: "sofa", w: 186, d: 102, seats: 2, hint: "Grey velvet 2-seat sofa, 186 × 102 cm, 82 cm high. Seat 41 cm high and 60 cm deep, rolled arms 57 cm high, carved wooden legs, six scatter cushions." },
    sofabed: { n: "Sofa bed", s: "sofa", w: 244, d: 91, hint: "3-seat sofa bed, 244 × 91 cm, 88 cm high. It pulls out forwards into a 150 × 188 cm bed, so whatever stands in front has to move when someone sleeps on it." },
    armchair: { n: "Armchair", s: "armchair", w: 72, d: 76 },
    coffee: { n: "Coffee table", s: "pill", w: 100, d: 55 },
    side: { n: "Side table", s: "circle", w: 45, d: 45, round: true },
    tvbench: { n: "TV bench", s: "tv", w: 160, d: 40 },
    cabinet: { n: "Cabinet", s: "cabinet", w: 160, d: 40 },
    rug: { n: "Rug", s: "rug", w: 240, d: 170, rug: true },
    lamp: { n: "Floor lamp", s: "lamp", w: 30, d: 30, round: true },
    plant: { n: "Plant", s: "plant", w: 40, d: 40, round: true },
    table: { n: "Dining table", s: "table", w: 140, d: 80 },
    rtable: { n: "Round table", s: "circle", w: 100, d: 100, round: true },
    chair: { n: "Chair", s: "chair", w: 44, d: 44 },
    bench: { n: "Bench", s: "bench", w: 120, d: 35 },
    desk: { n: "Desk", s: "desk", w: 140, d: 70 },
    ochair: { n: "Office chair", s: "ochair", w: 60, d: 60, round: true },
    shelf: { n: "Shelf", s: "shelf", w: 80, d: 40 },
    bed: { n: "Bed 160", s: "bed", w: 165, d: 210 },
    mbed: { n: "Metal bed 160", s: "bed", w: 168, d: 209, hint: "Light beige metal bed for a 160 × 200 mattress. Frame 162 wide, headboard 168 wide and 86 cm high, 209 cm long. 35 cm legs leave room for storage boxes underneath." },
    hbed: { n: "Bed with headboard", s: "bed", w: 167, d: 209, hint: "Bed frame for a 160 × 200 mattress: 167 × 209 cm outside, 106 cm tall padded headboard with a light strip, 20 cm legs. Check the headboard against window sills." },
    wardrobe: { n: "Wardrobe", s: "wardrobe", w: 100, d: 58 },
    night: { n: "Bedside table", s: "drawers", w: 40, d: 35 },
    dresser: { n: "Dresser", s: "drawers", w: 80, d: 45 },
    wshelf: { n: "Wall shelf", s: "wshelf", w: 155, d: 15, wall: true },
    shoe: { n: "Shoe cabinet", s: "cabinet", w: 100, d: 25 },
    btable: { n: "Bistro table", s: "circle", w: 60, d: 60, round: true },
    corner: { n: "Corner table", s: "square", w: 55, d: 55 },
    trunk: { n: "Trunk", s: "trunk", w: 90, d: 45 },
    stump: { n: "Tree-trunk table", s: "stump", w: 40, d: 40, round: true },
    pouf: { n: "Pouf", s: "pouf", w: 50, d: 50, round: true },
    rack: { n: "Clothes rack", s: "rack", w: 100, d: 45 },
    coat: { n: "Coat stand", s: "coat", w: 45, d: 45, round: true },
    bsofa: { n: "Balcony sofa", s: "sofa", w: 125, d: 65 },
    lounger: { n: "Lounge chair", s: "armchair", w: 65, d: 70 },
    bctable: { n: "Balcony coffee table", s: "circle", w: 50, d: 50, round: true },
    bchair: { n: "Bistro chair", s: "chair", w: 42, d: 45 },
    walltable: { n: "Drop-leaf wall table", s: "walltable", w: 60, d: 40 },
    planter: { n: "Planter box", s: "planter", w: 80, d: 25 },
    orug: { n: "Outdoor rug", s: "rug", w: 120, d: 170, rug: true },
    ocab: { n: "Office cabinet", s: "ocab", w: 80, d: 45 },
    divider: { n: "Divider shelf", s: "divider", w: 120, d: 40, hint: "Open metal-frame shelving with a closed cabinet at the bottom. The clothes side faces the round handle; books go on the back half, reachable from the other side." }
  };
  var HEIGHTED = { ocab: 1, shelf: 1, cabinet: 1, shoe: 1, wardrobe: 1, divider: 1, night: 1, dresser: 1, tvbench: 1, rack: 1, desk: 1, table: 1 };
  function defH(it) {
    return { ocab: 120, shelf: it.w < 70 ? 115 : 190, cabinet: 72, shoe: 100, wardrobe: 236, divider: 200, night: 50, dresser: 80, tvbench: 50, rack: 160, desk: 74, table: 75 }[it.t] || 0;
  }
  function hgt(it) { return it.h || defH(it); }
  var CATALOG = [
    ["Sofas and seating", [["sofa", "Sofa 3-seat", 210, 92], ["sofa2v"], ["sofabed"], ["sofa", "2-seat couch", 170, 88], ["sofa", "Small 2-seat couch", 145, 82], ["armchair"], ["pouf"]]],
    ["Tables and storage", [["coffee"], ["side"], ["corner"], ["stump"], ["trunk"], ["tvbench"], ["cabinet"]]],
    ["Room dividers", [["divider", "Divider shelf 120", 120, 40], ["divider", "Divider shelf 80", 80, 40], ["divider", "Divider shelf 160", 160, 40], ["divider", "Double-sided 120", 120, 60], ["divider", "Headboard wall 170", 170, 35]]],
    ["Living extras", [["rug"], ["lamp"], ["plant"]]],
    ["Dining", [["table"], ["table", "Dining table 180", 180, 90], ["rtable"], ["chair"], ["bench"]]],
    ["Work", [["desk"], ["desk", "Desk 120", 120, 60], ["ochair"], ["ocab", "Office cabinet low", 80, 45, 80], ["ocab", "Office cabinet", 80, 45, 120], ["ocab", "Office cabinet tall", 80, 45, 200], ["ocab", "Office cabinet wide", 120, 45, 120], ["shelf", "Shelf 120", 120, 35], ["shelf", "Shelf 80", 80, 35], ["shelf", "Small shelf 60", 60, 30], ["shelf", "Narrow shelf 40", 40, 30], ["wshelf", "Wall shelf over desk", 100, 20]]],
    ["Bedroom", [["bed", "Bed 140", 145, 210], ["bed"], ["mbed"], ["hbed"], ["bed", "Bed 180", 185, 210], ["wardrobe"], ["wardrobe", "Wardrobe 50", 50, 58], ["rack"], ["rack", "Clothes rack 150", 150, 45], ["night"], ["dresser"], ["wshelf"]]],
    ["Hall", [["shoe"], ["coat"], ["rack", "Clothes rack", 100, 45]]],
    ["Balcony and garden", [["bsofa"], ["lounger"], ["bctable"], ["pouf", "Footstool", 45, 45], ["btable"], ["bchair"], ["walltable"], ["planter"], ["orug"]]]
  ];
  var SETS = (H.sets || []).filter(function (s) { return s && s.items; });

  // ---------- the house ----------
  function rectOf(f) { return f.r || f; }
  var WALL_H = H.wallHeight || 250, DOOR_H = H.doorHeight || 206;
  var ROOM_FLOORS = (H.floors || []).map(function (f) { return { r: rectOf(f), kind: f.kind || "wood" }; });
  var OPENINGS = (H.openings || []).map(rectOf);
  var FLOORS = ROOM_FLOORS.map(function (f) { return f.r; }).concat(OPENINGS);
  var FIXTURES = (H.fixtures || []).map(function (fx) {
    var o = {}; for (var k in fx) o[k] = fx[k];
    o.shape = fx.shape || "box";
    if (o.shape === "circle") o.bb = [fx.c[0] - fx.rad, fx.c[1] - fx.rad, fx.c[0] + fx.rad, fx.c[1] + fx.rad];
    else if (o.shape === "line") o.bb = null;
    else o.bb = fx.r;
    return o;
  });
  var FIXED = FIXTURES.filter(function (f) { return f.block && f.bb; }).map(function (f) { return f.bb; });
  var SWINGS = (H.doors || []).map(function (d) { return { cx: d.hinge[0], cy: d.hinge[1], r: d.r, a0: d.from, a1: d.to, n: d.name + "'s swing", d: d }; });
  var DOORWAYS = (H.keepClear || []).map(function (k) { return { r: k.r, n: k.name }; });
  var ROOMS = (H.rooms || []).map(function (r) { return { n: r.name, r: r.rects || [], src: r }; });
  var ENV = H.outline && H.outline.length > 2 ? H.outline : null;
  var WINDOWS = (H.windows || []).map(function (w) { return { r: w.r, s: w.sill || 80, t: w.top || 210 }; });

  // overall bounds of everything drawn
  var BOUNDS = (function () {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    function add(x, y) { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
    (ENV || []).forEach(function (p) { add(p[0], p[1]); });
    FLOORS.concat(WINDOWS.map(function (w) { return w.r; })).forEach(function (r) { add(r[0], r[1]); add(r[2], r[3]); });
    if (!isFinite(b[0])) b = [0, 0, 500, 400];
    return b;
  })();
  if (!ENV) ENV = [[BOUNDS[0] - 15, BOUNDS[1] - 15], [BOUNDS[2] + 15, BOUNDS[1] - 15], [BOUNDS[2] + 15, BOUNDS[3] + 15], [BOUNDS[0] - 15, BOUNDS[3] + 15]];
  var HOME_VB = H.view ? H.view.slice() : [BOUNDS[0] - 90, BOUNDS[1] - 90, BOUNDS[2] - BOUNDS[0] + 180, BOUNDS[3] - BOUNDS[1] + 180];

  // ---------- state ----------
  var items = [];
  var sel = null;
  var snapOn = true, labelsOn = true;
  var hist = [], fut = [];
  var problems = { byId: {}, list: [] };
  var vb = HOME_VB.slice();
  var seq = 1;

  var svg = $("canvas"), gPieces = $("pieces"), gRugs = $("rugs"), gOv = $("overlay");

  function uid() { return "p" + (seq++).toString(36) + Math.random().toString(36).slice(2, 6); }
  function r1(v) { return Math.round(v * 2) / 2; }
  function norm(a) { a = a % 360; return a < 0 ? a + 360 : a; }
  function fromSpec(sp) {
    if (sp && !Array.isArray(sp)) { if (!TYPES[sp.t]) return null; var o = clone(sp); o.id = uid(); return o; }
    var T = TYPES[sp[0]];
    if (!T) return null;
    return { id: uid(), t: sp[0], n: sp[6] || (sp[4] && sp[0] === "bed" ? "Bed " + (sp[4] - 5) : T.n), w: sp[4] || T.w, d: sp[5] || (T.round ? (sp[4] || T.w) : T.d), x: sp[1], y: sp[2], r: sp[3] || 0 };
  }
  function specs(list) { return (list || []).map(fromSpec).filter(Boolean); }
  function clone(a) { return JSON.parse(JSON.stringify(a)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f(v) { return (Math.round(v * 10) / 10).toString(); }

  // ---------- geometry ----------
  function corners(it) {
    var T = TYPES[it.t] || {};
    var th = it.r * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), pts = [];
    if (T.round) {
      var R = it.w / 2;
      for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8; pts.push([it.x + R * Math.cos(a), it.y + R * Math.sin(a)]); }
      return pts;
    }
    var hw = it.w / 2, hd = it.d / 2;
    [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].forEach(function (p) { pts.push([it.x + p[0] * c - p[1] * s, it.y + p[0] * s + p[1] * c]); });
    return pts;
  }
  function aabb(pts) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    pts.forEach(function (p) { if (p[0] < b[0]) b[0] = p[0]; if (p[1] < b[1]) b[1] = p[1]; if (p[0] > b[2]) b[2] = p[0]; if (p[1] > b[3]) b[3] = p[1]; });
    return b;
  }
  function inR(x, y, r, e) { e = e || 0; return x >= r[0] - e && x <= r[2] + e && y >= r[1] - e && y <= r[3] + e; }
  function inFloor(x, y) {
    var ok = false;
    for (var i = 0; i < FLOORS.length; i++) if (inR(x, y, FLOORS[i], 0.6)) { ok = true; break; }
    if (!ok) return false;
    for (var k = 0; k < FIXED.length; k++) if (inR(x, y, FIXED[k], -0.6)) return false;
    return true;
  }
  function inPoly(x, y, P) {
    var c = false;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) {
      if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c;
    }
    return c;
  }
  function edgeSamples(P, step) {
    var out = [];
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / step));
      for (var k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    return out;
  }
  function shrink(P, by) {
    var cx = 0, cy = 0; P.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= P.length; cy /= P.length;
    return P.map(function (p) { var dx = p[0] - cx, dy = p[1] - cy, L = Math.hypot(dx, dy) || 1; return [p[0] - dx / L * by, p[1] - dy / L * by]; });
  }
  function sat(A, B) {
    var polys = [A, B];
    for (var q = 0; q < 2; q++) {
      var P = polys[q];
      for (var i = 0; i < P.length; i++) {
        var a = P[i], b = P[(i + 1) % P.length], nx = b[1] - a[1], ny = a[0] - b[0];
        var minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
        A.forEach(function (p) { var v = p[0] * nx + p[1] * ny; if (v < minA) minA = v; if (v > maxA) maxA = v; });
        B.forEach(function (p) { var v = p[0] * nx + p[1] * ny; if (v < minB) minB = v; if (v > maxB) maxB = v; });
        if (maxA <= minB || maxB <= minA) return false;
      }
    }
    return true;
  }
  function inSector(x, y, S) {
    var dx = x - S.cx, dy = y - S.cy, dist = Math.hypot(dx, dy);
    if (dist > S.r - 1 || dist < 1) return false;
    var a = norm(Math.atan2(dy, dx) * 180 / Math.PI), a0 = norm(S.a0), a1 = S.a1 === 360 ? 360 : norm(S.a1);
    if (a1 < a0) return a >= a0 - 0.5 || a <= a1 + 0.5;
    return a >= a0 - 0.5 && a <= a1 + 0.5;
  }
  function polyHitsSector(P, S) {
    var pts = edgeSamples(P, 4);
    for (var i = 0; i < pts.length; i++) if (inSector(pts[i][0], pts[i][1], S)) return true;
    for (var a = S.a0; a <= S.a1; a += 7.5) for (var f2 = 0.2; f2 <= 0.96; f2 += 0.19) {
      var t = a * Math.PI / 180;
      if (inPoly(S.cx + Math.cos(t) * S.r * f2, S.cy + Math.sin(t) * S.r * f2, P)) return true;
    }
    return false;
  }
  function polyHitsRect(P, R) {
    var pts = edgeSamples(P, 4);
    for (var i = 0; i < pts.length; i++) if (inR(pts[i][0], pts[i][1], R, -0.5)) return true;
    for (var x = R[0] + 2; x < R[2]; x += 6) for (var y = R[1] + 2; y < R[3]; y += 6) if (inPoly(x, y, P)) return true;
    return false;
  }
  function roomOf(x, y) {
    for (var i = 0; i < ROOMS.length; i++) for (var k = 0; k < ROOMS[i].r.length; k++) if (inR(x, y, ROOMS[i].r[k], 1)) return ROOMS[i].n;
    return "Outside";
  }

  // ---------- the plan drawing ----------
  function buildPlan() {
    var o = "", clip = "";
    function rect(r, cls, rx) { return '<rect x="' + f(r[0]) + '" y="' + f(r[1]) + '" width="' + f(r[2] - r[0]) + '" height="' + f(r[3] - r[1]) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' class="' + cls + '"/>'; }
    function text(x, y, cls, s, anchor, extra) { return '<text x="' + f(x) + '" y="' + f(y) + '" class="' + cls + '" text-anchor="' + (anchor || "middle") + '"' + (extra || "") + ">" + esc(s) + "</text>"; }
    o += '<polygon points="' + ENV.map(function (p) { return p[0] + "," + p[1]; }).join(" ") + '" class="wall"/>';
    ROOM_FLOORS.forEach(function (fl) {
      var cls = fl.kind === "tile" ? "tilefl" : fl.kind === "outdoor" ? "out" : "fl";
      o += rect(fl.r, cls);
      if (fl.kind === "outdoor") o += rect(fl.r, "glz");
      clip += rect(fl.r, "");
    });
    OPENINGS.forEach(function (r) { o += rect(r, "fl"); });
    WINDOWS.forEach(function (w) {
      var r = w.r; o += rect(r, "win");
      if (r[2] - r[0] < r[3] - r[1]) { var mx = (r[0] + r[2]) / 2; o += '<line x1="' + f(mx) + '" y1="' + r[1] + '" x2="' + f(mx) + '" y2="' + r[3] + '" class="wl"/>'; }
      else { var my = (r[1] + r[3]) / 2; o += '<line x1="' + r[0] + '" y1="' + f(my) + '" x2="' + r[2] + '" y2="' + f(my) + '" class="wl"/>'; }
    });
    FIXTURES.forEach(function (fx) {
      if (fx.plan === false) return;
      if (fx.shape === "line") { var p = fx.p; o += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + p[2] + '" y2="' + p[3] + '" class="fxl"/>'; return; }
      if (fx.shape === "circle") { o += '<circle cx="' + fx.c[0] + '" cy="' + fx.c[1] + '" r="' + fx.rad + '" class="fx"/>'; return; }
      o += rect(fx.r, typeof fx.plan === "string" ? fx.plan : "fx", fx.rx);
    });
    SWINGS.forEach(function (S) {
      var d = S.d, leafA = d.leaf != null ? d.leaf : S.a1, otherA = leafA === S.a1 ? S.a0 : S.a1;
      function pt(a) { var t = a * Math.PI / 180; return [S.cx + Math.cos(t) * S.r, S.cy + Math.sin(t) * S.r]; }
      var p0 = pt(otherA), p1 = pt(leafA), sweep = leafA === S.a1 ? 1 : 0;
      o += '<path d="M' + f(p0[0]) + "," + f(p0[1]) + " A" + S.r + "," + S.r + " 0 0 " + sweep + " " + f(p1[0]) + "," + f(p1[1]) + '" class="sw"/>';
      o += '<line x1="' + S.cx + '" y1="' + S.cy + '" x2="' + f(p1[0]) + '" y2="' + f(p1[1]) + '" class="leaf"/>';
    });
    ROOMS.forEach(function (R) {
      var L = R.src.label; if (!L) return;
      o += text(L.x, L.y, "roomlbl", L.text || R.n.toUpperCase(), L.anchor);
      if (R.src.size) o += text(L.x, L.y + 15, "roomdim", R.src.size, L.anchor);
    });
    if (H.entrance) {
      var E = H.entrance;
      o += '<path d="M' + (E.x - 18) + "," + (E.y - 22) + " L" + E.x + "," + E.y + " L" + (E.x + 18) + "," + (E.y - 22) + '" class="ent"/>';
      if (E.text) o += text(E.x + 28, E.y - 5, "note", E.text, "start");
    }
    if (H.compass) {
      var C = H.compass;
      o += '<g transform="translate(' + C.x + " " + C.y + ')"><circle r="30" class="cmp"/><g transform="rotate(' + (C.north || 0) + ')"><path d="M0,-26 L7,6 L0,1 L-7,6 Z" class="cmpn"/></g>' +
        '<text x="' + f(Math.sin((C.north || 0) * Math.PI / 180) * 40) + '" y="' + f(-Math.cos((C.north || 0) * Math.PI / 180) * 40 + 5) + '" class="note" text-anchor="middle">N</text></g>';
    }
    if (H.scaleBar) {
      var B = H.scaleBar;
      o += '<g transform="translate(' + B.x + " " + B.y + ')"><rect width="100" height="9" class="sb1"/><rect x="100" width="100" height="9" class="sb2"/>' +
        text(0, 30, "rdm", "0") + text(100, 30, "rdm", "1") + text(200, 30, "rdm", "2 m") + "</g>";
    }
    (H.notes || []).forEach(function (n) {
      o += '<text class="fac" text-anchor="middle" transform="translate(' + n.x + " " + n.y + ") rotate(" + (n.rotate || 0) + ')">' + esc(n.text) + "</text>";
    });
    $("building").innerHTML = o;
    $("floorclip").innerHTML = clip;
    var g = $("gridrect");
    g.setAttribute("x", BOUNDS[0] - 50); g.setAttribute("y", BOUNDS[1] - 50);
    g.setAttribute("width", BOUNDS[2] - BOUNDS[0] + 100); g.setAttribute("height", BOUNDS[3] - BOUNDS[1] + 100);
    // optional: a picture of your floor plan on top, for tracing (?trace=1)
    if (H.trace && H.trace.image && PARAMS.has("trace")) {
      var T = H.trace, op = +PARAMS.get("trace"); if (!(op > 0 && op <= 1)) op = 0.5;
      $("trace").innerHTML = '<image href="' + esc(T.image) + '" x="' + (T.x || 0) + '" y="' + (T.y || 0) + '" width="' + T.width + '"' + (T.height ? ' height="' + T.height + '"' : "") + ' opacity="' + op + '" preserveAspectRatio="xMinYMin meet"/>';
    }
  }

  // ---------- checks ----------
  function computeProblems() {
    var byId = {}, list = [];
    var geo = items.map(function (it) { var P = corners(it), T = TYPES[it.t] || {}; return { it: it, P: P, bb: aabb(P), rug: !!T.rug, wall: !!T.wall }; });
    function add(id, sev, msg) { if (!byId[id] || byId[id] === "w") byId[id] = sev; list.push({ id: id, sev: sev, msg: msg }); }
    geo.forEach(function (g) {
      var pts = edgeSamples(shrink(g.P, 1), 4);
      for (var i = 0; i < pts.length; i++) if (!inFloor(pts[i][0], pts[i][1])) { add(g.it.id, "e", g.it.n + " runs into a wall or fitting"); break; }
      if (g.rug) return;
      for (var s = 0; s < SWINGS.length; s++) if (polyHitsSector(shrink(g.P, 1), SWINGS[s])) add(g.it.id, "w", g.it.n + " is in " + SWINGS[s].n);
      for (var d = 0; d < DOORWAYS.length; d++) if (polyHitsRect(shrink(g.P, 1), DOORWAYS[d].r)) add(g.it.id, "w", g.it.n + " blocks " + DOORWAYS[d].n);
    });
    for (var i = 0; i < geo.length; i++) for (var j = i + 1; j < geo.length; j++) {
      var A = geo[i], B = geo[j];
      if (A.rug || B.rug || A.wall || B.wall) continue;
      if (A.bb[2] <= B.bb[0] + 0.5 || B.bb[2] <= A.bb[0] + 0.5 || A.bb[3] <= B.bb[1] + 0.5 || B.bb[3] <= A.bb[1] + 0.5) continue;
      if (sat(shrink(A.P, 0.6), shrink(B.P, 0.6))) { add(A.it.id, "e", A.it.n + " overlaps " + B.it.n.toLowerCase()); if (!byId[B.it.id] || byId[B.it.id] === "w") byId[B.it.id] = "e"; }
    }
    list.sort(function (a, b) { return a.sev === b.sev ? 0 : (a.sev === "e" ? -1 : 1); });
    problems = { byId: byId, list: list };
  }

  // ---------- clearances (distance to nearest wall, fitting or piece) ----------
  function blockedAt(x, y, skipId, geoList) {
    if (!inFloor(x, y)) return true;
    for (var i = 0; i < geoList.length; i++) {
      var g = geoList[i];
      if (g.id === skipId) continue;
      if (x < g.bb[0] || x > g.bb[2] || y < g.bb[1] || y > g.bb[3]) continue;
      if (inPoly(x, y, g.P)) return true;
    }
    return false;
  }
  function solidGeo() {
    return items.filter(function (it) { return !(TYPES[it.t] || {}).rug; }).map(function (it) { var P = corners(it); return { id: it.id, P: P, bb: aabb(P) }; });
  }
  function gaps(it, maxD, geoList) {
    var bb = aabb(corners(it)), res = {};
    var dirs = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] };
    Object.keys(dirs).forEach(function (k) {
      var v = dirs[k], best = null;
      [0.15, 0.5, 0.85].forEach(function (t) {
        var sx, sy;
        if (k === "l" || k === "r") { sx = k === "l" ? bb[0] : bb[2]; sy = bb[1] + (bb[3] - bb[1]) * t; }
        else { sy = k === "u" ? bb[1] : bb[3]; sx = bb[0] + (bb[2] - bb[0]) * t; }
        var dist = null;
        for (var s = 0.5; s <= maxD; s += 2) {
          if (blockedAt(sx + v[0] * s, sy + v[1] * s, it.id, geoList)) {
            var lo = Math.max(0, s - 2);
            for (var s2 = lo; s2 <= s; s2 += 0.5) if (blockedAt(sx + v[0] * s2, sy + v[1] * s2, it.id, geoList)) { dist = Math.max(0, s2 - 0.5); break; }
            if (dist === null) dist = s;
            break;
          }
        }
        if (dist !== null && (best === null || dist < best.d)) best = { d: dist, x: sx, y: sy };
      });
      if (best) res[k] = { d: best.d, x: best.x, y: best.y, v: v };
    });
    return res;
  }
  function magnet(it) {
    if (!snapOn || it.r % 90 !== 0) return;
    var g = gaps(it, 7, solidGeo());
    var mx = 0, my = 0;
    if (g.l && g.l.d > 0 && g.l.d <= 6 && (!g.r || g.l.d <= g.r.d)) mx = -g.l.d;
    else if (g.r && g.r.d > 0 && g.r.d <= 6) mx = g.r.d;
    if (g.u && g.u.d > 0 && g.u.d <= 6 && (!g.d || g.u.d <= g.d.d)) my = -g.u.d;
    else if (g.d && g.d.d > 0 && g.d.d <= 6) my = g.d.d;
    it.x = r1(it.x + mx); it.y = r1(it.y + my);
  }

  // ---------- furniture drawing ----------
  function R(x, y, w, h, cls, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(rx || 0) + '" class="' + cls + '"/>'; }
  function L(x1, y1, x2, y2, cls) { return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" class="' + (cls || "fd") + '"/>'; }
  function C(cx, cy, r, cls) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" class="' + cls + '"/>'; }
  function shapeSvg(it) {
    var T = TYPES[it.t] || { s: "box" }, w = it.w, d = it.d, x = -w / 2, y = -d / 2, o = "";
    switch (T.s) {
      case "sofa":
        var arm = Math.min(16, w * 0.09), bk = Math.min(20, d * 0.24), seats = T.seats || (w >= 180 ? 3 : 2), sw = (w - 2 * arm) / seats;
        o = R(x, y, w, d, "fu", 8) + L(x + arm, y + 3, x + arm, -y - 3) + L(-x - arm, y + 3, -x - arm, -y - 3) + R(x + arm + 2, -y - bk, w - 2 * arm - 4, bk - 4, "fd", 4);
        for (var i = 1; i < seats; i++) o += L(x + arm + i * sw, y + 6, x + arm + i * sw, -y - bk - 2);
        return o;
      case "armchair":
        return R(x, y, w, d, "fu", 10) + L(x + 13, y + 4, x + 13, -y - 4) + L(-x - 13, y + 4, -x - 13, -y - 4) + R(x + 15, -y - 19, w - 30, 15, "fd", 4);
      case "pill": return R(x, y, w, d, "fu", Math.min(w, d) / 2);
      case "circle": return C(0, 0, w / 2, "fu");
      case "lamp": var k = w / 2 * 0.7; return C(0, 0, w / 2, "fu") + L(-k, -k, k, k) + L(-k, k, k, -k);
      case "plant": return C(0, 0, w / 2, "pl") + C(0, 0, w / 2 * 0.45, "pl2");
      case "tv": return R(x, y, w, d, "fu", 2) + R(-w * 0.38, -y - 9, w * 0.76, 5, "tv", 1);
      case "cabinet":
        o = R(x, y, w, d, "fu", 2); var n = Math.max(1, Math.round(w / 52));
        for (var c = 1; c < n; c++) o += L(x + w * c / n, y + 2, x + w * c / n, -y - 2);
        return o;
      case "rug": return R(x, y, w, d, "rug", 4);
      case "table": return R(x, y, w, d, "fu", 3) + L(0, y + 3, 0, -y - 3);
      case "chair": return R(x, y, w, d, "fu", 7) + R(x + 3, -y - 11, w - 6, 8, "fd", 3);
      case "bench": return R(x, y, w, d, "fu", 4) + L(x + 6, 0, -x - 6, 0);
      case "desk": return R(x, y, w, d, "fu", 2) + R(-16, -11, 32, 22, "fd", 2);
      case "ochair": return C(0, 0, w / 2 * 0.9, "fu") + R(-w * 0.35, w / 2 * 0.7, w * 0.7, 10, "fu", 5);
      case "shelf": return R(x, y, w, d, "fu", 2) + L(x + 2, 0, -x - 2, 0);
      case "bed":
        var ph = Math.min(32, d * 0.16), py = -y - 8 - ph - 4;
        return R(x, y, w, d, "fu", 5) + R(x, -y - 8, w, 8, "fd", 2) + R(x + 9, py, w / 2 - 14, ph, "fu", 6) + R(5, py, w / 2 - 14, ph, "fu", 6)
          + R(x + 5, y + 5, w - 10, d - ph - 26, "fd", 8) + L(x + 8, y + 50, -x - 8, y + 50);
      case "wardrobe":
        o = R(x, y, w, d, "fu", 2); var m = Math.max(1, Math.round(w / 50));
        for (var q = 1; q < m; q++) o += L(x + w * q / m, y + 2, x + w * q / m, -y - 2);
        return o + L(x + 2, 0, -x - 2, 0, "rail");
      case "drawers": return R(x, y, w, d, "fu", 3) + L(x + 4, y + d / 3, -x - 4, y + d / 3) + L(x + 4, y + 2 * d / 3, -x - 4, y + 2 * d / 3);
      case "wshelf": return R(x, y, w, d, "fu", 2);
      case "ocab":
        o = R(x, y, w, d, "fu", 2); var no = Math.max(1, Math.round(w / 40));
        for (var oc = 1; oc < no; oc++) o += L(x + w * oc / no, y + 2, x + w * oc / no, -y - 2);
        return o + L(x + 3, y + 5, -x - 3, y + 5);
      case "divider":
        var bkd = Math.min(26, d * 0.45), split = -y - bkd;
        o = R(x, y, w, d, "fu", 2) + L(x + 1, split, -x - 1, split) + L(0, y + 2, 0, split - 1);
        for (var bx = x + 5; bx < -x - 3; bx += 4.5) o += L(bx, split + 3, bx, -y - 3, "bk");
        return o;
      case "square": return R(x, y, w, d, "fu", 4) + R(x + 6, y + 6, w - 12, d - 12, "fd", 2);
      case "trunk": return R(x, y, w, d, "fu", 5) + L(x + 3, y + d * 0.32, -x - 3, y + d * 0.32) + L(x + w * 0.22, y + 2, x + w * 0.22, -y - 2) + L(-x - w * 0.22, y + 2, -x - w * 0.22, -y - 2);
      case "stump": return C(0, 0, w / 2, "fu") + C(0, 0, w / 2 * 0.68, "fd") + C(0, 0, w / 2 * 0.36, "fd");
      case "pouf": return C(0, 0, w / 2, "fu") + C(0, 0, w / 2 * 0.55, "fd");
      case "coat": var cr = w / 2 * 0.62; return C(0, 0, w / 2, "fu") + L(-cr, 0, cr, 0) + L(0, -cr, 0, cr) + C(0, 0, 4, "fu");
      case "rack":
        o = R(x, y, w, d, "fu", 3) + L(x + 4, 0, -x - 4, 0, "rail");
        for (var hx = x + 12; hx < -x - 6; hx += 12) o += L(hx - 3, -d * 0.32, hx + 3, d * 0.32);
        return o;
      case "walltable": return R(x, y, w, d, "fu", 2) + L(x + 2, -y - 6, -x - 2, -y - 6);
      case "planter":
        o = R(x, y, w, d, "fu", 4); var np = Math.max(1, Math.floor(w / 26));
        for (var pi = 0; pi < np; pi++) o += C(x + w * (pi + 0.5) / np, 0, Math.min(d * 0.36, 11), "pl");
        return o;
      default: return R(x, y, w, d, "fu", 2);
    }
  }
  function frontIcon(t, w, d, h) {
    function El(cx, cy, rx, ry, c, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"' + (rot ? ' transform="rotate(' + rot + " " + cx + " " + cy + ')"' : "") + "/>"; }
    function Pth(dd, c) { return '<path d="' + dd + '" class="' + c + '"/>'; }
    function bookRow(x0, x1, yb, maxH) {
      var o = "", x = x0, k = 0;
      while (x < x1 - 2.5) {
        var bw = 2 + (k * 7 % 3) * 0.6, bh = Math.max(2, maxH - (k * 5 % 4));
        if (k % 6 === 4) { x += 2.5; k++; continue; }
        o += R(x, yb - bh, bw, bh, "bkf", 0.3); x += bw + 0.8; k++;
      }
      return o;
    }
    var o = "";
    switch (t) {
      case "shelf": {
        var wide = w >= 110, x0 = wide ? 5 : 11, x1 = wide ? 43 : 37, top = (h || (w < 70 ? 115 : 190)) < 140 ? 19 : 4;
        var n = top < 10 ? 4 : 2, sh = (44 - top) / n;
        o = R(x0, top, x1 - x0, 44 - top, "fu", 1);
        for (var i = 1; i < n; i++) o += L(x0, top + sh * i, x1, top + sh * i, "ln");
        for (var j = 0; j < n; j++) o += bookRow(x0 + 2, x1 - 1, top + sh * (j + 1) - 0.8, sh - 3);
        return o;
      }
      case "cabinet":
        if (w < 40 || d < 30) break;
        return R(4, 21, 40, 18, "fu", 1) + L(8, 39, 8, 44, "ln") + L(40, 39, 40, 44, "ln") + L(17.3, 21, 17.3, 39, "fd") + L(30.6, 21, 30.6, 39, "fd")
          + L(15.5, 28, 15.5, 32, "ln") + L(32.4, 28, 32.4, 32, "ln") + Pth("M33 21 L34 13 Q35 11 36.5 13 L37.5 21 Z", "fu") + bookRow(8, 15, 21, 7);
      case "shoe": return R(10, 13, 28, 31, "fu", 1) + L(10, 23.3, 38, 23.3, "fd") + L(10, 33.6, 38, 33.6, "fd") + L(21, 16, 27, 16, "ln") + L(21, 26.5, 27, 26.5, "ln") + L(21, 37, 27, 37, "ln");
      case "ocab": {
        var hh = h || 120, tp = hh <= 90 ? 21 : hh <= 150 ? 11 : 3, mid = tp + (44 - tp) * 0.45, x2 = w >= 110 ? 5 : 10, x3 = w >= 110 ? 43 : 38;
        o = R(x2, tp, x3 - x2, 44 - tp, "fu", 1) + L(24, tp, 24, 42, "fd") + L(x2, 42, x3, 42, "fd") + L(21.5, mid - 3, 21.5, mid + 3, "ln") + L(26.5, mid - 3, 26.5, mid + 3, "ln");
        if (hh > 150) o += L(x2, 24, x3, 24, "fd");
        return o;
      }
      case "wardrobe":
        o = R(8, 3, 32, 41, "fu", 1);
        return w >= 80 ? o + L(24, 3, 24, 44, "fd") + L(21.5, 19, 21.5, 26, "ln") + L(26.5, 19, 26.5, 26, "ln") : o + L(35, 19, 35, 26, "ln");
      case "tvbench": return R(5, 32, 38, 9, "fu", 1) + L(8, 41, 8, 44, "ln") + L(40, 41, 40, 44, "ln") + L(24, 32, 24, 41, "fd") + R(8, 8, 32, 19, "tv", 1) + L(24, 27, 24, 31, "ln") + R(19, 30, 10, 1.6, "tv", 0.5);
      case "divider":
        return L(6, 4, 6, 44, "ln") + L(42, 4, 42, 44, "ln") + L(6, 4, 42, 4, "ln") + L(6, 13, 42, 13, "ln") + L(6, 21.5, 42, 21.5, "ln")
          + R(6, 30, 36, 14, "fu", 0) + L(24, 30, 24, 44, "fd") + bookRow(8, 40, 12.6, 7) + bookRow(8, 26, 21.1, 7) + R(28, 17, 12, 4.5, "fu", 0.5) + bookRow(8, 40, 29.6, 7);
      case "rack": {
        o = L(8, 6, 8, 43, "ln") + L(40, 6, 40, 43, "ln") + L(6, 7, 42, 7, "ln") + L(4, 43, 12, 43, "ln") + L(36, 43, 44, 43, "ln");
        for (var g2 = 0; g2 < 5; g2++) { var gx = 11 + g2 * 5.6; o += Pth("M" + (gx + 2.4) + " 7 L" + (gx + 4.8) + " 10 L" + (gx + 4.8) + " " + (27 + (g2 % 2) * 6) + " L" + gx + " " + (27 + (g2 % 2) * 6) + " L" + gx + " 10 Z", "fu"); }
        return o;
      }
      case "coat": return L(24, 5, 24, 42, "ln") + L(15, 43, 33, 43, "ln") + L(18, 8, 30, 8, "ln") + Pth("M19 9 L29 9 L31 30 L17 30 Z", "fu") + L(24, 9, 24, 30, "fd");
      case "lamp": return L(17, 44, 31, 44, "ln") + L(24, 15, 24, 44, "ln") + Pth("M15 15 L33 15 L29.5 4 L18.5 4 Z", "fu");
      case "plant": return El(24, 18, 6.5, 12, "pl") + El(15.5, 23, 4.5, 9, "pl", -32) + El(32.5, 23, 4.5, 9, "pl", 32) + Pth("M16 31 L32 31 L29.5 44 L18.5 44 Z", "fu");
      case "desk": return R(3, 21, 42, 3, "fu", 0.8) + L(6, 24, 6, 44, "ln") + L(42, 24, 42, 44, "ln") + R(17, 9, 14, 10, "fu", 1) + L(14.5, 20.3, 33.5, 20.3, "ln");
      case "ochair": return R(16, 5, 16, 16, "fu", 3) + R(12, 23, 24, 5, "fu", 2) + L(24, 21, 24, 23, "ln") + L(24, 28, 24, 38, "ln") + L(13, 40, 35, 40, "ln") + C(13.5, 42, 1.6, "fu") + C(24, 42, 1.6, "fu") + C(34.5, 42, 1.6, "fu");
      case "dresser": return R(7, 15, 34, 26, "fu", 1) + L(7, 23.7, 41, 23.7, "fd") + L(7, 32.3, 41, 32.3, "fd") + L(21, 19.3, 27, 19.3, "ln") + L(21, 28, 27, 28, "ln") + L(21, 36.7, 27, 36.7, "ln") + L(10, 41, 10, 44, "ln") + L(38, 41, 38, 44, "ln");
      case "night": return R(13, 26, 22, 15, "fu", 1) + L(13, 33.5, 35, 33.5, "fd") + L(21.5, 29.7, 26.5, 29.7, "ln") + L(21.5, 37.2, 26.5, 37.2, "ln") + L(15, 41, 15, 44, "ln") + L(33, 41, 33, 44, "ln") + L(24, 15, 24, 26, "ln") + Pth("M18 15 L30 15 L28 8 L20 8 Z", "fu");
      case "wshelf": return L(4, 3, 4, 45, "fd") + R(4, 29, 40, 2.6, "fu", 0.4) + L(10, 31.6, 10, 36, "ln") + L(38, 31.6, 38, 36, "ln") + bookRow(7, 42, 29, 12);
      case "trunk": return R(6, 17, 36, 25, "fu", 2) + L(6, 24.5, 42, 24.5, "fd") + R(13, 17, 3, 25, "fd", 0.4) + R(32, 17, 3, 25, "fd", 0.4) + Pth("M21 17 Q24 13.5 27 17", "ln") + L(9, 42, 9, 44, "ln") + L(39, 42, 39, 44, "ln");
      case "stump": return Pth("M14 14 L34 14 L35.5 44 L12.5 44 Z", "fu") + El(24, 14, 10, 3.5, "fu") + El(24, 14, 5, 1.6, "fd") + L(18.5, 20, 18, 40, "fd") + L(29, 19, 30, 41, "fd");
      case "pouf": return R(9, 21, 30, 21, "fu", 9) + L(10, 31.5, 38, 31.5, "fd");
      case "walltable": return L(42, 3, 42, 45, "fd") + R(13, 21, 29, 3, "fu", 0.6) + Pth("M42 24 L31 24 L42 35", "ln");
      case "planter": return El(14, 23, 5, 8, "pl") + El(24, 20, 5.5, 10, "pl") + El(34, 23, 5, 8, "pl") + R(5, 29, 38, 14, "fu", 1.5);
    }
    return null;
  }
  function iconSvg(t, w, d, cls, h) {
    var T = TYPES[t] || {}; d = T.round ? w : d;
    var fi = frontIcon(t, w, d, h);
    if (fi) return '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + fi + "</svg>";
    var m = Math.max(w, d), pad = m * 0.06 + 1.5;
    var sh = shapeSvg({ id: "icon", t: t, n: "", w: w, d: d, x: 0, y: 0, r: 0 });
    return '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="' + f(-m / 2 - pad) + " " + f(-m / 2 - pad) + " " + f(m + 2 * pad) + " " + f(m + 2 * pad) + '" aria-hidden="true" focusable="false">' + sh + "</svg>";
  }
  function pieceSvg(it) {
    var T = TYPES[it.t] || {};
    var cls = "pc" + (sel === it.id ? " sel" : (problems.byId[it.id] ? " " + problems.byId[it.id] : ""));
    var lbl = "";
    var avail = (Math.round(norm(it.r) / 90) % 2 === 1) ? it.d : it.w;
    if (labelsOn && Math.min(it.w, it.d) >= 38 && !T.round && !T.rug && it.t !== "chair" && it.n.length * 6.6 <= avail - 6) {
      lbl = '<text class="lbl" text-anchor="middle" dy="0.35em" transform="rotate(' + f(-it.r) + ')">' + esc(it.n) + "</text>";
    }
    return '<g class="' + cls + '" data-id="' + it.id + '" transform="translate(' + f(it.x) + " " + f(it.y) + ") rotate(" + f(it.r) + ')">' + shapeSvg(it) + lbl + "</g>";
  }
  function pxPerCm() {
    var w = svg.clientWidth || 800, h = svg.clientHeight || 600;
    return Math.min(w / vb[2], h / vb[3]);
  }
  function drawPieces() {
    var rugs = "", rest = "";
    items.forEach(function (it) { if ((TYPES[it.t] || {}).rug) rugs += pieceSvg(it); else if (it.id !== sel) rest += pieceSvg(it); });
    var s = items.filter(function (it) { return it.id === sel && !(TYPES[it.t] || {}).rug; })[0];
    if (s) rest += pieceSvg(s);
    gRugs.innerHTML = rugs; gPieces.innerHTML = rest;
  }
  function drawOverlay() {
    var it = getSel();
    if (!it) { gOv.innerHTML = ""; return; }
    var k = 1 / pxPerCm(), o = "";
    var P = corners(it);
    o += '<polygon points="' + P.map(function (p) { return f(p[0]) + "," + f(p[1]); }).join(" ") + '" class="selbox" stroke-width="' + f(1.4 * k) + '"/>';
    var th = it.r * Math.PI / 180, fx = Math.sin(th), fy = -Math.cos(th), reach = it.d / 2 + 26 * k;
    if ((TYPES[it.t] || {}).round) reach = it.w / 2 + 26 * k;
    var hx = it.x + fx * reach, hy = it.y + fy * reach;
    o += L(it.x + fx * (reach - 18 * k), it.y + fy * (reach - 18 * k), hx, hy, "hline").replace("/>", ' stroke-width="' + f(1.5 * k) + '"/>');
    o += '<circle cx="' + f(hx) + '" cy="' + f(hy) + '" r="' + f(10 * k) + '" class="handle" data-handle="rot" stroke-width="' + f(2 * k) + '"/>';
    var g = gaps(it, 400, solidGeo());
    var fs = 12 * k;
    Object.keys(g).forEach(function (key) {
      var q = g[key]; if (q.d < 1.5) return;
      var x2 = q.x + q.v[0] * q.d, y2 = q.y + q.v[1] * q.d, tick = 5 * k;
      var horiz = key === "l" || key === "r";
      o += '<g stroke-width="' + f(1.3 * k) + '">' + L(q.x, q.y, x2, y2, "dl") +
        (horiz ? L(x2, y2 - tick, x2, y2 + tick, "dl") : L(x2 - tick, y2, x2 + tick, y2, "dl")) + "</g>";
      var tx = (q.x + x2) / 2 + (horiz ? 0 : 5 * k), ty = (q.y + y2) / 2 + (horiz ? -5 * k : fs * 0.35);
      var approx = it.r % 90 !== 0 ? "≈" : "";
      o += '<text x="' + f(tx) + '" y="' + f(ty) + '" class="dt" text-anchor="' + (horiz ? "middle" : "start") + '" font-size="' + f(fs) + '" stroke-width="' + f(3 * k) + '">' + approx + Math.round(q.d) + "</text>";
    });
    var bb = aabb(P);
    o += '<text x="' + f(bb[0] - 6 * k) + '" y="' + f(bb[3] + 14 * k) + '" class="szt" text-anchor="end" font-size="' + f(fs) + '" stroke-width="' + f(3 * k) + '">' + Math.round(it.w) + (TYPES[it.t].round ? " Ø" : " × " + Math.round(it.d)) + " cm" + (HEIGHTED[it.t] ? ", " + Math.round(hgt(it)) + " high" : "") + "</text>";
    gOv.innerHTML = o;
  }
  var rafPending = false;
  function render() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () {
      rafPending = false;
      computeProblems();
      drawPieces();
      drawOverlay();
      drawPanel();
      if (v3.active) v3.sync();
    });
  }

  // ---------- panel ----------
  function getSel() { for (var i = 0; i < items.length; i++) if (items[i].id === sel) return items[i]; return null; }
  function drawPanel() {
    var it = getSel();
    $("selcard").hidden = !it; $("nosel").hidden = !!it;
    if (it) {
      var T = TYPES[it.t] || {};
      if (document.activeElement !== $("f-name")) $("f-name").value = it.n;
      if (document.activeElement !== $("f-w")) $("f-w").value = Math.round(it.w);
      if (document.activeElement !== $("f-d")) $("f-d").value = Math.round(it.d);
      $("fd-wrap").hidden = !!T.round;
      $("fh-wrap").hidden = !HEIGHTED[it.t];
      if (HEIGHTED[it.t] && document.activeElement !== $("f-h")) $("f-h").value = Math.round(hgt(it));
      $("l-w").textContent = T.round ? "Diameter, cm" : (T.s === "bed" ? "Width incl. frame, cm" : "Width, cm");
      $("angle").textContent = Math.round(norm(it.r)) + "°";
      $("selhint").hidden = !T.hint; $("selhint").textContent = T.hint || "";
    }
    var ch = $("checks");
    if (!problems.list.length) { ch.innerHTML = '<p class="allclear">All clear: nothing in walls, doors or other pieces.</p>'; $("ccount").textContent = ""; }
    else {
      $("ccount").textContent = problems.list.length;
      ch.innerHTML = '<ul class="checks">' + problems.list.map(function (p) { return '<li class="' + p.sev + '"><button type="button" data-pick="' + p.id + '">' + esc(p.msg) + "</button></li>"; }).join("") + "</ul>";
    }
    var groups = {};
    items.forEach(function (x) { var rn = roomOf(x.x, x.y); (groups[rn] = groups[rn] || []).push(x); });
    var order = ROOMS.map(function (r) { return r.n; }).concat(["Outside"]);
    var html = "";
    order.forEach(function (rn) {
      if (!groups[rn]) return;
      html += '<li class="room">' + esc(rn) + "</li>";
      groups[rn].forEach(function (x) {
        var T = TYPES[x.t] || {};
        html += '<li><button type="button" data-pick="' + x.id + '"><span class="ii">' + iconSvg(x.t, x.w, x.d, "sm", x.h || defH(x)) + "<span>" + esc(x.n) + '</span></span><span class="sz">' + Math.round(x.w) + (T.round ? " Ø" : " × " + Math.round(x.d)) + (x.h ? " · " + Math.round(x.h) + " h" : "") + "</span></button></li>";
      });
    });
    $("inv").innerHTML = html || '<li class="muted">Nothing placed yet. Add furniture above.</li>';
    $("icount").textContent = items.length ? items.length + " pieces" : "";
    $("undo").disabled = !hist.length; $("redo").disabled = !fut.length;
  }
  function buildCatalog() {
    var groups = CATALOG.map(function (g) { return [g[0], g[1]]; });
    SETS.forEach(function (s) { if (!groups.some(function (g) { return g[0] === s.group; })) groups.push([s.group || "Ready-made sets", []]); });
    $("catalog").innerHTML = groups.map(function (g, gi) {
      var sets = SETS.filter(function (s) { return (s.group || "Ready-made sets") === g[0]; }).map(function (s) {
        return '<button class="chip" type="button" data-set="' + esc(s.id) + '">' + esc(s.label || s.id) + "</button>";
      }).join("");
      var tiles = g[1].map(function (e, ei) {
        var T = TYPES[e[0]], w = e[2] || T.w, d = T.round ? w : (e[3] || T.d), name = e[1] || T.n;
        var size = T.round ? "Ø " + w : w + " × " + d + (e[4] ? " × " + e[4] : "");
        return '<button class="tile" type="button" data-add="' + gi + ":" + ei + '" title="' + esc(name + ", " + size + " cm") + '">' + iconSvg(e[0], w, d, "", e[4]) +
          '<span class="tn">' + esc(name) + '</span><span class="ts">' + size + "</span></button>";
      }).join("");
      return "<div><h3>" + esc(g[0]) + "</h3>" + (sets ? '<div class="chips">' + sets + "</div>" : "") + (tiles ? '<div class="tiles">' + tiles + "</div>" : "") + "</div>";
    }).join("");
    buildCatalog.groups = groups;
    var P = H.presets || {};
    $("presets").innerHTML = Object.keys(P).map(function (k) {
      return '<button class="btn" type="button" data-preset="' + esc(k) + '"><b>' + esc(P[k].t || k) + "</b><span>" + esc(P[k].s || "") + "</span></button>";
    }).join("");
    $("presets").parentNode.hidden = !Object.keys(P).length;
  }

  // ---------- history + saving (this browser only) ----------
  function snapshot() { return clone(items); }
  function commit(before) {
    hist.push(before); if (hist.length > 100) hist.shift(); fut = [];
    save(); render();
  }
  function undo() { if (!hist.length) return; fut.push(snapshot()); items = hist.pop(); if (!getSel()) sel = null; save(); render(); }
  function redo() { if (!fut.length) return; hist.push(snapshot()); items = fut.pop(); if (!getSel()) sel = null; save(); render(); }
  function plain(list) { return list.map(function (it) { var o = { id: it.id, t: it.t, n: it.n, w: r1(it.w), d: r1(it.d), x: r1(it.x), y: r1(it.y), r: Math.round(norm(it.r)) }; if (it.h) o.h = r1(it.h); return o; }); }
  function save() {
    store(KEY, JSON.stringify(plain(items)));
  }
  function applyItems(list) {
    if (!Array.isArray(list)) return;
    items = list.filter(function (x) { return TYPES[x.t]; }).map(function (x) { var o = { id: x.id || uid(), t: x.t, n: x.n || TYPES[x.t].n, w: +x.w, d: +x.d, x: +x.x, y: +x.y, r: +x.r || 0 }; if (+x.h) o.h = +x.h; return o; });
    if (!getSel()) sel = null;
    render();
  }

  // ---------- saved versions ----------
  var armedDelete = null;
  function localSaved() { try { return JSON.parse(store(KEY + ":saved") || "[]"); } catch (e) { return []; } }
  function drawSaved() {
    var list = localSaved();
    $("saved").innerHTML = list.length ? list.map(function (s) {
      var dt = s.savedAt ? new Date(s.savedAt) : null;
      var when = dt ? dt.toLocaleDateString(undefined, { day: "numeric", month: "short" }) + ", " + dt.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }) : "";
      return '<li><div style="min-width:0"><div class="nm">' + esc(s.name || "Untitled") + '</div><div class="meta">' + when + " · " + (s.items || []).length + ' pieces</div></div><div class="row"><button class="btn" type="button" data-open="' + esc(s.id) + '">Open</button><button class="btn danger" type="button" data-delsaved="' + esc(s.id) + '">' + (armedDelete === s.id ? "Delete?" : "Delete") + "</button></div></li>";
    }).join("") : '<li class="muted small" style="border:0;padding:0">No saved versions yet. Name the current plan and save a copy to compare later.</li>';
  }
  $("saveform").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("f-save").value.trim() || ("Version " + new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }));
    var body = { id: "l" + Date.now(), name: name, items: plain(items), savedAt: Date.now() };
    var l = localSaved(); l.unshift(body); store(KEY + ":saved", JSON.stringify(l.slice(0, 30)));
    drawSaved(); toast("Saved “" + name + "” in this browser"); $("f-save").value = "";
  });
  $("saved").addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]"), dl = e.target.closest("[data-delsaved]");
    var list = localSaved();
    if (o) {
      var s = list.filter(function (x) { return x.id === o.dataset.open; })[0]; if (!s) return;
      var before = snapshot(); sel = null; applyItems(clone(s.items)); commit(before); toast("Opened “" + (s.name || "Untitled") + "”. Undo to go back.");
    }
    if (dl) {
      var id = dl.dataset.delsaved;
      if (armedDelete !== id) { armedDelete = id; drawSaved(); return; }
      armedDelete = null;
      store(KEY + ":saved", JSON.stringify(list.filter(function (x) { return x.id !== id; }))); drawSaved();
    }
  });

  // ---------- toast ----------
  var toastT = null;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600); }

  // ---------- plan view: zoom and pan ----------
  function setVB() { svg.setAttribute("viewBox", vb.map(f).join(" ")); drawOverlay(); }
  function toSvg(cx, cy) { var pt = svg.createSVGPoint(); pt.x = cx; pt.y = cy; var m = svg.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; }
  function zoomAt(factor, cx, cy) {
    var p = toSvg(cx, cy), nw = Math.min(4000, Math.max(120, vb[2] / factor)), k = nw / vb[2];
    vb = [p.x - (p.x - vb[0]) * k, p.y - (p.y - vb[1]) * k, nw, vb[3] * k]; setVB();
  }
  function centreOfView() {
    if (v3.active && v3.focus) return v3.focus();
    return { x: vb[0] + vb[2] / 2, y: vb[1] + vb[3] / 2 };
  }
  $("zin").addEventListener("click", function () { var r = svg.getBoundingClientRect(); zoomAt(1.3, r.left + r.width / 2, r.top + r.height / 2); });
  $("zout").addEventListener("click", function () { var r = svg.getBoundingClientRect(); zoomAt(1 / 1.3, r.left + r.width / 2, r.top + r.height / 2); });
  $("zfit").addEventListener("click", function () { vb = HOME_VB.slice(); setVB(); });
  svg.addEventListener("wheel", function (e) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY);
    else { var k = vb[2] / (svg.clientWidth || 800); vb[0] += e.deltaX * k; vb[1] += e.deltaY * k; setVB(); }
  }, { passive: false });
  // ?debug=1 shows the cursor position in cm: handy when writing a house file
  if (PARAMS.has("debug")) {
    $("coords").hidden = false; $("coords").textContent = "Point at the plan to read x, y in cm";
    svg.addEventListener("pointermove", function (e) { var p = toSvg(e.clientX, e.clientY); $("coords").textContent = "x " + Math.round(p.x) + " · y " + Math.round(p.y) + " cm"; });
  }

  // ---------- pointer interaction ----------
  var drag = null, pointers = {}, pinch = null;
  function snapPos(v) { return snapOn ? Math.round(v / 5) * 5 : r1(v); }
  svg.addEventListener("pointerdown", function (e) {
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(pointers);
    if (ids.length === 2) {
      if (drag && drag.moved && drag.it) { drag.it.x = drag.ox; drag.it.y = drag.oy; }
      drag = null;
      var a = pointers[ids[0]], b = pointers[ids[1]];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      return;
    }
    svg.setPointerCapture(e.pointerId);
    $("hint").hidden = true;
    var p = toSvg(e.clientX, e.clientY);
    var h = e.target.closest("[data-handle]");
    if (h && getSel()) { var it0 = getSel(); drag = { mode: "rot", it: it0, before: snapshot(), or: it0.r, moved: false }; return; }
    var g = e.target.closest(".pc");
    if (g) {
      var it = items.filter(function (x) { return x.id === g.dataset.id; })[0];
      if (!it) return;
      sel = it.id;
      drag = { mode: "move", it: it, before: snapshot(), dx: p.x - it.x, dy: p.y - it.y, ox: it.x, oy: it.y, moved: false, sx: e.clientX, sy: e.clientY };
      render(); return;
    }
    drag = { mode: "pan", sx: e.clientX, sy: e.clientY, vb0: vb.slice(), moved: false };
    svg.classList.add("panning");
  });
  svg.addEventListener("pointermove", function (e) {
    if (!pointers[e.pointerId]) return;
    pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
    if (pinch) {
      var ids = Object.keys(pointers); if (ids.length < 2) return;
      var a = pointers[ids[0]], b = pointers[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      zoomAt(d / pinch.d, mx, my);
      var k = vb[2] / (svg.clientWidth || 800); vb[0] -= (mx - pinch.mx) * k; vb[1] -= (my - pinch.my) * k; setVB();
      pinch.d = d; pinch.mx = mx; pinch.my = my; return;
    }
    if (!drag) return;
    if (drag.mode === "pan") {
      var scale = 1 / pxPerCm();
      vb[0] = drag.vb0[0] - (e.clientX - drag.sx) * scale; vb[1] = drag.vb0[1] - (e.clientY - drag.sy) * scale; drag.moved = true; setVB(); return;
    }
    var p = toSvg(e.clientX, e.clientY);
    if (drag.mode === "move") {
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 3) return;
      drag.moved = true;
      drag.it.x = snapPos(p.x - drag.dx); drag.it.y = snapPos(p.y - drag.dy);
      magnet(drag.it);
      render(); return;
    }
    if (drag.mode === "rot") {
      var ang = Math.atan2(p.x - drag.it.x, -(p.y - drag.it.y)) * 180 / Math.PI;
      drag.it.r = norm(e.shiftKey || !snapOn ? Math.round(ang) : Math.round(ang / 15) * 15);
      drag.moved = true; render();
    }
  });
  function endPointer(e) {
    delete pointers[e.pointerId];
    if (pinch) { if (Object.keys(pointers).length < 2) pinch = null; return; }
    if (!drag) return;
    var d = drag; drag = null; svg.classList.remove("panning");
    if (d.mode === "pan") { if (!d.moved && sel) { sel = null; render(); } return; }
    if (d.moved) commit(d.before); else render();
  }
  svg.addEventListener("pointerup", endPointer);
  svg.addEventListener("pointercancel", endPointer);

  // ---------- panel actions ----------
  function addPiece(t, n, w, d, h) {
    var T = TYPES[t], before = snapshot(), c = centreOfView();
    var it = { id: uid(), t: t, n: n || T.n, w: w || T.w, d: T.round ? (w || T.w) : (d || T.d), x: snapPos(c.x), y: snapPos(c.y), r: 0 };
    if (h) it.h = h;
    items.push(it); sel = it.id; commit(before);
    toast(v3.active ? it.n + " added in front of you. Switch to Plan to drag it into place." : it.n + " added in the middle of the view. Drag it into place.");
  }
  $("catalog").addEventListener("click", function (e) {
    var st = e.target.closest("[data-set]");
    if (st) {
      var S = SETS.filter(function (s) { return s.id === st.dataset.set; })[0]; if (!S) return;
      var bf = snapshot();
      items = items.filter(function (x) { return !S.room || roomOf(x.x, x.y) !== S.room; }).concat(specs(S.items));
      sel = null; commit(bf); toast((S.room ? S.room + " furnished" : "Set added") + ". Undo to get the old one back."); return;
    }
    var b = e.target.closest("[data-add]"); if (!b) return;
    var ix = b.dataset.add.split(":"), entry = buildCatalog.groups[+ix[0]][1][+ix[1]];
    addPiece(entry[0], entry[1], entry[2], entry[3], entry[4]);
  });
  $("presets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-preset]"); if (!b) return;
    var P = H.presets[b.dataset.preset], before = snapshot();
    items = specs(P.items); sel = null; commit(before);
    toast("Loaded " + (P.t || "layout") + ". Undo to go back.");
  });
  document.addEventListener("click", function (e) {
    var p = e.target.closest("[data-pick]"); if (!p) return;
    sel = p.dataset.pick; render();
  });
  function rotateSel(by) { var it = getSel(); if (!it) return; var before = snapshot(); it.r = norm(it.r + by); magnet(it); commit(before); }
  document.querySelectorAll("[data-rot]").forEach(function (b) { b.addEventListener("click", function () { rotateSel(+b.dataset.rot); }); });
  function dupSel() {
    var it = getSel(); if (!it) return; var before = snapshot();
    var c = clone(it); c.id = uid(); c.x = r1(c.x + 20); c.y = r1(c.y + 20); items.push(c); sel = c.id; commit(before);
  }
  function delSel() { var it = getSel(); if (!it) return; var before = snapshot(); items = items.filter(function (x) { return x.id !== it.id; }); sel = null; commit(before); toast(it.n + " removed. Undo to bring it back."); }
  $("dup").addEventListener("click", dupSel);
  $("del").addEventListener("click", delSel);
  function editField(id, fn) {
    var el = $(id), before = null;
    el.addEventListener("focus", function () { before = snapshot(); });
    el.addEventListener("change", function () {
      var it = getSel(); if (!it) return;
      fn(it, el.value);
      commit(before || snapshot()); before = snapshot();
    });
  }
  editField("f-name", function (it, v) { it.n = v.trim() || TYPES[it.t].n; });
  editField("f-w", function (it, v) { var n = Math.max(5, Math.min(600, +v || it.w)); it.w = n; if (TYPES[it.t].round) it.d = n; });
  editField("f-d", function (it, v) { it.d = Math.max(5, Math.min(600, +v || it.d)); });
  editField("f-h", function (it, v) { it.h = Math.max(20, Math.min(250, +v || hgt(it))); });
  $("undo").addEventListener("click", undo);
  $("redo").addEventListener("click", redo);
  $("snap").addEventListener("click", function () { snapOn = !snapOn; this.setAttribute("aria-pressed", String(snapOn)); });
  $("labels").addEventListener("click", function () { labelsOn = !labelsOn; this.setAttribute("aria-pressed", String(labelsOn)); render(); });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    var mod = e.ctrlKey || e.metaKey;
    if (v3.active && !mod) return;
    if (mod && e.key.toLowerCase() === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
    if (mod && e.key.toLowerCase() === "y") { e.preventDefault(); redo(); return; }
    var it = getSel(); if (!it) return;
    if (mod && e.key.toLowerCase() === "d") { e.preventDefault(); dupSel(); return; }
    var step = e.shiftKey ? 10 : 1, moved = null;
    if (e.key === "ArrowLeft") moved = [-step, 0]; else if (e.key === "ArrowRight") moved = [step, 0];
    else if (e.key === "ArrowUp") moved = [0, -step]; else if (e.key === "ArrowDown") moved = [0, step];
    if (moved) { e.preventDefault(); var before = snapshot(); it.x = r1(it.x + moved[0]); it.y = r1(it.y + moved[1]); commit(before); return; }
    if (e.key === "r" || e.key === "R") { rotateSel(e.shiftKey ? -90 : 90); return; }
    if (e.key === "q" || e.key === "Q") { rotateSel(-15); return; }
    if (e.key === "e" || e.key === "E") { rotateSel(15); return; }
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); delSel(); return; }
    if (e.key === "Escape") { sel = null; render(); }
  });
  window.addEventListener("resize", function () { drawOverlay(); });

  // ---------- 3D view ----------
  var v3 = (function () {
    var api = { active: false, sync: function () {}, show: null, hide: null, focus: null };
    var SRCS = ["https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js", "https://unpkg.com/three@0.128.0/build/three.min.js"];
    var failed = false;
    var VIEWS = H.rooms.filter(function (r) { return r.walk || r.look; }).map(function (r) {
      var bb = aabb([].concat.apply([], (r.rects || []).map(function (q) { return [[q[0], q[1]], [q[2], q[3]]]; })));
      var cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2, size = Math.max(bb[2] - bb[0], bb[3] - bb[1]) / 100;
      var wk = r.walk || { x: cx, y: cy, a: 0 }, lk = r.look || [cx, cy];
      return { n: r.short || r.name, x: wk.x, y: wk.y, a: wk.a || 0, ox: lk[0], oy: lk[1], dist: Math.max(5, Math.min(12, size * 1.3 + 2)) };
    });
    var CX = (BOUNDS[0] + BOUNDS[2]) / 2, CY = (BOUNDS[1] + BOUNDS[3]) / 2;
    var SPAN = Math.max(BOUNDS[2] - BOUNDS[0], BOUNDS[3] - BOUNDS[1]) / 100;
    var T3 = null, loading = false, ready = false;
    var renderer, scene, camera, furn, ceilings = [], raf = 0, lastT = 0, sig = "", solid = [];
    var mode = "walk", room = 0;
    var cam = { x: VIEWS[0] ? VIEWS[0].x : CX, y: VIEWS[0] ? VIEWS[0].y : CY, h: 160, a: VIEWS[0] ? VIEWS[0].a : 0, p: -6 };
    var orb = { tx: CX, ty: CY, az: 225, el: 58, dist: Math.max(6, SPAN * 1.2) };
    var keys = {}, joy = { x: 0, y: 0, id: null }, look = null, pinchD = null, pinchM = null, touchPts = {};
    var M = {};
    var el = $("three"), host = $("three-canvas"), load = $("t-load");
    var coarse = false;
    try { coarse = window.matchMedia("(pointer: coarse)").matches; } catch (e) { coarse = false; }

    function col(h) { return new T3.Color(h).convertSRGBToLinear(); }
    function std(h, o) {
      var m = new T3.MeshStandardMaterial({ color: col(h), roughness: 0.85, metalness: 0 });
      if (o) Object.keys(o).forEach(function (k) { m[k] = o[k]; });
      return m;
    }
    function rng(seed) {
      var h = 2166136261;
      for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
      return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    }
    var texCache = {};
    function canvasTex(key, w, h, draw) {
      if (!texCache[key]) {
        var c = document.createElement("canvas"); c.width = w; c.height = h;
        draw(c.getContext("2d"), w, h); texCache[key] = c;
      }
      var t = new T3.CanvasTexture(texCache[key]); t.encoding = T3.sRGBEncoding; t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 4;
      return t;
    }
    function texMat(key, w, h, draw, rx, ry, rough) {
      var t = canvasTex(key, w, h, draw); t.repeat.set(rx, ry);
      return new T3.MeshStandardMaterial({ map: t, roughness: rough });
    }
    function parquet(ctx, w, h) {
      var r = rng("parquet"), row = w / 20;
      for (var y = 0; y < 20; y++) {
        var x = -r() * 120;
        while (x < w) {
          var L = 90 + r() * 170, l = 66 + r() * 10, hue = 33 + r() * 6;
          ctx.fillStyle = "hsl(" + hue + ",48%," + l + "%)"; ctx.fillRect(x, y * row, L, row);
          ctx.fillStyle = "rgba(90,60,30,0.08)";
          for (var g = 0; g < 3; g++) ctx.fillRect(x, y * row + r() * row, L, 1);
          ctx.fillStyle = "rgba(80,55,30,0.35)"; ctx.fillRect(x, y * row, 1.2, row);
          x += L;
        }
        ctx.fillStyle = "rgba(80,55,30,0.3)"; ctx.fillRect(0, y * row, w, 1);
      }
    }
    function tiles(ctx, w, h) {
      ctx.fillStyle = "#EEF1F1"; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#B9C0C2"; var n = 3;
      for (var i = 0; i <= n; i++) { ctx.fillRect(i * w / n - 1, 0, 2, h); ctx.fillRect(0, i * h / n - 1, w, 2); }
    }
    function brick(pal) {
      return function (ctx, w, h) {
        var r = rng("brick" + pal[0]), rows = 16, rh = h / rows, bw = w / 4.4;
        ctx.fillStyle = pal[pal.length - 1]; ctx.fillRect(0, 0, w, h);
        for (var y = 0; y < rows; y++) {
          var off = (y % 2) * bw / 2;
          for (var x = -bw; x < w + bw; x += bw) {
            ctx.fillStyle = pal[Math.floor(r() * (pal.length - 1))];
            ctx.fillRect(x + off + 2, y * rh + 2, bw - 4, rh - 4);
          }
        }
      };
    }
    var BRICKS = {
      brickRed: brick(["#8E4B3B", "#A35A43", "#7A5450", "#9C6B5A", "#6E4C48", "#B07A62", "#C9BFB2"]),
      brickYellow: brick(["#D9BE85", "#CDB078", "#E0C892", "#C7A86F", "#E8DCC2"])
    };

    function materials() {
      M.wall = std("#F1F0EC", { roughness: 0.95 });
      M.ceil = std("#F7F7F4", { roughness: 1 }); M.ceil.emissive = col("#E4E2DC"); M.ceil.emissiveIntensity = 0.6;
      M.concrete = std("#B9BAB5", { roughness: 1 });
      M.glass = new T3.MeshStandardMaterial({ color: col("#CFE3EE"), transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false });
      M.frosted = new T3.MeshStandardMaterial({ color: col("#EEF3F2"), transparent: true, opacity: 0.8, roughness: 0.6 });
      M.frame = std("#EDEDE8", { roughness: 0.6 });
      M.kitchen = std("#E6D0C4", { roughness: 0.7 });
      M.counter = std("#F2F1EC", { roughness: 0.5 });
      M.dark = std("#2B2B2B", { roughness: 0.6 });
      M.steel = std("#B8BCBF", { roughness: 0.35, metalness: 0.6 });
      M.white = std("#F4F2EE", { roughness: 0.7 });
      M.porcelain = std("#FBFBF8", { roughness: 0.25 });
      M.door = std("#F3F1EB", { roughness: 0.6 });
      M.fabric = std("#CFC3B1"); M.fabric2 = std("#DCD2C3"); M.fabricDark = std("#4A4C4E");
      M.outdoor = std("#8D958B"); M.outdoor2 = std("#A3AA9F");
      M.rust = std("#A3553B"); M.rust2 = std("#B8694C");
      M.ochre = std("#C6943E"); M.rattan = std("#C9A46B", { roughness: 0.9 });
      M.oak = std("#C49A6C", { roughness: 0.7 }); M.oakLight = std("#D7B48A", { roughness: 0.7 });
      M.teak = std("#7A4D2E", { roughness: 0.7 }); M.walnut = std("#5E3C26", { roughness: 0.7 });
      M.black = std("#262626", { roughness: 0.5, metalness: 0.3 });
      M.screen = std("#101215", { roughness: 0.25 });
      M.duvet = std("#D8CDBE"); M.pillow = std("#F6F3EC");
      M.rug = std("#D8CDBB", { roughness: 1 }); M.orug = std("#A7B19F", { roughness: 1 });
      M.leather = std("#6B4A2F", { roughness: 0.6 }); M.leatherDark = std("#4A321F", { roughness: 0.6 });
      M.choc = std("#5A4334", { roughness: 1 }); M.choc2 = std("#6A4F3D", { roughness: 1 }); M.darkWood = std("#4B3427", { roughness: 0.5 });
      M.velvet = std("#8B8C8B", { roughness: 0.8 }); M.velvet2 = std("#9E9E9B", { roughness: 0.8 }); M.beigeMetal = std("#D8CAB3", { roughness: 0.45, metalness: 0.3 });
      M.led = new T3.MeshStandardMaterial({ color: col("#FFE6BD"), emissive: col("#FFC774"), emissiveIntensity: 0.9 });
      M.wood = std("#9C7A55", { roughness: 0.9 }); M.woodLight = std("#C9AB82", { roughness: 0.9 });
      M.pot = std("#B8653F", { roughness: 0.9 }); M.planter = std("#E7E5DF", { roughness: 0.8 });
      M.green = [std("#55764A"), std("#6A8C55"), std("#4A6A40"), std("#7A9A5C")];
      M.books = ["#A3553B", "#3E5A6B", "#C6943E", "#E2D9C9", "#5B6E4C", "#7A4D2E", "#2F3437", "#B7A58A", "#8F3E3A", "#D8C9A8"].map(function (h) { return std(h); });
      M.clothes = ["#2F3437", "#8C8F93", "#E5E0D6", "#3E5A6B", "#A3553B", "#C9B79C", "#5B6E4C", "#F1EEE8"].map(function (h) { return std(h); });
      M.shade = new T3.MeshStandardMaterial({ color: col("#F3E7D3"), emissive: col("#FFD9A0"), emissiveIntensity: 0.55, roughness: 0.9, side: T3.DoubleSide });
      M.grass = std("#7E9E5B", { roughness: 1 });
      M.buildingY = std("#D8C28E", { roughness: 1 });
      M.roof = std("#3E4142");
      M.leaves = std("#5D7E46");
    }

    // ---------- primitive helpers (metres) ----------
    function bx(g, w, h, d, x, y0, z, mat, noShadow) {
      var m = new T3.Mesh(new T3.BoxGeometry(Math.max(w, 0.001), Math.max(h, 0.001), Math.max(d, 0.001)), mat);
      m.position.set(x, y0 + h / 2, z);
      if (!noShadow) { m.castShadow = true; m.receiveShadow = true; }
      g.add(m); return m;
    }
    function cy(g, rt, rb, h, x, y0, z, mat, seg) {
      var m = new T3.Mesh(new T3.CylinderGeometry(rt, rb, h, seg || 20), mat);
      m.position.set(x, y0 + h / 2, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
    }
    function sp(g, r, x, y, z, mat) {
      var m = new T3.Mesh(new T3.SphereGeometry(r, 14, 10), mat);
      m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m;
    }
    function cmBox(g, x0, y0, x1, y1, z0, z1, mat, noShadow) {
      return bx(g, (x1 - x0) / 100, (z1 - z0) / 100, (y1 - y0) / 100, (x0 + x1) / 200, z0 / 100, (y0 + y1) / 200, mat, noShadow);
    }
    function legs(g, w, d, h, inset, mat, t) {
      t = t || 0.035;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { bx(g, t, h, t, s[0] * (w / 2 - inset), 0, s[1] * (d / 2 - inset), mat); });
    }
    function books(g, r, x0, x1, y, z, depth, maxH) {
      var x = x0;
      while (x < x1 - 0.025) {
        if (r() < 0.1) { x += 0.06 + r() * 0.08; continue; }
        var bw = 0.018 + r() * 0.03, bh = Math.min(maxH, 0.16 + r() * 0.12);
        bx(g, bw, bh, depth * (0.75 + r() * 0.2), x + bw / 2, y, z, M.books[Math.floor(r() * M.books.length)], true);
        x += bw + 0.002;
      }
    }
    function plane(g, x0, y0, x1, y1, h, mat, up) {
      var m = new T3.Mesh(new T3.PlaneGeometry((x1 - x0) / 100, (y1 - y0) / 100), mat);
      m.rotation.x = up ? Math.PI / 2 : -Math.PI / 2; m.position.set((x0 + x1) / 200, h, (y0 + y1) / 200); m.receiveShadow = true; g.add(m); return m;
    }
    function inFloorOnly(x, y) { for (var i = 0; i < FLOORS.length; i++) if (inR(x, y, FLOORS[i], 0)) return true; return false; }

    // ---------- the home ----------
    function building() {
      var g = new T3.Group();
      var eb = aabb(ENV);
      plane(g, eb[0], eb[1], eb[2], eb[3], 0, texMat("parquet", 1024, 1024, parquet, (eb[2] - eb[0]) / 100, (eb[3] - eb[1]) / 100, 0.62));
      ROOM_FLOORS.forEach(function (fl) {
        var r = fl.r;
        if (fl.kind === "tile") plane(g, r[0], r[1], r[2], r[3], 0.002, texMat("tiles", 256, 256, tiles, (r[2] - r[0]) / 60, (r[3] - r[1]) / 60, 0.4));
        else if (fl.kind === "outdoor") plane(g, r[0], r[1], r[2], r[3], 0.002, M.concrete);
        else if (!inPoly((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, ENV)) plane(g, r[0], r[1], r[2], r[3], 0.001, texMat("parquet", 1024, 1024, parquet, (r[2] - r[0]) / 100, (r[3] - r[1]) / 100, 0.62));
      });
      // walls: every cell of a grid made from all plan edges that is inside the outline but not floor
      var xs = {}, ys = {};
      ENV.forEach(function (p) { xs[p[0]] = 1; ys[p[1]] = 1; });
      FLOORS.concat(WINDOWS.map(function (w) { return w.r; })).forEach(function (r) { xs[r[0]] = 1; xs[r[2]] = 1; ys[r[1]] = 1; ys[r[3]] = 1; });
      var X = Object.keys(xs).map(Number).sort(function (a, b) { return a - b; });
      var Y = Object.keys(ys).map(Number).sort(function (a, b) { return a - b; });
      function cls(cx, cy2) {
        if (!inPoly(cx, cy2, ENV)) return null;
        for (var k = 0; k < FLOORS.length; k++) if (inR(cx, cy2, FLOORS[k])) return null;
        for (var w = 0; w < WINDOWS.length; w++) if (inR(cx, cy2, WINDOWS[w].r)) return "w" + w;
        return "wall";
      }
      for (var j = 0; j < Y.length - 1; j++) {
        var run = null;
        for (var i = 0; i < X.length; i++) {
          var c = i < X.length - 1 ? cls((X[i] + X[i + 1]) / 2, (Y[j] + Y[j + 1]) / 2) : null;
          if (run && c === run.c) continue;
          if (run) {
            var x0 = X[run.i], x1 = X[i], y0 = Y[j], y1 = Y[j + 1];
            if (run.c === "wall") cmBox(g, x0, y0, x1, y1, 0, WALL_H, M.wall);
            else {
              var W = WINDOWS[+run.c.slice(1)], vert = (W.r[2] - W.r[0]) < (W.r[3] - W.r[1]);
              cmBox(g, x0, y0, x1, y1, 0, W.s, M.wall); cmBox(g, x0, y0, x1, y1, W.t, WALL_H, M.wall);
              if (vert) { var mx = (W.r[0] + W.r[2]) / 2; cmBox(g, mx - 1, y0, mx + 1, y1, W.s, W.t, M.glass, true); }
              else { var my = (W.r[1] + W.r[3]) / 2; cmBox(g, x0, my - 1, x1, my + 1, W.s, W.t, M.glass, true); }
            }
          }
          run = c ? { c: c, i: i } : null;
        }
      }
      OPENINGS.forEach(function (o) { cmBox(g, o[0], o[1], o[2], o[3], DOOR_H, WALL_H, M.wall); });
      // window frames and inside sills
      WINDOWS.forEach(function (W) {
        var r = W.r, vert = (r[2] - r[0]) < (r[3] - r[1]);
        function box(a0, a1, b0, b1, z0, z1, m) { if (vert) cmBox(g, a0, b0, a1, b1, z0, z1, m); else cmBox(g, b0, a0, b1, a1, z0, z1, m); }
        var c = vert ? (r[0] + r[2]) / 2 : (r[1] + r[3]) / 2, s0 = vert ? r[1] : r[0], s1 = vert ? r[3] : r[2];
        box(c - 3, c + 3, s0, s0 + 5, W.s, W.t, M.frame); box(c - 3, c + 3, s1 - 5, s1, W.s, W.t, M.frame);
        box(c - 3, c + 3, s0, s1, W.s, W.s + 5, M.frame); box(c - 3, c + 3, s0, s1, W.t - 5, W.t, M.frame);
        if (s1 - s0 > 100) box(c - 3, c + 3, (s0 + s1) / 2 - 2.5, (s0 + s1) / 2 + 2.5, W.s, W.t, M.frame);
        var mid = (s0 + s1) / 2, lo = vert ? r[0] : r[1], hi = vert ? r[2] : r[3];
        var hiInside = vert ? inFloorOnly(hi + 8, mid) : inFloorOnly(mid, hi + 8);
        if (hiInside) box(hi, hi + 7, s0 - 3, s1 + 3, W.s - 3, W.s, M.white);
        else box(lo - 7, lo, s0 - 3, s1 + 3, W.s - 3, W.s, M.white);
      });
      // built-in fixtures
      FIXTURES.forEach(function (fx) {
        if (!fx.z) return;
        var mat = M[fx.mat] || M.white;
        if (BRICKS[fx.mat] && fx.r) {
          var r = fx.r, side = Math.max(r[2] - r[0], r[3] - r[1]) / 100, hh = (fx.z[1] - fx.z[0]) / 100;
          mat = texMat(fx.mat, 512, 512, BRICKS[fx.mat], side, hh, 0.95);
        }
        var m;
        if (fx.shape === "circle") m = cy(g, fx.rad / 100, (fx.radBottom || fx.rad) / 100, (fx.z[1] - fx.z[0]) / 100, fx.c[0] / 100, fx.z[0] / 100, fx.c[1] / 100, mat, 24);
        else if (fx.r) m = cmBox(g, fx.r[0], fx.r[1], fx.r[2], fx.r[3], fx.z[0], fx.z[1], mat, fx.mat === "glass");
        if (m && fx.ceiling) ceilings.push(m);
      });
      // door leaves, shown open
      SWINGS.forEach(function (S) {
        var d = S.d, leafA = d.leaf != null ? d.leaf : S.a1, otherA = leafA === S.a1 ? S.a0 : S.a1;
        var t = leafA * Math.PI / 180, o = otherA * Math.PI / 180;
        var ox = Math.cos(o) * 2, oy = Math.sin(o) * 2;
        var x1 = S.cx + ox, y1 = S.cy + oy, x2 = x1 + Math.cos(t) * S.r, y2 = y1 + Math.sin(t) * S.r;
        var L = Math.hypot(x2 - x1, y2 - y1) / 100, m = new T3.Mesh(new T3.BoxGeometry(L, (DOOR_H - 2) / 100, 0.04), M[d.mat] || M.door);
        m.position.set((x1 + x2) / 200, (DOOR_H - 2) / 200, (y1 + y2) / 200); m.rotation.y = -Math.atan2(y2 - y1, x2 - x1);
        m.castShadow = true; m.receiveShadow = true; g.add(m);
      });
      // ceiling (hidden in dollhouse view)
      var c1 = plane(g, eb[0], eb[1], eb[2], eb[3], WALL_H / 100, M.ceil, true);
      c1.castShadow = true;
      ceilings.push(c1);
      return g;
    }
    function world() {
      var g = new T3.Group(), x0 = BOUNDS[0] / 100, x1 = BOUNDS[2] / 100, z0 = BOUNDS[1] / 100, z1 = BOUNDS[3] / 100;
      var cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
      var ground = new T3.Mesh(new T3.PlaneGeometry(200, 200), M.grass);
      ground.rotation.x = -Math.PI / 2; ground.position.set(cx, -3.1, cz); ground.receiveShadow = true; g.add(ground);
      bx(g, w + 0.6, 3.1, d + 0.4, cx, -3.1, cz, M.buildingY);
      var lx = x0 - 18.5, rx = x1 + 17.7;
      [lx, rx].forEach(function (nx) { bx(g, 10, 12, 34, nx, -3.1, cz, M.buildingY); bx(g, 10.6, 0.6, 34.6, nx, 8.9, cz, M.roof); });
      for (var fy = 0; fy < 4; fy++) for (var fz = cz - 14; fz < cz + 14; fz += 3.2) {
        bx(g, 0.05, 1.3, 2.2, lx + 5.02, -2 + fy * 2.9, fz, M.dark, true); bx(g, 0.05, 1.3, 2.2, rx - 5.02, -2 + fy * 2.9, fz, M.dark, true);
      }
      [[x0 - 4.4, -2.9], [x0 - 6.9, 1.6], [x0 - 4.9, 6.1], [x0 - 9.4, -0.9], [x1 + 3.7, -1.9], [x1 + 5.7, 3.1]].forEach(function (p) {
        cy(g, 0.15, 0.2, 3.5, p[0], -3.1, cz + p[1], M.wood);
        sp(g, 1.8, p[0], 1.6, cz + p[1], M.leaves); sp(g, 1.3, p[0] + 0.8, 2.6, cz + p[1] - 0.4, M.leaves);
      });
      return g;
    }

    // ---------- furniture ----------
    var lampCount = 0;
    function piece(it) {
      var g = new T3.Group(), T = TYPES[it.t] || { s: "box" }, w = it.w / 100, d = it.d / 100, r = rng(it.id), m;
      switch (T.s) {
        case "sofa": case "armchair": {
          if (it.t === "sofa2v") {
            var eArm = 0.175, eBk = 0.2, ecw = (w - 2 * eArm) / 2;
            [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s4) {
              var lx = s4[0] * (w / 2 - 0.09), lz = s4[1] * (d / 2 - 0.09);
              cy(g, 0.03, 0.017, 0.115, lx, 0, lz, M.walnut, 12); sp(g, 0.033, lx, 0.075, lz, M.walnut);
            });
            bx(g, w - 0.04, 0.09, d - 0.04, 0, 0.105, 0, M.velvet);
            bx(g, w - 2 * eArm + 0.02, 0.57, eBk, 0, 0.19, d / 2 - eBk / 2, M.velvet);
            m = cy(g, 0.07, 0.07, w - 2 * eArm + 0.02, 0, 0, d / 2 - eBk / 2, M.velvet, 18); m.rotation.z = Math.PI / 2; m.position.y = 0.75;
            [-1, 1].forEach(function (s5) {
              var ax = s5 * (w / 2 - eArm / 2);
              bx(g, eArm, 0.29, d - 0.04, ax, 0.19, 0, M.velvet);
              var am = cy(g, 0.095, 0.095, d - 0.02, ax + s5 * 0.02, 0, 0, M.velvet, 18); am.rotation.x = Math.PI / 2; am.position.y = 0.475;
            });
            for (var ei = 0; ei < 2; ei++) {
              var ex = -w / 2 + eArm + ecw * (ei + 0.5);
              bx(g, ecw - 0.015, 0.22, d - eBk - 0.03, ex, 0.19, -eBk / 2 - 0.005, M.velvet2);
              m = bx(g, ecw - 0.03, 0.4, 0.17, ex, 0.4, d / 2 - eBk - 0.1, M.velvet2); m.rotation.x = 0.13;
            }
            [-1, 1].forEach(function (s6) {
              m = bx(g, 0.42, 0.42, 0.12, s6 * (w / 2 - eArm - 0.25), 0.43, d / 2 - eBk - 0.25, M.velvet); m.rotation.x = 0.2; m.rotation.z = s6 * 0.12;
              m = bx(g, 0.36, 0.36, 0.11, s6 * (w / 2 - eArm - 0.42), 0.42, d / 2 - eBk - 0.33, M.velvet2); m.rotation.x = 0.15; m.rotation.z = -s6 * 0.08;
            });
            break;
          }
          var isSb = it.t === "sofabed";
          var fab = isSb ? M.choc : it.t === "bsofa" ? M.outdoor : it.t === "lounger" ? M.rattan : T.s === "armchair" ? M.rust : M.fabric;
          var fab2 = isSb ? M.choc2 : it.t === "bsofa" ? M.outdoor2 : it.t === "lounger" ? M.fabric2 : T.s === "armchair" ? M.rust2 : M.fabric2;
          var arm = Math.min(0.16, w * 0.12), bk = Math.min(0.2, d * 0.26), n = T.s === "armchair" ? 1 : (w >= 1.8 ? 3 : w >= 1.0 ? 2 : 1), cw = (w - 2 * arm) / n;
          var legH = isSb ? 0.05 : 0.07, seatT = isSb ? 0.31 : 0.32, backT = isSb ? 0.88 : 0.74, armT = isSb ? 0.6 : 0.62;
          legs(g, w, d, legH, 0.05, isSb ? M.black : M.walnut, 0.03);
          bx(g, w, seatT - legH, d, 0, legH, 0, fab);
          for (var i = 0; i < n; i++) bx(g, cw - 0.012, 0.12, d - bk - 0.02, -w / 2 + arm + cw * (i + 0.5), seatT, -bk / 2, fab2);
          bx(g, w - 2 * arm, backT - seatT, bk, 0, seatT, d / 2 - bk / 2, fab);
          bx(g, arm, armT - seatT, d, -w / 2 + arm / 2, seatT, 0, fab); bx(g, arm, armT - seatT, d, w / 2 - arm / 2, seatT, 0, fab);
          if (isSb) for (var bi2 = 0; bi2 < n; bi2++) { m = bx(g, cw - 0.03, 0.38, 0.1, -w / 2 + arm + cw * (bi2 + 0.5), seatT + 0.13, d / 2 - bk - 0.04, fab2); m.rotation.x = 0.12; }
          break;
        }
        case "pill": {
          var sh = new T3.Shape(), rr = Math.min(w, d) / 2, hw = w / 2 - rr, hd = d / 2 - rr;
          sh.absarc(hw, -hd, rr, -Math.PI / 2, 0, false); sh.absarc(hw, hd, rr, 0, Math.PI / 2, false);
          sh.absarc(-hw, hd, rr, Math.PI / 2, Math.PI, false); sh.absarc(-hw, -hd, rr, Math.PI, Math.PI * 1.5, false);
          m = new T3.Mesh(new T3.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }), M.oak);
          m.rotation.x = -Math.PI / 2; m.position.y = 0.37; m.castShadow = true; m.receiveShadow = true; g.add(m);
          legs(g, w * 0.7, d * 0.7, 0.37, 0, M.oak, 0.035);
          break;
        }
        case "circle": {
          var h = it.t === "side" ? 0.5 : it.t === "bctable" ? 0.45 : it.t === "btable" ? 0.72 : 0.75;
          var top = (it.t === "btable" || it.t === "bctable") ? M.white : M.oak;
          cy(g, w / 2, w / 2, 0.03, 0, h - 0.03, 0, top, 32); cy(g, 0.025, 0.025, h - 0.03, 0, 0, 0, M.black); cy(g, w * 0.25, w * 0.28, 0.02, 0, 0, 0, M.black);
          break;
        }
        case "square": bx(g, w, 0.03, d, 0, 0.5, 0, M.oak); legs(g, w, d, 0.5, 0.03, M.oak, 0.03); break;
        case "lamp": {
          cy(g, 0.14, 0.15, 0.03, 0, 0, 0, M.black); cy(g, 0.012, 0.012, 1.38, 0, 0.03, 0, M.black);
          m = new T3.Mesh(new T3.CylinderGeometry(0.13, 0.2, 0.26, 24, 1, true), M.shade); m.position.set(0, 1.52, 0); g.add(m);
          if (lampCount < 4 && !coarse) { var pl = new T3.PointLight(0xffd7a0, 0.45, 4, 2); pl.position.set(0, 1.45, 0); g.add(pl); lampCount++; }
          break;
        }
        case "plant": {
          var pr = w * 0.36, ph = Math.min(0.38, w * 0.75);
          cy(g, pr, pr * 0.8, ph, 0, 0, 0, M.pot);
          var plantH = Math.max(0.35, Math.min(1.5, w * 2.6));
          for (var k = 0; k < 5; k++) sp(g, w * (0.42 + r() * 0.2), (r() - 0.5) * w * 0.5, ph + plantH * (0.3 + k * 0.17), (r() - 0.5) * w * 0.5, M.green[k % 4]);
          break;
        }
        case "tv":
          var TB = hgt(it) / 100;
          legs(g, w, d, 0.1, 0.05, M.black, 0.025); bx(g, w, Math.max(0.1, TB - 0.1), d, 0, 0.1, 0, M.walnut);
          bx(g, 0.3, 0.04, 0.18, 0, TB, d / 2 - 0.12, M.black); bx(g, Math.min(1.23, w * 0.9), 0.71, 0.04, 0, TB + 0.06, d / 2 - 0.12, M.screen);
          break;
        case "cabinet": {
          var tall = it.t === "shoe", ch = tall ? hgt(it) / 100 : Math.max(0.15, hgt(it) / 100 - 0.12), cm = tall ? M.white : M.oak;
          if (!tall) legs(g, w, d, 0.12, 0.04, M.black, 0.025);
          bx(g, w, ch, d, 0, tall ? 0 : 0.12, 0, cm);
          var nd = Math.max(1, Math.round(w / 0.5));
          for (var q = 1; q < nd; q++) bx(g, 0.004, ch - 0.04, 0.004, -w / 2 + w * q / nd, (tall ? 0 : 0.12) + 0.02, -d / 2 - 0.002, M.walnut, true);
          if (!tall) { var vr = rng(it.id + "v"); cy(g, 0.07, 0.05, 0.22, w * 0.3, 0.12 + ch, d * 0.1, M.ochre); books(g, vr, -w / 2 + 0.05, -w / 2 + 0.4, 0.12 + ch, 0, d * 0.7, 0.22); }
          break;
        }
        case "rug": m = bx(g, w, 0.012, d, 0, 0, 0, it.t === "orug" ? M.orug : M.rug); m.castShadow = false; break;
        case "table": { var TH = hgt(it) / 100 - 0.035; bx(g, w, 0.035, d, 0, TH, 0, M.oak); legs(g, w, d, TH, 0.06, M.oak, 0.05); break; }
        case "chair": {
          var cm2 = it.t === "bchair" ? M.black : M.teak;
          legs(g, w * 0.86, d * 0.84, 0.43, 0.02, cm2, 0.03);
          bx(g, w * 0.92, 0.04, d * 0.88, 0, 0.43, -d * 0.03, cm2);
          bx(g, w * 0.92, 0.36, 0.03, 0, 0.52, d / 2 - 0.06, cm2);
          bx(g, 0.03, 0.47, 0.03, -w * 0.43, 0.43, d / 2 - 0.06, cm2); bx(g, 0.03, 0.47, 0.03, w * 0.43, 0.43, d / 2 - 0.06, cm2);
          break;
        }
        case "bench": bx(g, w, 0.05, d, 0, 0.4, 0, M.oak); bx(g, 0.04, 0.4, d * 0.8, -w / 2 + 0.08, 0, 0, M.oak); bx(g, 0.04, 0.4, d * 0.8, w / 2 - 0.08, 0, 0, M.oak); break;
        case "desk": {
          var DH = hgt(it) / 100 - 0.03;
          bx(g, w, 0.03, d, 0, DH, 0, M.oakLight); legs(g, w, d, DH, 0.04, M.black, 0.04);
          bx(g, 0.32, 0.015, 0.22, 0, DH + 0.03, -0.02, M.fabricDark);
          m = bx(g, 0.32, 0.21, 0.01, 0, DH + 0.045, 0.1, M.fabricDark); m.rotation.x = -0.25;
          break;
        }
        case "ochair":
          cy(g, 0.3, 0.3, 0.03, 0, 0.02, 0, M.black); cy(g, 0.025, 0.025, 0.4, 0, 0.05, 0, M.steel);
          cy(g, w * 0.42, w * 0.42, 0.08, 0, 0.44, 0, M.fabricDark); bx(g, w * 0.72, 0.5, 0.05, 0, 0.58, w * 0.38, M.fabricDark);
          break;
        case "shelf": {
          var SH = hgt(it) / 100, nb = Math.max(2, Math.round(SH / 0.37) + 1), gap = (SH - 0.04) / (nb - 1);
          bx(g, 0.02, SH, d, -w / 2 + 0.01, 0, 0, M.oak); bx(g, 0.02, SH, d, w / 2 - 0.01, 0, 0, M.oak);
          for (var bi = 0; bi < nb; bi++) {
            var yy = 0.02 + gap * bi;
            bx(g, w - 0.04, 0.02, d, 0, yy, 0, M.oak);
            if (bi < nb - 1) books(g, r, -w / 2 + 0.03, w / 2 - 0.03, yy + 0.02, 0.02, d * 0.75, Math.min(0.32, gap - 0.05));
          }
          break;
        }
        case "bed": {
          var isHb = it.t === "hbed", isMb = it.t === "mbed", mTop = isMb ? 0.57 : 0.5;
          if (isMb) {
            var fw = w - 0.06;
            [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, 0], [1, 0], [0, 0]].forEach(function (s7) { bx(g, 0.035, 0.3, 0.035, s7[0] * (fw / 2 - 0.03), 0, s7[1] * (d / 2 - 0.07), M.beigeMetal); });
            bx(g, 0.04, 0.06, d - 0.05, -fw / 2 + 0.02, 0.29, -0.025, M.beigeMetal); bx(g, 0.04, 0.06, d - 0.05, fw / 2 - 0.02, 0.29, -0.025, M.beigeMetal);
            bx(g, fw, 0.06, 0.04, 0, 0.29, -d / 2 + 0.02, M.beigeMetal);
            bx(g, fw - 0.08, 0.02, d - 0.1, 0, 0.32, -0.03, M.oakLight);
            bx(g, 1.6, 0.23, d - 0.1, 0, 0.34, -0.03, M.pillow);
          } else if (isHb) {
            legs(g, w, d, 0.2, 0.1, M.darkWood, 0.05);
            bx(g, w, 0.14, d - 0.04, 0, 0.2, -0.02, M.darkWood); bx(g, w - 0.07, 0.2, d - 0.1, 0, 0.28, -0.02, M.pillow);
          } else {
            legs(g, w, d, 0.06, 0.06, M.oak, 0.05);
            bx(g, w, 0.22, d, 0, 0.06, 0, M.oak); bx(g, w - 0.05, 0.22, d - 0.08, 0, 0.28, 0.02, M.pillow);
          }
          var bw2 = isMb ? 1.6 : w;
          bx(g, bw2 - 0.01, 0.07, d * 0.64, 0, mTop - 0.03, -d / 2 + d * 0.32, M.duvet);
          bx(g, bw2 * 0.55, 0.02, d * 0.66, bw2 * 0.22, mTop + 0.04, -d / 2 + d * 0.33, M.rust2);
          bx(g, bw2 / 2 - 0.12, 0.12, 0.38, -bw2 / 4, mTop, d / 2 - 0.3, M.pillow); bx(g, bw2 / 2 - 0.12, 0.12, 0.38, bw2 / 4, mTop, d / 2 - 0.3, M.pillow);
          if (isMb) {
            bx(g, 0.04, 0.86, 0.04, -w / 2 + 0.02, 0, d / 2 - 0.02, M.beigeMetal); bx(g, 0.04, 0.86, 0.04, w / 2 - 0.02, 0, d / 2 - 0.02, M.beigeMetal);
            bx(g, w - 0.08, 0.44, 0.03, 0, 0.38, d / 2 - 0.02, M.beigeMetal); bx(g, w, 0.04, 0.05, 0, 0.82, d / 2 - 0.025, M.beigeMetal);
          } else if (isHb) {
            bx(g, w, 1.06, 0.07, 0, 0, d / 2 - 0.035, M.darkWood);
            bx(g, w - 0.14, 0.42, 0.012, 0, 0.55, d / 2 - 0.075, M.leatherDark);
            bx(g, w - 0.3, 0.012, 0.012, 0, 1.0, d / 2 - 0.076, M.led, true);
          } else bx(g, w, 0.75, 0.06, 0, 0.28, d / 2 - 0.03, M.oak);
          break;
        }
        case "wardrobe": {
          var WH = hgt(it) / 100;
          bx(g, w, WH, d, 0, 0, 0, M.white);
          var nw = Math.max(1, Math.round(w / 0.5));
          for (var s = 1; s < nw; s++) bx(g, 0.004, WH - 0.06, 0.004, -w / 2 + w * s / nw, 0.03, -d / 2 - 0.002, M.dark, true);
          for (var s2 = 0; s2 < nw; s2++) bx(g, 0.012, 0.22, 0.02, -w / 2 + w * (s2 + 0.5) / nw + (s2 % 2 ? -1 : 1) * (w / nw / 2 - 0.05), Math.min(0.95, WH * 0.42), -d / 2 - 0.01, M.steel, true);
          break;
        }
        case "drawers": {
          var dh = hgt(it) / 100;
          legs(g, w, d, 0.08, 0.03, M.oak, 0.03); bx(g, w, dh - 0.08, d, 0, 0.08, 0, M.oak);
          bx(g, w - 0.02, 0.004, 0.004, 0, 0.08 + (dh - 0.08) / 2, -d / 2 - 0.002, M.walnut, true);
          if (it.t === "night") { cy(g, 0.06, 0.08, 0.04, 0, dh, 0, M.white); cy(g, 0.01, 0.01, 0.25, 0, dh + 0.04, 0, M.black); m = new T3.Mesh(new T3.CylinderGeometry(0.08, 0.11, 0.14, 18, 1, true), M.shade); m.position.set(0, dh + 0.3, 0); g.add(m); }
          break;
        }
        case "wshelf": bx(g, w, 0.025, d, 0, 1.05, 0, M.oak); books(g, r, -w / 2 + 0.03, w / 2 - 0.03, 1.075, 0, d * 0.9, 0.22); break;
        case "trunk":
          legs(g, w, d, 0.04, 0.05, M.leatherDark, 0.04);
          bx(g, w, 0.4, d, 0, 0.04, 0, M.leather); bx(g, w + 0.004, 0.012, d + 0.004, 0, 0.32, 0, M.leatherDark);
          bx(g, 0.04, 0.41, d + 0.008, -w * 0.28, 0.04, 0, M.leatherDark); bx(g, 0.04, 0.41, d + 0.008, w * 0.28, 0.04, 0, M.leatherDark);
          break;
        case "stump": cy(g, w / 2, w / 2 * 1.06, 0.42, 0, 0, 0, M.wood, 18); cy(g, w / 2 * 0.98, w / 2 * 0.98, 0.006, 0, 0.42, 0, M.woodLight, 18); break;
        case "pouf": cy(g, w / 2, w / 2, 0.4, 0, 0, 0, M.ochre, 28); break;
        case "rack": {
          bx(g, 0.04, 0.03, d, -w / 2 + 0.02, 0, 0, M.black); bx(g, 0.04, 0.03, d, w / 2 - 0.02, 0, 0, M.black);
          var RH = hgt(it) / 100;
          bx(g, 0.025, RH, 0.025, -w / 2 + 0.02, 0.03, 0, M.black); bx(g, 0.025, RH, 0.025, w / 2 - 0.02, 0.03, 0, M.black);
          bx(g, w, 0.02, 0.02, 0, RH, 0, M.steel);
          for (var hx = -w / 2 + 0.08; hx < w / 2 - 0.06; hx += 0.065) { var gl = Math.min(RH - 0.15, 0.7 + r() * 0.3); bx(g, 0.03, gl, d * 0.82, hx, RH - 0.02 - gl, 0, M.clothes[Math.floor(r() * M.clothes.length)]); }
          break;
        }
        case "coat":
          cy(g, 0.2, 0.22, 0.03, 0, 0, 0, M.black); cy(g, 0.015, 0.015, 1.75, 0, 0.03, 0, M.black);
          bx(g, 0.34, 0.85, 0.12, 0.12, 0.85, 0, M.clothes[3]); bx(g, 0.3, 0.7, 0.1, -0.1, 0.95, 0.06, M.clothes[5]);
          break;
        case "walltable": bx(g, w, 0.03, d, 0, 0.74, 0, M.white); bx(g, 0.03, 0.3, d * 0.8, 0, 0.44, d * 0.1, M.steel); break;
        case "planter": {
          bx(g, w, 0.32, d, 0, 0, 0, M.planter);
          var np = Math.max(1, Math.floor(w / 0.26));
          for (var pi = 0; pi < np; pi++) sp(g, Math.min(d * 0.55, 0.15), -w / 2 + w * (pi + 0.5) / np, 0.4, 0, M.green[pi % 4]);
          break;
        }
        case "divider": {
          var bkd = Math.min(0.26, d * 0.45), fz = -d / 2 + (d - bkd) / 2, bz = d / 2 - bkd / 2;
          var DV = hgt(it) / 100, cabH = Math.max(0.2, Math.min(0.78, DV - 0.08)), boards = [], yb = 0.06 + cabH;
          while (yb + 0.38 <= DV - 0.02) { yb += 0.38; boards.push(yb); }
          bx(g, w, cabH, d, 0, 0.06, 0, M.oak);
          bx(g, 0.004, cabH - 0.04, 0.004, 0, 0.08, -d / 2 - 0.002, M.walnut, true);
          [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) { bx(g, 0.02, DV, 0.02, c[0] * (w / 2 - 0.01), 0, c[1] * (d / 2 - 0.01), M.black); });
          bx(g, w, 0.02, 0.02, 0, DV - 0.02, -d / 2 + 0.01, M.black); bx(g, w, 0.02, 0.02, 0, DV - 0.02, d / 2 - 0.01, M.black);
          boards.forEach(function (yy) { bx(g, w - 0.04, 0.02, d, 0, yy - 0.02, 0, M.oakLight); });
          [0.06 + cabH].concat(boards).filter(function (yy) { return yy + 0.25 < DV + 0.05; }).forEach(function (yy) {
            books(g, r, -w / 2 + 0.03, w / 2 - 0.03, yy, bz, bkd, 0.3);
            for (var fx = -w / 2 + 0.05; fx < w / 2 - 0.3; fx += 0.36) {
              var stackH = 0.08 + r() * 0.14;
              bx(g, 0.3, stackH, (d - bkd) * 0.8, fx + 0.15, yy, fz, M.clothes[Math.floor(r() * M.clothes.length)], true);
            }
          });
          break;
        }
        case "ocab": {
          var OH = hgt(it) / 100, no3 = Math.max(1, Math.round(w / 0.4));
          bx(g, w - 0.02, 0.06, d - 0.04, 0, 0, 0.01, M.dark);
          bx(g, w, OH - 0.06, d, 0, 0.06, 0, M.white);
          for (var oc3 = 1; oc3 < no3; oc3++) bx(g, 0.004, OH - 0.1, 0.004, -w / 2 + w * oc3 / no3, 0.08, -d / 2 - 0.002, M.dark, true);
          if (OH > 1.4) bx(g, w - 0.02, 0.004, 0.004, 0, 0.82, -d / 2 - 0.002, M.dark, true);
          for (var oh = 0; oh < no3; oh++) bx(g, 0.012, 0.16, 0.02, -w / 2 + w * (oh + 0.5) / no3 + (oh % 2 ? -1 : 1) * (w / no3 / 2 - 0.04), Math.min(0.9, OH * 0.5), -d / 2 - 0.01, M.steel, true);
          if (OH < 1.3) { var orr = rng(it.id + "o"); books(g, orr, -w / 2 + 0.05, -w / 2 + Math.min(0.45, w * 0.5), OH, 0, d * 0.7, 0.28); cy(g, 0.06, 0.05, 0.18, w * 0.28, OH, 0, M.pot); sp(g, 0.1, w * 0.28, OH + 0.26, 0, M.green[0]); }
          break;
        }
        default: bx(g, w, 0.5, d, 0, 0, 0, M.oak);
      }
      g.position.set(it.x / 100, 0, it.y / 100);
      g.rotation.y = -it.r * Math.PI / 180;
      return g;
    }
    function rebuild() {
      if (!ready) return;
      if (furn) { scene.remove(furn); furn.traverse(function (o) { if (o.geometry) o.geometry.dispose(); }); }
      furn = new T3.Group(); lampCount = 0;
      items.forEach(function (it) { try { furn.add(piece(it)); } catch (e) { if (window.console) console.warn("3D: couldn't draw " + it.n, e); } });
      scene.add(furn);
      solid = items.filter(function (it) { return !(TYPES[it.t] || {}).rug && !(TYPES[it.t] || {}).wall; }).map(function (it) { var P = corners(it); return { P: P, bb: aabb(P) }; });
    }
    api.sync = function () {
      if (!ready) return;
      var s = JSON.stringify(items);
      if (s === sig) return;
      sig = s; rebuild();
    };
    api.focus = function () {
      if (mode === "walk") { var a = cam.a * Math.PI / 180; return { x: cam.x + Math.cos(a) * 120, y: cam.y + Math.sin(a) * 120 }; }
      return { x: orb.tx, y: orb.ty };
    };

    // ---------- walking ----------
    function free(x, y) {
      var pts = [[x, y], [x + 16, y], [x - 16, y], [x, y + 16], [x, y - 16]];
      for (var i = 0; i < pts.length; i++) {
        if (!inFloor(pts[i][0], pts[i][1])) return false;
        for (var k = 0; k < solid.length; k++) {
          var s = solid[k];
          if (pts[i][0] < s.bb[0] || pts[i][0] > s.bb[2] || pts[i][1] < s.bb[1] || pts[i][1] > s.bb[3]) continue;
          if (inPoly(pts[i][0], pts[i][1], s.P)) return false;
        }
      }
      return true;
    }
    function nearestFree(x, y) {
      if (free(x, y)) return [x, y];
      for (var rad = 10; rad <= 160; rad += 10) for (var a = 0; a < 360; a += 20) {
        var nx = x + Math.cos(a * Math.PI / 180) * rad, ny = y + Math.sin(a * Math.PI / 180) * rad;
        if (free(nx, ny)) return [nx, ny];
      }
      return [x, y];
    }
    function goRoom(i) {
      if (i < 0 && mode === "walk") i = 0;
      room = i;
      var V = VIEWS[i];
      if (mode === "walk" && V) { var p = nearestFree(V.x, V.y); cam.x = p[0]; cam.y = p[1]; cam.a = V.a; cam.p = -6; }
      else if (mode === "dollhouse") {
        if (V) { orb.tx = V.ox; orb.ty = V.oy; orb.dist = V.dist; }
        else { orb.tx = CX; orb.ty = CY; orb.dist = Math.max(6, SPAN * 1.2); orb.el = 58; }
      }
      drawRooms();
    }
    function step(dt) {
      if (mode !== "walk") return;
      var fwd = 0, side = 0, turn = 0;
      if (keys.w || keys.arrowup) fwd += 1;
      if (keys.s || keys.arrowdown) fwd -= 1;
      if (keys.a) side -= 1;
      if (keys.d) side += 1;
      if (keys.arrowleft || keys.q) turn -= 1;
      if (keys.arrowright || keys.e) turn += 1;
      fwd += joy.y; side += joy.x;
      cam.a += turn * 80 * dt;
      var len = Math.hypot(fwd, side);
      if (len < 0.05) return;
      if (len > 1) { fwd /= len; side /= len; }
      var sp2 = (keys.shift ? 260 : 140) * dt, a = cam.a * Math.PI / 180;
      var dx = (Math.cos(a) * fwd - Math.sin(a) * side) * sp2, dy = (Math.sin(a) * fwd + Math.cos(a) * side) * sp2;
      if (free(cam.x + dx, cam.y + dy)) { cam.x += dx; cam.y += dy; }
      else if (free(cam.x + dx, cam.y)) cam.x += dx;
      else if (free(cam.x, cam.y + dy)) cam.y += dy;
    }
    function place() {
      if (mode === "walk") {
        var a = cam.a * Math.PI / 180, p = cam.p * Math.PI / 180;
        camera.position.set(cam.x / 100, cam.h / 100, cam.y / 100);
        camera.lookAt(cam.x / 100 + Math.cos(a) * Math.cos(p), cam.h / 100 + Math.sin(p), cam.y / 100 + Math.sin(a) * Math.cos(p));
      } else {
        var az = orb.az * Math.PI / 180, el2 = orb.el * Math.PI / 180;
        var tx = orb.tx / 100, tz = orb.ty / 100;
        camera.position.set(tx + orb.dist * Math.cos(el2) * Math.cos(az), orb.dist * Math.sin(el2), tz + orb.dist * Math.cos(el2) * Math.sin(az));
        camera.lookAt(tx, 1.0, tz);
      }
    }
    function panOrbit(dx, dy) {
      var az = orb.az * Math.PI / 180, k = orb.dist * 0.16; // cm per pixel
      var rx = Math.sin(az), rz = -Math.cos(az), fx = -Math.cos(az), fz = -Math.sin(az);
      orb.tx += -rx * dx * k + fx * dy * k;
      orb.ty += -rz * dx * k + fz * dy * k;
      orb.tx = Math.max(BOUNDS[0] - 300, Math.min(BOUNDS[2] + 300, orb.tx));
      orb.ty = Math.max(BOUNDS[1] - 300, Math.min(BOUNDS[3] + 300, orb.ty));
    }
    function frame(t) {
      if (!api.active) { raf = 0; return; }
      var dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0; lastT = t;
      try { step(dt); place(); renderer.render(scene, camera); }
      catch (e) { fail(e && e.message ? e.message : String(e)); return; }
      raf = requestAnimationFrame(frame);
    }
    function resize() {
      if (!ready) return;
      var w = el.clientWidth || 800, h = el.clientHeight || 600;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    }

    // ---------- UI ----------
    function drawRooms() {
      var chips = VIEWS.map(function (v, i) { return '<button class="t-chip" type="button" data-room="' + i + '" aria-pressed="' + (i === room) + '">' + esc(v.n) + "</button>"; });
      if (mode === "dollhouse") chips.unshift('<button class="t-chip" type="button" data-room="-1" aria-pressed="' + (room < 0) + '">Whole home</button>');
      $("t-rooms").innerHTML = chips.join("");
      document.querySelectorAll("[data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === mode)); });
      $("t-hint").textContent = mode === "walk"
        ? (coarse ? "Drag to look around. Use the joystick to walk." : "Drag to look around. W A S D or arrow keys to walk, Shift to go faster.")
        : (coarse ? "Drag to turn the home. Pinch to zoom, two fingers to slide." : "Drag to turn the home. Scroll to zoom. Right-drag or Shift+drag to slide.");
      $("joy").hidden = !(coarse && mode === "walk");
      ceilings.forEach(function (c) { c.visible = mode === "walk"; });
    }
    $("t-rooms").addEventListener("click", function (e) { var b = e.target.closest("[data-room]"); if (b) goRoom(+b.dataset.room); });
    document.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () { mode = b.dataset.mode; goRoom(room); });
    });
    // help card
    function setHelp(open) {
      $("t-help").hidden = !open; $("t-helpbtn").setAttribute("aria-expanded", String(open));
      if (!open) store("notthere:help-seen", "1");
    }
    $("t-helpbtn").addEventListener("click", function () { setHelp($("t-help").hidden); });
    $("t-helpclose").addEventListener("click", function () { setHelp(false); });
    host.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    host.addEventListener("pointerdown", function (e) {
      if (!$("t-help").hidden) setHelp(false);
      touchPts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(touchPts);
      if (ids.length === 2) {
        var a = touchPts[ids[0]], b = touchPts[ids[1]];
        pinchD = Math.hypot(a.x - b.x, a.y - b.y); pinchM = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; look = null; return;
      }
      try { host.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      look = { id: e.pointerId, x: e.clientX, y: e.clientY, pan: e.button === 2 || e.shiftKey };
    });
    host.addEventListener("pointermove", function (e) {
      if (!touchPts[e.pointerId]) return;
      touchPts[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pinchD !== null) {
        var ids = Object.keys(touchPts); if (ids.length < 2) return;
        var a = touchPts[ids[0]], b = touchPts[ids[1]], dd = Math.hypot(a.x - b.x, a.y - b.y), mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (mode === "dollhouse") {
          orb.dist = Math.max(3, Math.min(30, orb.dist * pinchD / Math.max(1, dd)));
          if (pinchM) panOrbit(mid.x - pinchM.x, mid.y - pinchM.y);
        }
        pinchD = dd; pinchM = mid; return;
      }
      if (!look || look.id !== e.pointerId) return;
      var dx = e.clientX - look.x, dy = e.clientY - look.y; look.x = e.clientX; look.y = e.clientY;
      if (mode === "walk") { cam.a -= dx * 0.22; cam.p = Math.max(-70, Math.min(70, cam.p + dy * 0.18)); }
      else if (look.pan) panOrbit(dx, dy);
      else { orb.az += dx * 0.35; orb.el = Math.max(14, Math.min(88, orb.el + dy * 0.25)); }
    });
    function upPt(e) { delete touchPts[e.pointerId]; if (Object.keys(touchPts).length < 2) { pinchD = null; pinchM = null; } if (look && look.id === e.pointerId) look = null; }
    host.addEventListener("pointerup", upPt); host.addEventListener("pointercancel", upPt);
    host.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (mode === "dollhouse") orb.dist = Math.max(3, Math.min(30, orb.dist * Math.exp(e.deltaY * 0.0012)));
      else { var a = cam.a * Math.PI / 180, s = -e.deltaY * 0.15, nx = cam.x + Math.cos(a) * s, ny = cam.y + Math.sin(a) * s; if (free(nx, ny)) { cam.x = nx; cam.y = ny; } }
    }, { passive: false });
    var joyEl = $("joy"), knob = joyEl.querySelector(".knob");
    joyEl.addEventListener("pointerdown", function (e) { e.stopPropagation(); joy.id = e.pointerId; try { joyEl.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } moveJoy(e); });
    joyEl.addEventListener("pointermove", function (e) { if (joy.id === e.pointerId) moveJoy(e); });
    function endJoy(e) { if (joy.id !== e.pointerId) return; joy.id = null; joy.x = 0; joy.y = 0; knob.style.transform = ""; }
    joyEl.addEventListener("pointerup", endJoy); joyEl.addEventListener("pointercancel", endJoy);
    function moveJoy(e) {
      var r = joyEl.getBoundingClientRect(), Rr = r.width / 2, dx = e.clientX - (r.left + Rr), dy = e.clientY - (r.top + Rr), Ln = Math.hypot(dx, dy);
      if (Ln > Rr) { dx = dx / Ln * Rr; dy = dy / Ln * Rr; }
      joy.x = dx / Rr; joy.y = -dy / Rr; knob.style.transform = "translate(" + dx + "px," + dy + "px)";
    }
    window.addEventListener("keydown", function (e) {
      if (!api.active) return;
      var tag = (e.target.tagName || "").toLowerCase(); if (tag === "input" || tag === "textarea") return;
      var k = e.key.toLowerCase();
      if (k === "escape" && !$("t-help").hidden) { setHelp(false); return; }
      if (["w", "a", "s", "d", "q", "e", "arrowup", "arrowdown", "arrowleft", "arrowright", "shift"].indexOf(k) >= 0) {
        keys[k] = true; if (k.indexOf("arrow") === 0) e.preventDefault();
      }
    });
    window.addEventListener("keyup", function (e) { keys[e.key.toLowerCase()] = false; });
    window.addEventListener("blur", function () { keys = {}; });

    function init() {
      T3 = window.THREE;
      renderer = new T3.WebGLRenderer({ antialias: !coarse, powerPreference: "high-performance" });
      if (!renderer.getContext()) throw new Error("this browser has 3D graphics (WebGL) switched off");
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2));
      renderer.outputEncoding = T3.sRGBEncoding;
      renderer.shadowMap.enabled = !coarse; renderer.shadowMap.type = T3.PCFShadowMap;
      host.appendChild(renderer.domElement);
      renderer.domElement.addEventListener("webglcontextlost", function (ev) { ev.preventDefault(); fail("the graphics card stopped the 3D view"); });
      scene = new T3.Scene();
      scene.background = col("#CFE0EC"); scene.fog = new T3.Fog(col("#CFE0EC"), 35, 110);
      camera = new T3.PerspectiveCamera(72, 1, 0.05, 220);
      materials();
      scene.add(new T3.HemisphereLight(col("#EAF2F8"), col("#B49E80"), 0.62));
      scene.add(new T3.AmbientLight(0xffffff, 0.12));
      var cx = CX / 100, cz = CY / 100, sun = new T3.DirectionalLight(0xfff0d8, 1.05);
      sun.position.set(cx - 10.5, 5, cz + 3.6); sun.target.position.set(cx, 0, cz); scene.add(sun.target);
      sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
      var ext = SPAN / 2 + 3, sc = sun.shadow.camera; sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 0.5; sc.far = 40 + SPAN;
      sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
      scene.add(sun);
      scene.add(world()); scene.add(building());
      ready = true; sig = ""; api.sync();
      if (window.ResizeObserver) new ResizeObserver(resize).observe(el); else window.addEventListener("resize", resize);
      resize();
    }
    function start() {
      load.hidden = true; drawRooms(); goRoom(room); resize();
      lastT = 0; if (!raf) raf = requestAnimationFrame(frame);
    }
    function fail(msg) {
      failed = true; ready = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      load.hidden = false;
      load.textContent = "The 3D view stopped (" + msg + "). Your plan is safe. Press Plan, then 3D, to try again.";
    }
    function boot() {
      try { init(); start(); }
      catch (e) { fail(e && e.message ? e.message : String(e)); if (window.console) console.error(e); }
    }
    function loadFrom(i) {
      if (window.THREE) { loading = false; boot(); return; }
      if (i >= SRCS.length) { loading = false; load.hidden = false; load.textContent = "The 3D library couldn't load. Check your connection, then press 3D again."; return; }
      var sc = document.createElement("script"); sc.src = SRCS[i]; sc.async = true;
      sc.onload = function () { loadFrom(window.THREE ? 0 : i + 1); };
      sc.onerror = function () { loadFrom(i + 1); };
      document.head.appendChild(sc);
    }
    api.show = function () {
      api.active = true; el.hidden = false;
      if (!store("notthere:help-seen")) setHelp(true);
      if (failed) { failed = false; ready = false; host.innerHTML = ""; furn = null; sig = ""; ceilings = []; }
      if (ready) { api.sync(); start(); return; }
      if (loading) return;
      loading = true; load.hidden = false; load.textContent = "Loading 3D…";
      setTimeout(function () { loadFrom(0); }, 30);
    };
    api.hide = function () { api.active = false; el.hidden = true; keys = {}; if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    return api;
  })();
  function setView(v) {
    var is3 = v === "3d";
    $("v2d").setAttribute("aria-pressed", String(!is3)); $("v3d").setAttribute("aria-pressed", String(is3));
    svg.style.visibility = is3 ? "hidden" : "visible";
    document.querySelector(".zoom").hidden = is3;
    $("hint").hidden = is3;
    if (is3) v3.show(); else { v3.hide(); drawOverlay(); }
    $("nosel").innerHTML = is3 ? "Switch to <b>Plan</b> and tap a piece of furniture to select it." : "Tap a piece of furniture to select it. Its distances to walls and other pieces show on the plan.";
  }
  $("v2d").addEventListener("click", function () { setView("2d"); });
  $("v3d").addEventListener("click", function () { setView("3d"); });

  // ---------- boot ----------
  $("hname").textContent = H.name || "";
  $("hsub").textContent = H.subtitle || "";
  if (H.name) document.title = H.name + " · Not There";
  buildPlan();
  setVB();
  buildCatalog();
  var local = null;
  try { local = JSON.parse(store(KEY) || "null"); } catch (e) { local = null; }
  if (Array.isArray(local)) applyItems(local);
  else {
    var P = H.presets || {}, first = P[H.defaultPreset] || P[Object.keys(P)[0]];
    items = first ? specs(first.items) : [];
  }
  drawSaved();
  render();
  setView(PARAMS.get("view") === "plan" ? "2d" : "3d");
})();
