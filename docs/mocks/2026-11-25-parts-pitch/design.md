# 2026-11-25 — Pitch mock design record

Target: web app (owner chose Expo web first, native later). Light theme is the
base; dark not yet proved against it.

Question settled: what does the pitch flow look like. One direction, five
screens, clickable zones naming role / contents / invariant. The prototype
skill's default of three variants was dropped because the brief says simple
and focused.

Iteration 2 — visuals on every surface, US/EU switch with different rules and
sources, and access/searches as the product outside the US.

Iteration 3 — exact model shortlist with five cars, model-specific OEM part
rows, and totals that change with the selected model.

## Tokens

- Paper `#faf9f6`, surface `#fff`, ink `#1b1d1c`, muted `#6f736e`
- Hairline `#e2e3de`, strong line `#c9cbc4`
- State accent `#2f6b57` with wash `#eaf2ed`
- Sans system stack; monospace only for part numbers, VIN, counts, keys

## Principles

- McMaster-Carr supplies the density: 24px-ish rows, faceted rail, OEM number
  as the primary column, no hero imagery, no card shadows
- Scandinavian supplies the restraint: one accent used only for state, warm
  off-white paper, hairlines over borders, calm type, wide leading
- Neutral voice: nouns, values, two-word commands; no second person, no
  instruction, no apology, no exclamation
- The number is the hero — $1,284.60 total — not a gradient or a stat card
- Monospace is earned by part numbers and measurements, never used as decor

## Screens

1. Pitch — hero, entry, terms strip, flow, sources ledger with $0 costs
2. Vehicle — VIN path, selector path, decoded config, region adapters
3. Parts — facets, tabs, dense OEM table, honest completeness notice
4. Offers — part identity, sort, landed-cost table, proximity ruler
5. List — total, comparison, close action, share and sources

## Business encoded in the mock

- $0 data: NHTSA vPIC, eBay Browse, OpenStreetMap, Apify as fallback only
- Global: one part-number key with region adapters, US live then EU then JP
- Free: no account, no card, no trial clock — affiliate links fund the tier
- First user: one shared list in one car forum; concierge lookup by CLI;
  close when the owner buys through a link, not at signup

## Visual system (iteration 2)

- All marks are original inline SVG or CSS monograms — no copied trademark
  artwork, no scraped brand images, no external asset requests
- Car side-view on the hero carries four system callouts; every visual encodes
  information rather than decorating
- Part thumbnails in the OEM table use one icon per system
- System facets, flow steps, VIN decode, rules strip, seller rows, map and
  comparison bars all carry icons or marks
- Service lockups — NHTSA, eBay, OpenStreetMap, Apify, TecDoc, Auto Care
  ACES/PIES, shop, dealer — each use a distinct monogram mark plus the name
- Offers map is an SVG street grid with three seller pins and a scale bar
- List comparison uses two bars instead of a bare three-row table

## US and EU switch

- One click in the top bar, or `u` / `e` keys; 22 zones, region-specific blocks
  swap by `data-region` attribute
- US — NHTSA vPIC, eBay Browse, ACES/PIES, USD, miles, sales tax at checkout
- EU — EU VIN and type approval, eBay DE/EU, TecDoc, EUR with comma decimals,
  km, VAT included, GPSR responsible person, 14-day withdrawal, local language
- Both regions live in the mock; JP is marked later
- The same OEM part number appears in both; prices, units and law do not

## Commercial model

- Three free searches, then the product is access: alpha access pass, search
  credits, or affiliate links where available
- Outside the US, affiliate coverage is partial, so search credits are primary
- No signup wall and no card before value; the email list is the close moment

## Model catalog (iteration 3)

- Five exact models from the owner brief — Toyota Corolla (50M+ units, widest
  global fleet), Volkswagen Golf (Europe top spot), Škoda Octavia (MQB shared
  parts), Ford F-150 and Honda Civic (North America volume and aftermarket)
- Each model has a generation/trim line, region-strength note, a real CC photo,
  nine OEM part rows, offer identity and a whole-car total
- Selecting a model rewrites the part table, offer line and comparison numbers
  — it is not a label change
- Fleet and platform notes come from the brief. Two OEM numbers link to public
  OEM catalogues; the rest are unverified seeds. Prices stay unset until a
  seller API answers, so the mock says "pending seller API" on the screen.
- Generated photos failed on insufficient image credits. The $0 path is real
  Wikimedia Commons photos under CC BY-SA, credited in `assets/CREDITS.md`.
  The same fetch pipeline feeds the Expo app in `apps/web/`.

## Not done here

- No dark variant
- No real API calls, no persistence, no navigation outside the five screens
- No licensed fitment data — part numbers are fixtures
- No production code; delete this folder to undo
