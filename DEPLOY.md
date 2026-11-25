# Launch readiness

The public surface is a static website. No server, database, API key or paid tier is
needed to build or host it.

## Build

```bash
npm install --prefix apps/web
npm test
npm run build:web
```

Output: `apps/web/dist` — 7 static HTML routes plus hashed JS and the 13 licensed
photos. `web.output` is `static` in `apps/web/app.json`; no SPA rewrite is needed.

## Host on a free tier

Any static host works. Cloudflare Pages, Netlify, Vercel and GitHub Pages all have
free tiers. For Cloudflare Pages:

- Build command: `npm install --prefix apps/web && npm run build:web`
- Build output directory: `apps/web/dist`
- Node version: 20 or newer

Netlify and Vercel use the same two settings. No environment variable is required;
adding `EBAY_CLIENT_ID` and `EBAY_CLIENT_SECRET` is a later, separate step.

Publishing to a remote is an owner gate. The build is ready; the deploy itself waits
for an explicit yes.

## Pre-launch gate

- `npm test` — unit tests green
- `npm run build:web` — static export succeeds
- Serve `apps/web/dist` and open `/`, `/vehicle`, `/parts`, `/offers`, `/about`;
  no console errors and all photos load
- `/about` lists every shipped photo with licence and source
- No price is shown anywhere without a seller quote

## Disclose at launch

- Five seeded cars; fitment is marked `unverified` except two catalogue-checked numbers
- No live prices — marketplace links carry the OEM number and prices are read at the seller
- No nearby-seller ranking until a price list exists
- No accounts, cookies or analytics
- CC BY-SA attribution is on `/about`; reuse of the photos keeps that attribution
