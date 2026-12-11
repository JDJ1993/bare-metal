# Bare Metal Manual

A free, interactive shop manual for restoring 1950–1975 American classic trucks and muscle cars, starting with Chevy, Ford and Dodge.

Mechanical and electrical focus: explore a 3D era-archetype vehicle, pull it apart, and find sourced specs, procedures and swap options with real-world requirements (tools, space, difficulty) for each job.

Live site: [baremetalmanual.com](https://baremetalmanual.com) (coming soon)

Preview: [bare-metal.jdjadv93.workers.dev](https://bare-metal.jdjadv93.workers.dev)

## Tech

- Static site, no build step: `public/index.html` (Vehicle view + Shop manual plates) with ES modules in `public/js/` (`truck.js` vehicle model, `brakes.js` brake plate data and geometry, `core.js` shared helpers, `app.js` UI); the upgrade planner lives in `public/planner.html`
- All 3D is procedural: no downloaded models or textures, so no asset licenses to track
- [three.js](https://threejs.org/) 0.160 loaded from jsDelivr via an import map
- Deployed on Cloudflare Workers (static assets from `public/`, config in `wrangler.jsonc`)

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

Not affiliated with or endorsed by Ford, General Motors or Stellantis (Mopar). Vehicle names are used for identification only.

## Adding a shop-manual plate

Each plate is one module, `public/js/plates/<id>.js`, plus one line in `public/js/plates.js`. Copy `plates/brakes-front.js` as the reference. Its default export:

- `PLATE`: title, sub, plate number, section, status, drawnTo, drawingNote, partNote, `facts` (each with a status of sourced, draft or missing, plus source ids), `job` (where, level, tools, safety)
- `PARTS`: in teardown order. Each has `id`, `name`, `qty`, `cls` (iron, steel, rubber, lining, spring, chrome or dark), `step`, `ex` (exploded offset in inches), `what` and `check`. Optional: `path` for intermediate offsets, and `rideStep` for sub-parts that ride with a parent.
- `STEPS`: step 0 is "Assembled".
- `SOURCES`: `{id, t, u, what}`.
- `build(mats)`: returns `{G: {partId: Group}, ctx}`. Geometry is in inches. `ctx` holds context drawn ghosted.
- `view {center, dir}`, `mainAxis`, `showAt0`, `axes` (`[{a, b, from, follow}]`), and optional `kid()` and `extra()` for sub-explodes.

Plates are per assembly, not per vehicle. The registry line carries `fits: [{make, model, from, to, note, st, src}]`, listing every catalog vehicle (names as in `planner.html` CAT) that a source says used this assembly. The plate picker and the vehicle panel show only plates that fit the current vehicle, and the Specs tab lists the fitment with its sources. New plate ids name the assembly (for example `gm-sla-front`), and plate numbers follow the system: 1 engine, 3 front suspension and steering, 4 rear axle, 5 brakes, 6 fuel, 7 transmission.

Never invent specs, torques or part numbers: mark them `missing` until sourced.
