# Not There

**Plan your home: where to put the furniture, and where not to.**

**Try it:** https://brunorutyna.github.io/not-there/

Not There turns a floor plan into a home you can walk through in 3D. Drag real-size furniture around a plan drawn to the centimetre; it tells you straight away when a piece runs into a wall, blocks a door, or sits in a door's swing. Then look at the result from above (Dollhouse) or from inside at eye height (Walk).

The live site opens on an example apartment, so you can try everything at once. Your changes stay in your own browser.

## Features

- **3D view** with two modes: *Walk* (the default: stand inside at eye height, WASD/arrow keys or an on-screen joystick on phones) and *Dollhouse* (turn, zoom and slide around the whole home).
- **Plan view** to move, turn, resize, duplicate and remove furniture, with distances to walls shown live and snapping to a 5 cm grid and to walls.
- **Checks** that flag furniture in walls, kitchen units, door swings and doorways, or overlapping other pieces.
- **About 60 furniture types** (sofas, beds, wardrobes, desks, shelves, room dividers, balcony furniture…), each with editable width, depth and height.
- **Starting layouts and saved versions** to compare ideas, with undo/redo.
- **No account, no server, no build step.** Plain HTML, CSS and JavaScript plus [three.js](https://threejs.org/) from a CDN.

How to use the site: [about.html](about.html) (also linked from the app).

## Run it on your computer

```bash
git clone https://github.com/brunorutyna/not-there.git
cd not-there
python3 -m http.server 8000     # or just double-click index.html
```

Then open http://localhost:8000. An internet connection is needed the first time for the 3D library and fonts.

## Make it your own home

Every home is a single data file in [`houses/`](houses/): its walls, floors, doors, windows and built-in kitchen and bathroom, all in centimetres. The engine draws the plan and the 3D model from that file, so you never touch the app code.

- **By hand:** follow [CREATE_YOUR_HOUSE.md](CREATE_YOUR_HOUSE.md), starting from [`houses/template.js`](houses/template.js).
- **With an AI coding assistant** (Claude Code, Cursor, Copilot, Codex…): clone the repo, put a picture or PDF of your floor plan in a `plans/` folder, and ask:

  > Read AGENTS.md and CREATE_YOUR_HOUSE.md, then create a house file for my floor plan in plans/my-plan.png. The living room is 4.20 m wide.

  [AGENTS.md](AGENTS.md) tells the assistant exactly how to read the plan, write the file and check its work.

Then open `index.html?house=<your-file-name>`, or set `DEFAULT_HOUSE` at the top of [`index.html`](index.html) to make your home the one that opens first.

### Publish your own copy

1. Fork this repository (or push your clone to a new GitHub repository).
2. In your repository: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, and save.
3. After a minute your planner is at `https://<your-user>.github.io/<repo-name>/`.

Before you publish, check that your house file has no address, names or anything else you would not put on the internet. A floor-plan image in `plans/` is ignored by git by default (see [`.gitignore`](.gitignore)).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The app page. `DEFAULT_HOUSE` picks the home that opens first. |
| `about.html` | The "How to use" page. |
| `js/app.js` | The engine: plan drawing, checks, furniture catalog, 3D view. |
| `css/app.css` | Styles. |
| `houses/example.js` | The example apartment shown on the live site. |
| `houses/template.js` | A small, fully commented starting point for your own home. |
| `CREATE_YOUR_HOUSE.md` | The house file format, field by field, and a step-by-step method. |
| `AGENTS.md` | Instructions for AI coding assistants. |

## Useful URL options

| Option | Effect |
| --- | --- |
| `?house=template` | Load `houses/template.js` instead of the default home. |
| `?view=plan` | Open in the plan view instead of 3D. |
| `?debug=1` | Show the cursor position in centimetres on the plan, for measuring. |
| `?trace=0.5` | Lay the floor-plan image named in the house file's `trace` field over the plan at 50 % opacity, to line walls up with it. |

Options can be combined: `index.html?house=myflat&view=plan&debug=1&trace=0.4`.

## License

[MIT](LICENSE): free to use, copy, change and share, including in your own projects. Just keep the license notice.
