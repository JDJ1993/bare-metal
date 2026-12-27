# Bare Metal Manual: 1951 Chevy 3100

A companion guide for one truck: a 1951 Chevrolet 3100 half-ton (Advance Design). Explore a 3D model of it, pull assemblies apart, look up sourced factory specs, and see what an upgrade drags in with it.

Live site: [baremetalmanual.com](https://baremetalmanual.com)

## The full 1950-75 version

This repo started as a manual for 1950-75 Chevy, Ford and Dodge trucks and muscle cars. That version (vehicle catalog, 32 plates, a 3D body per model line) was removed from `main` when the site became a guide to one truck. It is all still in git at commit `c920db2`, the last full version:

```sh
git switch -c full-slate c920db2
```

## Tech

- Static site, no build step: `public/index.html` (three sections: Explore, Manual, Upgrades) with ES modules in `public/js/`:
  - `truck.js`: everything about the truck as a whole (name, factory equipment, quick specs, picture, 3D settings)
  - `plates.js`: plate registry, with one module per plate in `plates/`
  - `bodies.js`, `chassis.js`, `likeness.js`, `likeness-kit.js`, `likeness-parts.js`, `sheetmetal.js`: the 3D truck
  - `core.js`: shared 3D helpers; `app.js`: the UI
- The upgrade planner lives in `public/planner.html`; the Upgrades section embeds it with `?embed=1`
- All 3D is procedural: no downloaded models or textures, so no asset licenses to track
- Image source, license and credit are in `public/img/vehicles/CREDITS.md`
- [three.js](https://threejs.org/) 0.160 loaded from jsDelivr via an import map
- Deployed on Cloudflare Workers (static assets from `public/`, config in `wrangler.jsonc`)

## Navigation

- **Explore** (`#explore`, `#explore/<system>`): the 3D truck and its 10 systems.
- **Manual** (`#manual`, `#manual/<plate-id>`): the list of plates, then one plate.
- **Upgrades** (`#upgrades`): the swap planner.
- **My truck** (button top right): factory equipment and quick specs, each linked to its source page.
- Old links (`#vehicle`, `#manual-<plate-id>`, `#planner`) still work. Links to plates for other vehicles open the plate list.

## Run locally

Serve the `public/` folder with any static server, for example:

```sh
npx serve public
# or
python3 -m http.server -d public
```

Then open the printed local URL.

## Deploy

Cloudflare Workers builds from `main` and runs `npx wrangler deploy`, which reads `wrangler.jsonc` and serves only `public/`. Don't pass `--assets=./`: it overrides the config and publishes the whole repo, `.git` included.

## Notes

Not affiliated with or endorsed by General Motors. Vehicle names are used for identification only.

## Specs

Never invent specs, torques or part numbers. Every value needs a source and a status (`sourced`, `draft` or `missing`). `docs/specs/1951-chevrolet-3100.md` is the transcription of the factory manual and parts catalog; `docs/manuals.md` says where the manuals are and how to read them. Both docs folders still list sources for other vehicles from the full version.

## Adding a shop-manual plate

Each plate is one module, `public/js/plates/<id>.js`, plus one entry in `public/js/plates.js`. Copy `plates/brakes-front.js` as the reference. Its default export:

- `PLATE`: title, sub, plate number, section, status, drawnTo, drawingNote, partNote, `facts` (each with a status of sourced, draft or missing, plus source ids), `job` (where, level, tools, safety)
- `PARTS`: in teardown order. Each has `id`, `name`, `qty`, `cls` (iron, steel, rubber, lining, spring, chrome or dark), `step`, `ex` (exploded offset in inches), `what` and `check`. Optional: `path` for intermediate offsets, and `rideStep` for sub-parts that ride with a parent.
- `STEPS`: step 0 is "Assembled".
- `SOURCES`: `{id, t, u, what}`.
- `build(mats)`: returns `{G: {partId: Group}, ctx}`. Geometry is in inches. `ctx` holds context drawn ghosted.
- `view {center, dir}`, `mainAxis`, `showAt0`, `axes` (`[{a, b, from, follow}]`), and optional `kid()` and `extra()` for sub-explodes.

The registry entry carries `fit: {note?, st, src}`: the sources that say the '51 half-ton used this assembly. Plate numbers follow the system: 1 engine, 3 front suspension and steering, 4 rear axle, 5 brakes, 6 fuel, 7 transmission.
