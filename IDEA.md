# IDEA.md

First prompt:
```
Let's use Expo for a full web, cross-platform application and figure out where we get the data... the idea goes very simple you insert an exact car model - it will show you factory parts and then like the cheapest car parts for the entire car from your proximity. Let's make it mcmaster-carr style and have the ~/Desktop/constrained-todo style of an application and scandinavian design skill. Respond in one sentence how do you understand the idea.

Then in next sentence tell me which APIs and such we need: I think we might need Apify, or similar like services what do you recommend?

Tech-stack: monorepo, then use hono api (open api swagger) keep it simple or like yeah... so like if expo web stops working this will definitely be a purely "online-based" idea so yeah... expo for cross-platform, or if we can make it nice flutter, or like yeah... the key part is like honestly the backend service part ....

So u could literally build it as a CLI first you .... let's build the CLI first backend super-easy application you insert any car model... and it will give you the factory parts that goes with the car... I think this should all be public information right... think about the copyright and then we'll search like cheapest, or closest like place for marketplace and such... we're optimizing and making the car market more efficient....

Or like I don't know... like it's - about we need to understand the car quoting, or car parts... always frame it like a question and then the structured bullet text i guess...
``

Response:
```
You want a car-parts matcher: type an exact model, get the factory parts that fit it, then see the cheapest and nearest places to buy each one — built CLI-first over one small backend, later as an Expo web/native catalog in a McMaster-Carr, Scandinavian-clean style.
For APIs I'd start with NHTSA vPIC to decode the car, TecDoc or the Auto Care Association's ACES/PIES dataset for the authoritative parts-and-fitment catalog, eBay Browse for live prices, OpenStreetMap Overpass or Google Places for nearby sellers, and Apify only as a fallback actor for sources with no official API (Craigslist, Facebook Marketplace) — useful, but not the foundation.
What is actually public, and where is the copyright line?
- VIN decode and specs — NHTSA vPIC at vpic.nhtsa.dot.gov/api, free, no key, plain facts
- Part numbers and fitment — facts, not copyrightable, but the compiled catalog (TecDoc, ACES/PIES) is licensed data you pay for and cannot republish wholesale
- Prices — facts scraped or fetched from listings
- Logos, brand marks, catalog photos — trademark and copyright, so store text plus links, not scraped images
- Sites with no API — Terms-of-Service and contract risk rather than copyright, still a block risk, so Apify stays a fallback not a base
What makes the factory lookup hard?
- Fitment is the load-bearing problem — a part fits years, trims and engines, not just a model name
- VIN decode gives the exact config; model-only lookup is fuzzy and wrong more often than you'd like
- Authoritative fitment data is paid — TecDoc or ACES/PIES
- The free path is thin — OEM parts portals, NHTSA, scattered Kaggle datasets
- Start with a hand-curated fitment set for 2–3 popular models to prove the loop, then license the real catalog
What do we build first, and what does it look like?
- packages/core — decode → parts → prices → rank, called by both CLI and API
- packages/cli — a thin printer over core, the first real surface
- packages/api — Hono plus @hono/zod-openapi for typed routes and auto Swagger
- apps/web — Expo web and native from one codebase, McMaster-Carr density with Scandinavian restraint, no native-only modules so web stays stable
- pnpm workspaces plus Turborepo for the monorepo
How do we rank cheapest and closest?
- Cross-reference the OEM number to aftermarket equivalents — where TecDoc or ACES/PIES earns its cost
- Price each equivalent — eBay Browse first, local shops via Overpass or Places, marketplace long tail via Apify
- Landed cost = price + shipping, with distance as a filter
- Whole-car cheapest = sum across the full part list, so catalog completeness is the licensing bottleneck
- Cache prices — they move, and one CLI run should not hammer every seller
What is the first move?
- Recommend — CLI plus core plus NHTSA vPIC on 2–3 demo cars, add eBay Browse prices, defer licensing and Apify until the loop runs green
- Alternative — license TecDoc or ACES/PIES on day one for correct data, then build the CLI on top
```

Request 2:
```
Okay make this idea a globally working one... free trials - I want to put in 0$ into this idea... and how we can close the first user... I guess how should we do the business plan and such... so yeah let's go straight into the user interface mockup like imagine this was the product pitch... full interactive breakdowns of each screens in the digital shell keep it simple and focused.
```

Response:
```
Rung 2 — one process skill (prototype) plus one domain skill (frontend-design) for a five-screen interactive web mock
What does $0 and global actually mean?
- $0 data — NHTSA vPIC, eBay Browse, OpenStreetMap stay free; Apify runs on demand; TecDoc and ACES/PIES wait for revenue
- $0 compute — Hono on Cloudflare Workers free tier, CLI runs local, Expo EAS free tier; no card before value
- Global — one OEM part-number key with region adapters; US live, EU next, JP later; prices stay local
- Free tier — no account, no card, no trial clock; affiliate links fund it, so payment happens only at purchase
How does the first user close?
- One owner, one car, one part — find a post in a model-specific forum, run the CLI lookup by hand, send the ranked list
- Close moment — they buy through an affiliate link, not at signup; the link is the conversion
- Repeat — one shared list per forum post; no ads, no funnel, no paid acquisition
- Mock proof — screen 05 carries the email action with "no account, no card" and the no-paid-acquisition footnote
What did we build?
- docs/mocks/2026-11-25-parts-pitch/mock.html — five screens, clickable zones, 1–5 screen keys, i zone toggle
- docs/mocks/2026-11-25-parts-pitch/shot.png — captured at 1440×900 from Chrome
- docs/mocks/2026-11-25-parts-pitch/design.md — tokens, principles, business decisions
- JOURNAL.md — dated entry; observed workspace held only IDEA.md, proposed packages/core, packages/cli, packages/api, apps/web, docs/mocks/
- Verified — clicking part-table zone filled the inspector with role, contents and invariant; console clean, no errors
Which surface next?
- Recommend — approve the direction against shot.png, then fold screen 03 into the first Expo web route with fixture parts
- Alternative — build the CLI over packages/core with NHTSA vPIC first and keep the mock as the pitch artifact
````
