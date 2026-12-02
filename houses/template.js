/*
 * Starter template: a simple one-bedroom flat. Copy this file to
 * houses/<your-name>.js, change the id, and replace the numbers with your own.
 * Open index.html?house=<your-name>&view=plan&debug=1 to see it while you work.
 * All numbers are centimetres. x grows to the right, y grows DOWN the plan.
 */
window.NOT_THERE_HOUSE = {
  id: "template",
  name: "Template flat",
  subtitle: "Living room, bedroom, bathroom · a starting point",
  wallHeight: 250,
  doorHeight: 206,

  // outer walls 20 cm thick around everything
  outline: [[-20, -20], [720, -20], [720, 520], [-20, 520]],

  floors: [
    { r: [0, 0, 420, 500] },                 // living room + kitchen corner
    { r: [430, 0, 700, 300] },               // bedroom
    { r: [430, 310, 700, 500], kind: "tile" } // bathroom
  ],
  openings: [
    [420, 100, 430, 190],   // living room -> bedroom
    [420, 380, 430, 460],   // living room -> bathroom
    [150, 500, 240, 520]    // front door through the outer wall
  ],

  windows: [
    { r: [80, -20, 320, 0], sill: 85, top: 220 },   // a window in a horizontal (top) wall
    { r: [700, 60, 720, 240], sill: 90, top: 220 }  // a window in a vertical (right) wall
  ],

  doors: [
    { name: "the front door", hinge: [150, 500], r: 90, from: 270, to: 360, leaf: 270 },
    { name: "the bedroom door", hinge: [430, 100], r: 90, from: 0, to: 90, leaf: 90 },
    { name: "the bathroom door", hinge: [430, 460], r: 80, from: 270, to: 360, leaf: 270 }
  ],

  keepClear: [],

  rooms: [
    { name: "Living room", rects: [[0, 0, 420, 500]], label: { x: 20, y: 30, anchor: "start" }, size: "4.20 × 5.00", walk: { x: 330, y: 420, a: 225 } },
    { name: "Bedroom", rects: [[430, 0, 700, 300]], label: { x: 690, y: 285, anchor: "end" }, size: "2.70 × 3.00", walk: { x: 470, y: 260, a: 315 } },
    { name: "Bathroom", rects: [[430, 310, 700, 500]], label: { x: 600, y: 410 }, size: "2.70 × 1.90" }
  ],

  fixtures: [
    // kitchen run along the bottom-left wall
    { r: [0, 440, 140, 500], z: [0, 90], mat: "kitchen", block: true },
    { r: [0, 440, 140, 500], z: [90, 94], mat: "counter", plan: false },
    // bathroom
    { r: [620, 420, 700, 500], z: [0, 60], mat: "white", block: true },
    { shape: "circle", c: [660, 340], rad: 18, z: [0, 40], mat: "porcelain", block: true },
    // radiator under the living-room window
    { r: [120, 2, 280, 9], z: [14, 64], mat: "white", plan: "rad" }
  ],

  entrance: { x: 195, y: 560, text: "Front door" },
  compass: { x: 760, y: -60, north: 0 },
  scaleBar: { x: 450, y: -70 },

  presets: {
    a: { t: "A · Simple start", s: "Sofa, bed, table", items: [["sofa", 210, 260, 0], ["rug", 210, 180, 0], ["coffee", 210, 180, 0], ["tvbench", 210, 40, 180], ["bed", 610, 115, 180], ["night", 450, 25, 180, 30, 30], ["table", 330, 420, 0], ["chair", 300, 355, 180], ["chair", 360, 355, 180]] },
    e: { t: "Empty home", s: "Start from nothing", items: [] }
  }
};
