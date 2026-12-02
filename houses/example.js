/*
 * Example house for Not There.
 *
 * Every number is in centimetres. x grows to the right, y grows DOWN the plan
 * (like an image). The origin can be anywhere; here it is the inside corner of
 * the big living room. See CREATE_YOUR_HOUSE.md for every field.
 */
window.NOT_THERE_HOUSE = {
  id: "example",
  name: "Example apartment",
  subtitle: "2 living rooms, bedroom, kitchen, bath, glazed balcony · about 71 m²",

  wallHeight: 250,          // floor to ceiling
  doorHeight: 206,          // top of every door opening
  view: [-172, -100, 1140, 925], // optional: plan framing [x, y, width, height]

  // Outer footprint of the flat INCLUDING its walls. Anything inside this
  // polygon that is not a floor, opening or window becomes wall.
  outline: [[-25, -25], [461, -25], [461, 163], [932, 163], [932, 523], [928, 523], [928, 801], [38, 801], [38, 490], [-25, 490]],

  // Floor areas, one rectangle [x0, y0, x1, y1] at a time. kind: "wood" (default), "tile" or "outdoor".
  floors: [
    { r: [107, 0, 449, 478] },
    { r: [0, 133, 107, 478] },
    { r: [63, 490, 449, 776] },
    { r: [461, 188, 576, 517] },
    { r: [588, 188, 644, 307] },
    { r: [656, 188, 907, 307], kind: "tile" },
    { r: [588, 317, 907, 517] },
    { r: [461, 529, 903, 776] },
    { r: [-157, 490, 38, 716], kind: "outdoor" }
  ],

  // Gaps cut through walls where you can walk (door openings, arches).
  openings: [[195, 478, 280, 490], [449, 272, 461, 352], [470, 163, 550, 188], [576, 196, 588, 296], [644, 200, 656, 270], [576, 377, 588, 457], [481, 517, 556, 529], [38, 526, 63, 607]],

  // Windows sit inside a wall. sill and top are heights above the floor.
  windows: [
    { r: [-25, 153, 0, 397], sill: 80, top: 222 },
    { r: [38, 627, 63, 767], sill: 80, top: 222 },
    { r: [903, 619, 928, 729], sill: 85, top: 215 },
    { r: [907, 377, 932, 457], sill: 100, top: 210 },
    { r: [907, 205, 932, 280], sill: 120, top: 205 }
  ],

  // Door leaves. The swing is a quarter circle around the hinge, from angle
  // `from` to `to` (0 = right, 90 = down, 180 = left, 270 = up). `leaf` is the
  // angle where the open leaf is drawn. Furniture inside a swing is flagged.
  doors: [
    { name: "the front door", hinge: [470, 188], r: 80, from: 0, to: 90, leaf: 90, mat: "walnut" },
    { name: "the living-room door", hinge: [449, 352], r: 80, from: 180, to: 270, leaf: 180 },
    { name: "the bedroom door", hinge: [481, 529], r: 75, from: 0, to: 90, leaf: 90 },
    { name: "the bathroom door", hinge: [656, 200], r: 70, from: 0, to: 90, leaf: 0 },
    { name: "the balcony door", hinge: [38, 526], r: 81, from: 90, to: 180, leaf: 180, mat: "frosted" }
  ],

  // Areas that should stay free to walk through (doorways without a leaf, paths).
  keepClear: [
    { r: [195, 455, 280, 512], name: "the doorway between the living rooms" },
    { r: [556, 377, 608, 457], name: "the kitchen door" },
    { r: [556, 196, 608, 296], name: "the way to the bathroom" }
  ],

  // Rooms: used for labels, the furniture list and the 3D room buttons.
  // walk: where the camera stands in Walk mode (a = direction it looks, degrees).
  // look: the point the Dollhouse camera circles around for this room.
  rooms: [
    { name: "Big living room", short: "Big room", rects: [[107, 0, 449, 478], [0, 133, 107, 478]], label: { x: 441, y: 455, anchor: "end" }, size: "4.49 × 4.78", walk: { x: 425, y: 330, a: 200 }, look: [230, 240] },
    { name: "Small living room", short: "Small room", rects: [[63, 490, 449, 776]], label: { x: 75, y: 512, anchor: "start" }, size: "3.86 × 2.86", walk: { x: 105, y: 545, a: 25 }, look: [256, 633] },
    { name: "Bedroom", rects: [[461, 529, 903, 776]], label: { x: 895, y: 752, anchor: "end" }, size: "4.42 × 2.47", walk: { x: 655, y: 565, a: 38 }, look: [682, 652] },
    { name: "Hall", rects: [[461, 188, 576, 517], [588, 188, 644, 307]], label: { x: 531, y: 410 }, size: "1.15 × 3.29", walk: { x: 518, y: 215, a: 90 }, look: [518, 352] },
    { name: "Kitchen", rects: [[588, 317, 907, 517]], label: { x: 700, y: 412 }, size: "3.19 × 2.01", walk: { x: 605, y: 417, a: 0 }, look: [747, 417] },
    { name: "Bathroom", rects: [[656, 188, 907, 307]], label: { x: 800, y: 250, text: "BATH" } },
    { name: "Balcony", rects: [[-157, 490, 38, 716]], label: { x: -150, y: 740, anchor: "start" }, size: "1.95 × 2.26, glazed", walk: { x: -10, y: 566, a: 180 }, look: [-60, 603] }
  ],

  // Built-in things. r = footprint, z = [bottom, top] height in cm (omit z for
  // plan-only drawings). block: true keeps furniture out. plan: false hides it
  // on the plan; plan: "rad" / "brick" draws it in that style.
  // mat: kitchen, counter, dark, steel, white, porcelain, glass, frosted,
  // frame, brickRed, brickYellow, concrete, oak, walnut.
  fixtures: [
    // kitchen
    { r: [588, 317, 640, 372], z: [0, 212], mat: "kitchen", block: true },
    { r: [640, 317, 907, 377], z: [0, 10], mat: "dark", plan: false },
    { r: [640, 317, 907, 377], z: [10, 88], mat: "kitchen", block: true },
    { r: [640, 317, 907, 377], z: [88, 92], mat: "counter", plan: false },
    { r: [722, 327, 780, 367], z: [90, 92.5], mat: "steel", rx: 5 },
    { r: [588, 457, 847, 517], z: [0, 10], mat: "dark", plan: false },
    { r: [588, 457, 847, 517], z: [10, 88], mat: "kitchen", block: true },
    { r: [588, 457, 847, 517], z: [88, 92], mat: "counter", plan: false },
    { r: [735, 462, 795, 512], z: [92, 93.5], mat: "dark", plan: false },
    { shape: "circle", c: [746, 474], rad: 9 }, { shape: "circle", c: [774, 474], rad: 9 },
    { shape: "circle", c: [746, 500], rad: 9 }, { shape: "circle", c: [774, 500], rad: 9 },
    { r: [847, 457, 907, 517], z: [0, 200], mat: "white", block: true },
    { shape: "line", p: [847, 487, 907, 487] },
    { r: [640, 317, 907, 352], z: [145, 215], mat: "kitchen", plan: false },
    { r: [588, 482, 847, 517], z: [145, 215], mat: "kitchen", plan: false },
    // bathroom
    { shape: "circle", c: [760, 278], rad: 18, radBottom: 16, z: [0, 40], mat: "porcelain", block: true },
    { r: [740, 295, 780, 307], z: [40, 80], mat: "porcelain", block: true, rx: 2 },
    { r: [793, 285, 835, 307], z: [78, 88], mat: "porcelain", block: true, rx: 4 },
    { r: [808, 298, 820, 307], z: [0, 78], mat: "porcelain", plan: false },
    { r: [862, 190, 906, 234], z: [0, 85], mat: "white", block: true, rx: 3 },
    { r: [839, 190, 841, 250], z: [0, 200], mat: "glass", plan: false },
    // radiators
    { r: [2, 250, 9, 390], z: [14, 64], mat: "white", plan: "rad" },
    { r: [65, 650, 72, 755], z: [14, 64], mat: "white", plan: "rad" },
    { r: [895, 632, 901, 716], z: [14, 64], mat: "white", plan: "rad" },
    // brick face on the corner column
    { r: [0, 126, 107, 133.6], z: [0, 250], mat: "brickRed", plan: "brick" },
    // balcony glazing on three sides, and its roof
    { r: [-157, 490, -155, 716], z: [0, 100], mat: "frosted", plan: false },
    { r: [-157, 490, -155, 716], z: [100, 230], mat: "glass", plan: false },
    { r: [-159, 490, -153, 716], z: [98, 104], mat: "frame", plan: false },
    { r: [-159, 490, -153, 716], z: [228, 250], mat: "frame", plan: false },
    { r: [-157, 488, -25, 490], z: [0, 100], mat: "frosted", plan: false },
    { r: [-157, 488, -25, 490], z: [100, 230], mat: "glass", plan: false },
    { r: [-157, 486, -25, 492], z: [98, 104], mat: "frame", plan: false },
    { r: [-157, 486, -25, 492], z: [228, 250], mat: "frame", plan: false },
    { r: [-157, 716, 38, 718], z: [0, 100], mat: "frosted", plan: false },
    { r: [-157, 716, 38, 718], z: [100, 230], mat: "glass", plan: false },
    { r: [-157, 714, 38, 720], z: [98, 104], mat: "frame", plan: false },
    { r: [-157, 714, 38, 720], z: [228, 250], mat: "frame", plan: false },
    { r: [-157, 488, 38, 720], z: [250, 262], mat: "concrete", plan: false, ceiling: true }
  ],

  // Plan decorations (all optional).
  entrance: { x: 510, y: 142, text: "Front door" },
  compass: { x: 895, y: 70, north: 45 },
  scaleBar: { x: 650, y: 62 },
  notes: [
    { x: -52, y: 232, rotate: -90, text: "SW · AFTERNOON + EVENING SUN" },
    { x: 956, y: 470, rotate: 90, text: "NE · MORNING SUN" }
  ],

  // Ready-made furniture sets, shown as buttons in the matching catalog group.
  // Each item: [type, centre x, centre y, turn°, width?, depth?, name?]
  sets: [
    {
      id: "dressing", group: "Bedroom", room: "Bedroom",
      label: "Dressing corner by the door: rack + divider, bed under the window",
      items: [["bed", 788, 652.5, 270], ["night", 868, 549, 0, 30, 30], ["night", 868, 756, 180, 30, 30],
        ["rack", 483.5, 692, 90, 150, 45, "Clothes rack 150"], ["divider", 596, 692, 270, 120, 40, "Divider shelf 120"]]
    },
    {
      id: "balcony", group: "Balcony", room: "Balcony",
      label: "Lounge set: sofa, chair, table, planter, rug",
      items: [["orug", -85, 625, 0], ["bsofa", -80, 683.5, 0], ["bctable", -80, 607, 0], ["lounger", -112, 537, 180], ["planter", -18, 503, 0]]
    }
  ],

  // Starting layouts. The first one (or defaultPreset) loads on a first visit.
  presets: (function () {
    var DINING = [["table", 82, 362, 0], ["chair", 45, 300, 180], ["chair", 117, 300, 180], ["chair", 45, 424, 0], ["chair", 117, 424, 0], ["chair", 174, 362, 270]];
    var OFFICE = [["desk", 163, 741, 0], ["desk", 315, 741, 0], ["ochair", 163, 668, 180], ["ochair", 315, 668, 180], ["shelf", 429, 585, 270, 160, 40], ["plant", 425, 690, 0, 34, 34]];
    var BALCONY = [["orug", -85, 625, 0], ["bsofa", -80, 683.5, 0], ["bctable", -80, 607, 0], ["lounger", -112, 537, 180], ["planter", -18, 503, 0]];
    var BEDROOM = [["bed", 566, 693.5, 90], ["wardrobe", 733, 558, 180], ["wardrobe", 833, 558, 180], ["wshelf", 468.5, 693.5, 90], ["shoe", 473.5, 430, 90]].concat(BALCONY);
    return {
      home: { t: "As furnished now", s: "Velvet sofa, metal bed", items: [
        {d: 170, n: "Rug", r: 0, t: "rug", w: 240, x: 260, y: 140},
        {d: 40, n: "TV bench", r: 180, t: "tvbench", w: 160, x: 260, y: 20},
        {d: 55, n: "Coffee table", r: 0, t: "coffee", w: 100, x: 270, y: 95},
        {d: 40, n: "Cabinet", r: 0, t: "cabinet", w: 140, x: 365, y: 458.5},
        {d: 30, n: "Floor lamp", r: 0, t: "lamp", w: 30, x: 30, y: 245},
        {d: 48, n: "Plant", r: 0, t: "plant", w: 48, x: 58, y: 190},
        {d: 26, n: "Plant", r: 0, t: "plant", w: 26, x: 120, y: 160},
        {d: 44, n: "Chair", r: 180, t: "chair", w: 44, x: 45, y: 322.5},
        {d: 44, n: "Chair", r: 180, t: "chair", w: 44, x: 120, y: 322.5},
        {d: 70, n: "Desk", r: 180, t: "desk", w: 140, x: 379.5, y: 670},
        {d: 70, n: "Desk", r: 0, t: "desk", w: 140, x: 380, y: 599.5},
        {d: 60, n: "Office chair", r: 0, t: "ochair", w: 60, x: 385, y: 746.5},
        {d: 60, n: "Office chair", r: 180, t: "ochair", w: 60, x: 380, y: 519.5},
        {d: 209, n: "Metal bed 160", r: 270, t: "mbed", w: 168, x: 785.5, y: 652.5},
        {d: 25, n: "Shoe cabinet", r: 90, t: "shoe", w: 100, x: 473.5, y: 430},
        {d: 45, n: "Clothes rack", r: 270, t: "rack", w: 100, x: 483, y: 610},
        {d: 102, n: "Velvet 2-seat sofa", r: 0, t: "sofa2v", w: 186, x: 265, y: 191},
        {d: 45, n: "Trunk", r: 0, t: "trunk", w: 120, x: 85, y: 456},
        {d: 80, n: "Dining table", r: 0, t: "table", w: 140, x: 85, y: 384.5},
        {d: 45, h: 80, n: "Office cabinet low", r: 270, t: "ocab", w: 140, x: 286.5, y: 635},
        {d: 35, n: "Shelf 120", r: 0, t: "shelf", w: 120, x: 155, y: 759},
        {d: 65, n: "Balcony sofa", r: 0, t: "bsofa", w: 125, x: -60, y: 684},
        {d: 45, n: "Footstool", r: 0, t: "pouf", w: 45, x: -75, y: 600},
        {d: 70, n: "Lounge chair", r: 180, t: "lounger", w: 65, x: -105, y: 524.5},
        {d: 25, n: "Planter box", r: 270, t: "planter", w: 80, x: 26, y: 665},
        {d: 35, n: "Bedside table", r: 270, t: "night", w: 40, x: 870, y: 756.5},
        {d: 35, n: "Bedside table", r: 270, t: "night", w: 40, x: 870, y: 548.5},
        {d: 58, n: "Wardrobe", r: 90, t: "wardrobe", w: 100, x: 489.5, y: 719.5},
        {d: 45, n: "Trunk", r: 270, t: "trunk", w: 160, x: 657, y: 655}
      ] },
      a: { t: "A · Sofa in the middle", s: "Office in the small room", items: [["rug", 260, 150, 0], ["tvbench", 260, 20, 180], ["coffee", 260, 127.5, 0], ["sofa", 260, 236, 0], ["cabinet", 260, 304, 180], ["armchair", 395, 120, 290], ["lamp", 435, 195, 0], ["plant", 58, 190, 0, 48, 48], ["plant", 120, 160, 0, 26, 26]].concat(DINING, OFFICE, BEDROOM) },
      b: { t: "B · TV by the window", s: "Office in the small room", items: [["rug", 245, 120, 90], ["tvbench", 124.5, 67, 90, 120, 35, "TV console"], ["coffee", 237.5, 120, 90], ["sofa", 360, 120, 270], ["cabinet", 429, 120, 270], ["armchair", 62, 205, 90], ["lamp", 126, 160, 0], ["lamp", 430, 230, 0], ["plant", 430, 18, 0, 30, 30], ["plant", 430, 455, 0, 36, 36]].concat(DINING, OFFICE, BEDROOM) },
      c: { t: "C · Swap the rooms", s: "Desks in the big room", items: [["desk", 185, 35, 180], ["desk", 335, 35, 180], ["ochair", 185, 108, 0], ["ochair", 335, 108, 0], ["shelf", 429, 175, 270, 160, 40]].concat(DINING, [["plant", 58, 190, 0, 48, 48], ["plant", 430, 455, 0, 36, 36], ["rug", 329, 645, 0], ["tvbench", 369, 510, 180], ["sofa", 344, 690, 0], ["cabinet", 344, 756, 0], ["side", 205, 680, 0], ["armchair", 125, 712, 40], ["lamp", 185, 645, 0], ["plant", 430, 566, 0, 30, 30]], BEDROOM) },
      e: { t: "Empty home", s: "Start from nothing", items: [] }
    };
  })(),
  defaultPreset: "home",
  // Bump this when you change the default layout, so returning visitors see the new one.
  layoutVersion: 2
};
