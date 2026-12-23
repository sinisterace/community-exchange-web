# Community Exchange

An independent library of interactive recruiting walkthroughs and guides.

## Deploy on Vercel

Import this repository with the root directory set to `./`. The included
`vercel.json` builds the static pages and publishes the `site` directory.
The build uses the production domain for canonical links and the sitemap.
To choose a specific address, set `SITE_URL` to the full URL with a trailing
slash and redeploy.

## Local development

Use Node.js 24 and run `npm ci`, then `npm run dev`. Run `npm test` to test.
For a production preview run `npm run build:site` followed by
`npm run preview -- --outDir site`. The separate `npm run build` command
generates a portable HTML file in `dist`.
