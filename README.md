# Bare Metal Manual

A free, interactive shop manual for restoring 1950–1975 American classic trucks and muscle cars, starting with Chevy, Ford and Dodge.

Mechanical and electrical focus: explore a 3D era-archetype vehicle, pull it apart, and find sourced specs, procedures and swap options with real-world requirements (tools, space, difficulty) for each job.

Live site: [baremetalmanual.com](https://baremetalmanual.com) (coming soon)

## Tech

- Static site: a single `public/index.html`, no build step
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

## Notes

Not affiliated with or endorsed by Ford, General Motors or Stellantis (Mopar). Vehicle names are used for identification only.
