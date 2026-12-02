# Create your own house

A home in Not There is one JavaScript file in `houses/` that sets `window.NOT_THERE_HOUSE` to a plain object. This page explains every field and a method that works from any floor plan. [`houses/template.js`](houses/template.js) is a small, complete example to copy; [`houses/example.js`](houses/example.js) is a larger real one (two living rooms, kitchen, bath, balcony).

## 1. Set up

```bash
cp houses/template.js houses/myflat.js
python3 -m http.server 8000
```

Edit `houses/myflat.js`, set `id: "myflat"`, and keep this open while you work:

```
http://localhost:8000/index.html?house=myflat&view=plan&debug=1
```

`debug=1` shows the cursor position in centimetres. Reload after each change. If the page says "House not found", the file has a syntax error: the browser console (F12) says where.

## 2. Coordinates

- **Units are centimetres.** Everything: positions, sizes, heights.
- **x grows to the right, y grows down** the page, exactly like pixels in an image. A rectangle is `[x0, y0, x1, y1]`: top-left corner, then bottom-right corner.
- **Pick an origin** that is easy to measure from, usually the inside corner of the biggest room. Negative numbers are fine.
- **Angles** are in degrees, measured the same way: `0` = right, `90` = down, `180` = left, `270` = up.

### Reading measurements from a floor plan

1. Find one long dimension printed on the plan (for example a room that is 4.49 m wide) and measure the same distance in pixels on the image. `cm per pixel = 449 / pixels`.
2. For any corner, `x = (pixel x − origin pixel x) × cm per pixel`, same for y. Round to the nearest centimetre.
3. Check with a second printed dimension in the other direction. If they disagree by more than about 2 %, the image is stretched: work out a separate scale for x and y.
4. Plans usually print **inside** room sizes. Use them as the floor rectangles and let the walls be the gaps between rooms. Interior walls are usually 10–12 cm, outer walls 25–40 cm.

To compare your numbers with the image, add a `trace` field (below) and open the page with `&trace=0.5`.

## 3. The fields

### Basics

| Field | Example | Notes |
| --- | --- | --- |
| `id` | `"myflat"` | Unique name; also the key layouts are saved under in the browser. |
| `name` | `"Our flat"` | Shown at the top of the app. Don't put your address here if you will publish it. |
| `subtitle` | `"2 rooms · 54 m²"` | Optional line under the name. |
| `wallHeight` | `250` | Floor to ceiling. |
| `doorHeight` | `206` | Top of every opening; wall is built above it. |
| `view` | `[-100, -100, 1000, 800]` | Optional. Plan framing `[x, y, width, height]`. Worked out from the outline if missing. |

### `outline`: the outer edge of the walls

A polygon `[[x, y], [x, y], …]` going around the **outside** of the outer walls. Inside this polygon, **everything that is not a floor, an opening or a window becomes wall**, both on the plan and in 3D. So you don't draw walls at all: you draw the rooms and the walls appear between them.

### `floors`: the rooms' floor areas

```js
floors: [
  { r: [0, 0, 420, 500] },                    // wood (the default)
  { r: [430, 310, 700, 500], kind: "tile" },  // bathroom tiles
  { r: [-150, 490, 40, 716], kind: "outdoor" } // balcony or terrace (may stick out of the outline)
]
```

An L-shaped room is two rectangles. Floors must not overlap each other, and the space between two neighbouring rooms is the wall.

### `openings`: holes through walls

Rectangles that fill the wall between two floors where you can walk: every door and every open archway, including the front door through the outer wall. An opening must touch the floors on both sides, so it is exactly as thick as the wall. The app builds wall above it up to `doorHeight`.

### `windows`

```js
windows: [{ r: [-25, 153, 0, 397], sill: 80, top: 222 }]
```

`r` covers the window's part of the wall (full wall thickness, window width). `sill` and `top` are heights above the floor. Windows can be in vertical or horizontal walls.

### `doors`: door leaves and their swings

```js
doors: [{ name: "the bedroom door", hinge: [481, 529], r: 75, from: 0, to: 90, leaf: 90, mat: "walnut" }]
```

- `hinge`: the point the door turns around, on the room side of the opening.
- `r`: the door leaf's width (usually the opening width).
- `from`, `to`: the quarter circle the door sweeps through (angles as above; `to` is `from + 90`). Furniture inside it gets a warning.
- `leaf`: which of the two angles the open leaf is drawn at (it points from the hinge along the wall it opens against).
- `name`: used in warnings ("Sofa is in **the bedroom door**'s swing").
- `mat` (optional): `"door"` (default white), `"walnut"`, `"oak"`, `"frosted"` (glass door).

How to pick the numbers: stand at the hinge. The closed door points across the opening; the open door points along the wall. Those two directions are the two angles; together they give `from`/`to`, and the open one is `leaf`.

### `keepClear`: paths that should stay free

```js
keepClear: [{ r: [195, 455, 280, 512], name: "the doorway between the living rooms" }]
```

Rectangles for openings without a door leaf, and walkways in front of kitchen units. Furniture there gets a warning.

### `rooms`

```js
rooms: [{
  name: "Bedroom", short: "Bed",              // short: optional, for the 3D buttons
  rects: [[461, 529, 903, 776]],              // the room's floor rectangles
  label: { x: 895, y: 752, anchor: "end" },   // where the name goes on the plan; anchor: start | middle | end; text: optional override
  size: "4.42 × 2.47",                        // optional text under the name
  walk: { x: 655, y: 565, a: 38 },            // optional: where Walk mode stands (a = direction it looks)
  look: [682, 652]                            // optional: the point Dollhouse circles for this room
}]
```

