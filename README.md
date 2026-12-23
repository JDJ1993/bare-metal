# Bare Metal Manual

A free, interactive shop manual for restoring 1950–1975 American classic trucks and muscle cars, starting with Chevy, Ford and Dodge.

Mechanical and electrical focus: explore a 3D model of the vehicle, pull it apart, and find sourced specs, procedures and swap options with real-world requirements (tools, space, difficulty) for each job.

Live site: [baremetalmanual.com](https://baremetalmanual.com) (coming soon)

Preview: [bare-metal.jdjadv93.workers.dev](https://bare-metal.jdjadv93.workers.dev)

## Tech

- Static site, no build step: `public/index.html` (three sections: Explore, Manual, Upgrades) with ES modules in `public/js/` (`bodies.js`, `chassis.js` and `likeness*.js` vehicle models, `plates.js` plate registry with one module per plate in `plates/`, `core.js` shared helpers, `catalog.js` vehicle catalog, `app.js` UI); the upgrade planner lives in `public/planner.html` and reads the same catalog; the Upgrades section embeds it with `?embed=1&v=make|model|year|sub`
- All 3D is procedural: no downloaded models or textures, so no asset licenses to track
- Vehicle images (vehicle sheet + Photo mode in Explore) live in `public/img/vehicles/`, keyed by catalog model line in `public/js/photos.js`; vehicles without one show only the 3D body. Source, license and credit for each are in `public/img/vehicles/CREDITS.md`
- [three.js](https://threejs.org/) 0.160 loaded from jsDelivr via an import map
- Deployed on Cloudflare Workers (static assets from `public/`, config in `wrangler.jsonc`)

## Navigation

- **Explore** (`#explore`, `#explore/<system>`): the 3D vehicle and its 10 systems.
- **Manual** (`#manual`, `#manual/<plate-id>`): table of contents of plates for your vehicle, then one plate.
- **Upgrades** (`#upgrades`): the swap planner.
- The vehicle is picked in one place, the **Your vehicle** button top right, and every section follows it.
- Old links (`#vehicle`, `#manual-<plate-id>`, `#planner`) still work.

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

Plates are per assembly, not per vehicle. The registry line carries `fits: [{make, model, from, to, sub?, eq?, note, st, src}]`, listing every catalog vehicle (names as in `catalog.js` MODELS) that a source says used this assembly. A row with only make, model and years fits every version of that model. Two optional fields narrow it (see below). The plate picker and the vehicle panel show only plates that fit the current vehicle, and the Specs tab lists the fitment with its sources. New plate ids name the assembly (for example `gm-sla-front`), and plate numbers follow the system: 1 engine, 3 front suspension and steering, 4 rear axle, 5 brakes, 6 fuel, 7 transmission.

Never invent specs, torques or part numbers: mark them `missing` until sourced.

## Vehicle catalog and sub-models

`public/js/catalog.js` holds the catalog the vehicle picker, plate fitment and planner share:

- `MODELS`: model lines per make, `[model, from, to, type, skipYears?]`. Model names are the ids plates use.
- `SUBS['Make|Model']`: sub-models (trim or package), one record per run of years with the same factory equipment: `{id, name, from, to, eq: {engine, trans, axle, brakes, susp}, std?, ratios?, notes?, st, src}`. `eq` lists equipment ids a source says were offered; `std` marks the standard item where a source says so. A trim can have several records (Mach 1 1969, 1970, 1971...).
- `EQ`: equipment ids, `{sys, name, is?}`. `is` points to a more general id it counts as (an N-case 9-inch `is` a `ford-9in`; power front discs `is` `disc-front`).
- `SOURCES`: catalog sources by id.

The picked vehicle is `{make, model, year, sub, cfg}`. `cfg` holds the factory options the user picked (engine, transmission and so on); unpicked systems fall back to the sub-model's standard item. It is saved in `localStorage` and can be linked with `?v=Make|Model|Year|sub`, for example `?v=Ford|Mustang|1970|boss302`.

### Narrowing a plate's fitment

Add either field to a `fits` row:

- `sub: ['boss302', 'mach1']`: only these sub-models.
- `eq: ['ford-9in']`: only vehicles with this factory equipment (ids from one system). Use it instead of a "where equipped" note.

`fitLevel(entry)` in `plates.js` returns `yes`, `some` or `no`. `some` means the plate fits some versions or options of the picked vehicle (no sub-model picked, an option not picked, or the sub-model's equipment for that system not sourced yet). The plate picker groups plates as "Fits", "Fits some versions" and "Other vehicles", and the vehicle panel shows "May fit" cards. Rows without `sub` or `eq` behave exactly as before.

### Adding sub-models

Only add a sub-model, an equipment line or a standard item when a source states it, and give the record a status: `sourced` when the source names that trim and equipment, `draft` when it is inferred (for example a year's engine list applied to a trim). Leave out anything unsourced; the panel says other options are left out until sourced. First batch: Advance Design 3100, Mustang 1965-73, Camaro 1967-75, Chevelle SS 1964-73, Charger 1966-74, Challenger 1970-74, Super Bee 1968-70. Other model lines show at model level until added.
