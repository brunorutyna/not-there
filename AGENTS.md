# Instructions for AI coding assistants

This repository is **Not There**, a browser app that turns a floor plan into a 2D plan and a 3D model for planning furniture. It is plain HTML/CSS/JS with no build step. The usual job here is: **the user gives you a floor plan (image or PDF) and you create a house file for it.**

## Where things are

- `houses/<name>.js`: one file per home. **This is the only file you normally create or edit.**
- `CREATE_YOUR_HOUSE.md`: the complete format and method. **Read it fully before writing a house file.**
- `houses/template.js`: a small complete house to copy. `houses/example.js`: a larger real one.
- `js/app.js`: the engine. Don't change it to make a house fit; change the house file. Only edit it if the user asks for a new feature.
- `index.html`: `var DEFAULT_HOUSE` picks the home that opens first.

## Workflow for a new house

1. **Read the plan.** Look at the image the user gave you (often in `plans/`). List every room with its printed dimensions, the doors and which way they swing, the windows, and the built-ins (kitchen runs, bath, shower, toilet, radiators). If a scale or a printed dimension is missing, ask the user for one real measurement (for example the width of one room) before going on.
2. **Find the scale.** Measure printed dimensions in image pixels to get cm per pixel, in both x and y. Get exact pixel positions with code (for example Python with Pillow) rather than by eye where you can.
3. **Copy the template**: `cp houses/template.js houses/<name>.js` and set `id` to `<name>`.
4. **Fill it in this order**: `outline`, `floors`, `openings`, `windows`, `doors`, `keepClear`, `rooms`, `fixtures`, decorations, `presets`. Use the printed inside dimensions for rooms; walls are the gaps between floor rectangles (about 10–12 cm inside, 25–40 cm outside). Round to whole centimetres.
5. **Add a `trace` field** pointing at the plan image so the user can compare with `&trace=0.5`.
6. **Check your work** (next section) and fix what is wrong before telling the user you are done.
7. **Tell the user** how to open it: `python3 -m http.server 8000`, then `http://localhost:8000/index.html?house=<name>`, and that setting `DEFAULT_HOUSE` in `index.html` makes it the default.

## How to check a house file

Serve the folder (`python3 -m http.server 8000`) and load `index.html?house=<name>&view=plan` in a browser. If you can run a headless browser (Playwright, Puppeteer), take screenshots of:

- `?house=<name>&view=plan&trace=0.5`: walls and rooms should sit on top of the plan image.
- `?house=<name>`: the 3D Dollhouse view.
- the 3D Walk view of each room (click the "Walk" button, then each room button).

Then confirm all of these:

- No errors in the browser console. "House not found" means a syntax error in the house file.
- The **Checks** panel (`#checks`) reads "All clear" for every preset. A furniture piece "runs into a wall" means a floor rectangle is too small or a fixture is in the wrong place.
- Every doorway has an `openings` rectangle exactly as thick as the wall, touching the floors on both sides; you can walk through it in Walk mode.
- Every window's `r` covers the full wall thickness (otherwise 3D shows a hole).
- Room sizes match the printed dimensions to within about 2 cm.
- Door swings open into the right room and against the right wall.

The 3D view needs WebGL. In headless Chrome, launch with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`. The page loads three.js from a CDN; if the network is blocked, route that request to a local copy (`npm pack three@0.128.0`).

## Privacy

Users often share a plan that shows their address or name. Never copy an address, names, apartment numbers or estate-agent details into the house file (`name` and `subtitle` should be generic, like "Our flat"). `plans/` is in `.gitignore` so the plan image stays local; don't remove that rule or force-add the image unless the user asks.

## Style

- Keep house files as plain data with short comments, in the same layout as `houses/example.js`.
- All numbers are centimetres; y grows downward; angles are degrees with 0 = right and 90 = down.
- Don't add dependencies or a build step.