A room gets a button in the 3D view when it has `walk` or `look`. Rooms also group the "In this plan" list.

### `fixtures`: built-in things

Kitchens, bathrooms, radiators, columns: anything that is part of the home rather than furniture.

```js
fixtures: [
  { r: [640, 317, 907, 377], z: [10, 88], mat: "kitchen", block: true },  // a base cabinet run
  { r: [640, 317, 907, 377], z: [88, 92], mat: "counter", plan: false },  // its worktop, 3D only
  { shape: "circle", c: [760, 278], rad: 18, z: [0, 40], mat: "porcelain", block: true }, // toilet bowl
  { shape: "line", p: [847, 487, 907, 487] },                               // plan-only line
  { r: [2, 250, 9, 390], z: [14, 64], mat: "white", plan: "rad" }           // a radiator
]
```

| Field | Meaning |
| --- | --- |
| `r` or `shape: "circle"` + `c` + `rad` (+ `radBottom`) | Footprint. |
| `z: [bottom, top]` | Heights in cm. Leave out for something drawn on the plan only. |
| `mat` | 3D material: `kitchen`, `counter`, `dark`, `steel`, `white`, `porcelain`, `glass`, `frosted`, `frame`, `brickRed`, `brickYellow`, `concrete`, `oak`, `walnut`. |
| `block: true` | Furniture can't go here (a check warns if it does). |
| `plan` | `false` hides it on the plan; `"rad"` draws a radiator, `"brick"` a brick strip; default is a fitting outline. |
| `rx` | Corner rounding on the plan. |
| `ceiling: true` | Hidden in Dollhouse mode, like the ceiling (use for balcony roofs). |

Stack several boxes to build something: a plinth (`dark`, 0–10), cabinets (`kitchen`, 10–88), a worktop (`counter`, 88–92), wall cabinets (`kitchen`, 145–215, `plan: false`).

### Plan decorations (optional)

```js
entrance: { x: 510, y: 142, text: "Front door" },   // arrow pointing down at the entrance
compass: { x: 895, y: 70, north: 45 },               // north: degrees clockwise from straight up
scaleBar: { x: 650, y: 62 },                          // a 2 m scale bar
notes: [{ x: -52, y: 232, rotate: -90, text: "SW · EVENING SUN" }],
trace: { image: "plans/my-plan.png", x: -40, y: -40, width: 1000 } // for ?trace=0.5
```

`trace` places your plan image on the plan: `x`, `y` = where the image's top-left corner goes, `width` = its width in cm (image width in pixels × cm per pixel).

### `presets` and `sets`: starting furniture

Each furniture entry is `[type, centre x, centre y, turn°, width?, depth?, name?]`.

```js
presets: {
  a: { t: "A · Sofa by the window", s: "Office in the small room", items: [["sofa", 260, 236, 0], ["rug", 260, 150, 0]] },
  e: { t: "Empty home", s: "Start from nothing", items: [] }
},
defaultPreset: "a",   // loaded on a first visit
layoutVersion: 2,     // optional: bump it when you change the default layout, so returning visitors see the new one
sets: [{ id: "balcony", group: "Balcony and garden", room: "Balcony", label: "Lounge set", items: [ … ] }]
```

A set is a button in the furniture catalog (in the group with the same name) that replaces everything in `room` with its items.

Each entry can also be an object: `{ t: "sofa", n: "Sofa", x: 260, y: 190, r: 0, w: 210, d: 92, h: 80 }` (`h` = height, optional).

Furniture `type`s: `sofa`, `sofa2v`, `sofabed`, `armchair`, `pouf`, `coffee`, `side`, `corner`, `stump`, `trunk`, `tvbench`, `cabinet`, `divider`, `rug`, `lamp`, `plant`, `table`, `rtable`, `chair`, `bench`, `desk`, `ochair`, `ocab`, `shelf`, `wshelf`, `bed`, `mbed`, `hbed`, `wardrobe`, `rack`, `night`, `dresser`, `shoe`, `coat`, `bsofa`, `lounger`, `bctable`, `btable`, `bchair`, `walltable`, `planter`, `orug`. Turn `0` means the piece faces up the page, with its back at the bottom (a sofa at 0° looks at a TV above it); the round handle in Plan view is always on the front.

## 4. A method that works

1. **Outline.** Trace the outside of the outer walls. Reload: you get one dark block.
2. **Floors**, one room at a time. Each room appears as a light shape; walls appear between them. Compare with the plan using `&trace=0.5`.
3. **Openings** for every doorway. Check in 3D (`Walk`) that you can walk through every door.
4. **Windows**, with sill and top heights. A window that shows as a hole to the sky usually has `r` not covering the whole wall thickness.
5. **Doors**, their swings, then `keepClear` areas.
6. **Fixtures**: kitchen, bathroom, radiators. Mark anything furniture can't overlap with `block: true`.
7. **Rooms**: labels, sizes, `walk`/`look` points.
8. **Presets**: put in the furniture you have now as preset `a`.

### Check before you call it done

- The **Checks** panel says "All clear" with the empty preset, and with your preset `a`.
- In 3D **Walk**, you can visit every room through its door, and no wall is missing or floating.
- In 3D **Dollhouse**, windows show glass, not holes, and the kitchen and bathroom look right.
- Printed room sizes on the plan match `size` and the floor rectangles (a 4.49 m room is 449 cm wide).
- The browser console shows no errors.

## 5. Make it open first and publish it

- Set `var DEFAULT_HOUSE = "myflat";` near the top of `index.html`, or share `…/index.html?house=myflat`.
- To publish, see "Publish your own copy" in the [README](README.md). Remove your address, names and the plan image from anything you commit to a public repository.
