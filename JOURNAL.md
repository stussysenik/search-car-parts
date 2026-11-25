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
