# Fitment index

Discover factory parts for an exact car, then the cheapest landed offers in the US or EU.
The pitch mock is in `docs/mocks/2026-11-25-parts-pitch/`; the Expo web app is in `apps/web/`.

## Run

| Command | Surface |
| --- | --- |
| `npm run dev` | Start every local surface (currently web) |
| `npm run dev:web` | Expo web only, port 8081 |
| `npm run build:web` | Static production export into `apps/web/dist` |
| `npm test` | Cache, identity, credits and link unit tests |
| `npm run credits:emit` | Regenerate app credits from the `CREDITS.md` files |
| `npm run search -- '<json>'` | Cache lookup; queues a gather on miss or stale |
| `npm run drain` | Run queued gathers against live sources |
| `npm run stats` | Cache hits, reuse and bytes saved |
| `npm run seed-images` | Fetch real CC car photos into the mock |
| `npm run part-images` | Fetch real CC part photos into `apps/web/assets/parts/` |

## Data rules

- No prices without a seller quote: eBay Browse needs `EBAY_CLIENT_ID` and
  `EBAY_CLIENT_SECRET`. Missing keys produce an explicit gap, not an invented price.
- Vehicle identity comes from NHTSA vPIC, free and keyless.
- Photos come from Wikimedia Commons under open licences, credited in
  `apps/web/assets/cars/CREDITS.md` and `apps/web/assets/parts/CREDITS.md`.
- The OEM number is the key across sellers and regions. Two numbers link to public
  OEM catalogues; the others are seeded from the owner brief and marked unverified.
- Search reads a content-addressed cache. A second query on the same vehicle reuses
  its photos without a network fetch; a stale entry is served while it refreshes.
- Seller links carry the exact OEM number to eBay or Amazon. Price, stock, tax and
  delivery are read at the seller; no price is invented in this build.
- `/about` carries the data sources, privacy statement, terms and all photo credits.
- See `DEPLOY.md` for the static export, free-host settings and the pre-launch gate.
