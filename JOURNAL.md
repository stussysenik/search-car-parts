# Journal

## 2026-11-25

- Pitch mock built at `docs/mocks/2026-11-25-parts-pitch/` — `mock.html`, `design.md`, `shot.png`
- Decision — target web app first; one direction, five screens; zone breakdowns name role / contents / invariant
- Decision — $0 data stack: NHTSA vPIC, eBay Browse, OpenStreetMap; Apify fallback only; licensing deferred
- Decision — region adapters over one OEM part-number key; US then EU then JP
- Decision — close first user via concierge CLI lookup and one shared list in one car forum; no signup wall
- Proposed structure for owner review — `packages/core`, `packages/cli`, `packages/api`, `apps/web`, `docs/mocks/`

### Iteration 2 — visuals, two regions, access model

- Mock rewritten in place — 22 zones, inline SVG icon set, car hero, part thumbnails, seller marks, street-grid map, comparison bars
- Service lockups built as original monogram marks; no copied trademark artwork or scraped brand images
- US/EU switch added — one click or `u` / `e`; swaps sources, currency, units and rules; both regions live, JP later
- Commercial model changed — three free searches, then alpha access or search credits; affiliate secondary outside US
- Verified in Chrome at 1440×900 — US pitch and EU offers screens captured, console clean, region switch and zone inspector confirmed

### Iteration 3 — exact models and parts

- Five exact models added — Corolla, Golf, Octavia, F-150, Civic — with generation, region strength and original SVG silhouettes
- Model selection now rewrites nine OEM part rows, offer identity and whole-car total; verified Golf switch in Chrome, console clean
- Source facts from owner brief; part numbers and prices marked as fixtures pending fitment source
- Generated car photos declined after image credits failed — $0 constraint, SVG silhouettes instead
- Commit 1 `06646bf mock(pitch): ship five screens`; iteration 3 lands as commit 2

### Iteration 4 — cache pipeline and Expo web app

- Cache-first pipeline added in `packages/core/` — content-addressed assets by SHA-256, query key by vehicle + OEM part + region, stale-while-revalidate queue, one job per query
- Image relevance scores make, model, generation and year in Commons titles; open licences only; asset family key collapses the same photo at two resolutions
- Proof — second Corolla query reused both photos with `fromCache: true`, assets stayed at 2, refs went 2 to 4, 260155 bytes saved, source fetches rose by 2 instead of 3
- Real CC photos added — five cars and eight part types, credited in `apps/web/assets/{cars,parts}/CREDITS.md`; no generated images, no image credit spend
- Expo SDK 58 app scaffolded in `apps/web/` with four routes — pitch, vehicle, parts, offers; real hero and part photography; no prices without credentials
- Gates — `npm test` 7/7, typecheck clean, lint clean, Chrome console clean across all four routes; screenshots in `docs/screens/2026-11-25-expo-web/`
- A parallel workstream added `packages/core/src/styles/eras.js` and a `styles:emit` CLI command; committed with its files intact

### Iteration 5 — actionable links, no invented prices

- Offers screen replaced the dead-end gap with real outbound links — the OEM number goes to eBay US/Amazon US or eBay DE/UK; price, stock and VAT stay at the seller
- Links are plain anchors from `expo-router` `Link`, so they work on web and native without a new dependency
- Verified in Chrome — US Corolla shows three correct hrefs including the Toyota catalogue link; EU Golf shows only the two eBay links; console clean
- Replaced a motorcycle brake-pad photo with a CC BY-SA 3.0 automotive pad set — all eight part photos reviewed as a montage
- `npm test` 15/15 pass, typecheck clean, lint clean

### Iteration 6 — transparency ships with the app

- Added `/about` with sources, privacy, terms and all 13 photo credits; reachable from the pitch screen
- Credits are generated from the two `CREDITS.md` files by `npm run credits:emit` — one fact, one home; the generated TS is a view
- Parsing covers Commons URLs with parentheses; 13 of 13 credits extracted, zero skipped rows
- Verified in Chrome — `/about` renders 17 outbound links, console clean
- `npm test` 17/17 pass, typecheck clean, lint clean

### Iteration 7 — static build, ready to host

- Web output switched from `server` to `static`; `npm run build:web` exports 7 HTML routes and all 13 bundled photos into `apps/web/dist`
- Per-route `generateMetadata()` puts real `<title>` tags in the exported HTML; `Stack.Title` alone did not
- Pitch copy rewritten to describe the build that exists — no claimed live prices, no claimed NHTSA call in the web surface
- Served `dist` from a plain static server and verified all five routes: correct titles, every image loads, console clean; screenshots in `docs/screens/2026-11-25-launch/`
- `DEPLOY.md` records the free-host settings, pre-launch gate and the facts to disclose; publishing still waits on the owner gate
- `npm test` 17/17, typecheck clean, lint clean, static export clean

### Iteration 8 — brand marks

- Replaced the default Expo icon, splash mark, favicon and Android adaptive layers with an original FI monogram in the app's paper and green palette
- Splash and Android background colours changed from Expo blue to the app's paper tone
- Verified — icon inspected visually, `expo doctor` 20/20 pass, static rebuild clean, all seven HTTP paths return 200
2026-11-27 — desktop sync: local work pushed to remote; tip verified against remote ref
