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
