# Coconut Guide Bangladesh — coconut-bd

A fully offline, bilingual (English / বাংলা) guide and kitchen companion
for the coconut (নারিকেল, Cocos nucifera) in Bangladesh. Learn the
varieties grown in Bangladesh, check maturity, work out daab water,
coconut milk, oil and nutrition, cook six home recipes, test yourself
with a quiz, and keep a notebook of the market prices you actually pay.
No internet needed — the app makes zero network requests and stores all
state in `localStorage` on the device.

## Problem

Coconut is grown in home gardens and coastal groves across Bangladesh,
yet most buyers only know "daab" and "jhuna": they do not know which of
the country's varieties they are buying, when a nut is best for drinking
or for cooking, how much water, milk or oil a nut holds, or what to cook
with it. Coconut area has been shrinking (46,960 ha in 2016–17 to
38,221 ha in 2022–23), while the government plans a big expansion to
250,000 ha by 2035. This app puts verified facts, a maturity checker,
four kitchen calculators, home recipes, and a personal price notebook in
one offline page.

## Features

1. **Guide** — What the coconut is (Cocos nucifera, palm family
   Arecaceae, a drupe with fibrous husk, hard shell, kernel and sweet
   water); 6 verified facts with sources; the main growing districts of
   Barishal division (Pirojpur, Bhola, Patuakhali, Barguna, Jhalakathi,
   Barishal); harvest timing (daab 5–6 months after flowering, matured
   fruit 11–12 months); production stats (BBS Yearbook 2025: ripe
   coconut 398,000 tonnes from 61,000 acres, green coconut 459,000
   tonnes from 54,000 acres; FAOSTAT 2024: 400,392 tonnes from 26,320
   ha, world rank 15 of 84; Barishal division 89,472 tonnes from
   7,411 ha); USDA nutrition tables for raw coconut meat (FDC 170169)
   and coconut water (FDC 170174) per 100 g; and maturity stages 1–5
   (young daab → daab → jhuna starting → jhuna → dry/copra) with husk,
   kernel, water and best use for each stage.
2. **Varieties** — 10 varieties and populations: BARI Narikel-1, BARI
   Narikel-2, Deshi Narikel, Rahmatpur Tall (Singhalese Tall), Rahmatpur
   Yellow Dwarf, Khairtala Tall, Hathazari Tall, Hathazari Red Tall
   (Bini/Shundhi Narikel), Jamalpur Tall, Ishurdi Tall. EN/BN search,
   type filter (Tall / Dwarf / BARI), favourites persisted. No numbers
   are invented for the germplasm populations — where no verified yield
   figure is published, only origin and type are given.
3. **Maturity Checker** — 5 checks (shake sound, husk colour, weight
   for size, kernel firmness, water sweetness/amount), each scored 0–2.
   Total 0–10 maps to 4 verdict bands: Daab (0–2, drink now), Almost
   jhuna (3–4), Jhuna (5–7, cook/oil), Over-mature (8–10, copra only).
   Each band shows a use suggestion.
4. **Kitchen** — (a) Daab-water calculator: 1–24 daab at a stated
   assumption of ~300 ml each (range 200–500 ml shown). (b) Coconut-milk
   calculator: 1–12 mature nuts at ~380 g kernel each (BARI Narikel-1
   kernel is 370–390 g) → kernel grams, hot water ml at 1:1, expected
   milk ≈ water volume (kitchen rule of thumb). (c) Oil-from-copra
   calculator: 0.5–100 kg copra → oil kg at 60–65% extraction (typical
   industry range). (d) Meat nutrition calculator: 1–12 mature nuts →
   kernel grams, energy, fat and fibre from USDA per-100-g values.
   (e) Price notebook: date + market + dozens + total ৳ → per-dozen
   and per-coconut prices, saved rows with totals and average per
   dozen. Prices are entered by the user only — no prices are
   pre-filled. Dates are validated against the real calendar (leap
   years included).
5. **Recipes** — 6 recipes, all labelled as the author's own home-cooking
   instructions: Narikeler Nadu, Narikel Chutney, Chingri Malai Curry,
   Narikel Puli Pitha, Daab Chingri, Narikel Bhat. 4-serving base with a
   2/4/6/8 scaler, Quick (< 30 min) / Longer filter, favourites
   persisted.
6. **Quiz** — 8 questions drawn only from the verified facts in this
   guide (FAOSTAT rank, BBS tonnage, top Barishal district, BARI
   nuts/palm, USDA nutrition, harvest months, DAE plan), shuffled
   options, explanation after each answer, persisted best score.
7. **My Narikel** — Favourite varieties and recipes, personal notes
   (add/delete), JSON export, strict import (rejects the wrong app,
   malformed JSON, unknown fields and bad rows), and typed-DELETE
   erase-all (type DELETE, no prompt()).
8. **Bilingual** — Full English / বাংলা toggle, persisted; Bengali
   digits in stats when in Bangla mode.

## Stack

- Pure static HTML + CSS + vanilla JavaScript. No frameworks, no build step.
- Zero network requests; all state in `localStorage`.
- Node.js (v18+) only for running the tests.

## Prerequisites

- Any modern browser (for the app).
- Node.js 18+ (for the tests only).

## Install / run

```sh
# open the app — no server needed
open index.html
# or serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000/
```

## Dev commands

```sh
node tests/test.js            # unit tests (pure logic)
node tests/smoke.js 1280 900  # headless-Chrome smoke test, desktop
node tests/smoke.js 390 844   # headless-Chrome smoke test, mobile
python3 prepare-push.py       # build ASCII-safe push chunks (does not push)
```

## Testing

See `TEST_RESULTS.md` for the real results. Unit tests cover variety
data integrity (10 varieties, required fields, types, no invented
yields), nutrition values (USDA meat and water tables exact),
production data (district tonnes, harvest months), all four kitchen
calculators (daab water range, milk kernel math, oil range, meat
nutrition), maturity scoring bands (all 4 bands reachable), price
notebook math (per-dozen/per-coconut/summary), recipe scaler (2/4/6/8),
date validation (leap year, 31 Feb rejected), JSON export/import
validation, and i18n key completeness (every EN key has a BN key).
Smoke tests drive the real page in headless Chrome: mounting, variety
search and filters, checker bands, all four calculators, price
add/reject/summary, recipe scaler, full quiz run (8/8), favourites/
notes/export/import, Bangla toggle, persistence across reload, zero
non-file network requests, and no horizontal overflow at 1280px and
390px.

## Deployment

Static files — host anywhere (GitHub Pages, Netlify, any static host).
Copy the whole folder; there is no build step and no server component.

## Limitations

- Figures are the latest verified figures available at build time (BBS
  Yearbook 2025, FAOSTAT 2024, DAE, BARI, USDA FoodData Central); they
  will go out of date.
- The kitchen calculators use stated assumptions, not measured facts:
  ~300 ml water per daab (real nuts vary about 200–500 ml), ~380 g
  kernel per mature nut (BARI Narikel-1 kernel is 370–390 g), and
  60–65% oil extraction from copra. Each assumption is labelled in the
  app.
- BARI Narikel-1's approval year is disputed: most BARI sources say
  1997, one BARI table lists 1996. The app notes the discrepancy.
- The six listed Barishal districts sum to 89,072 tonnes, while DAE
  reports the division total as 89,472 tonnes — both figures are shown
  exactly as reported; the 400-tonne gap is a source figure, not a
  calculation in the app.
- Prices are whatever the user types in — the app shows no market
  prices of its own.
- Data lives in the browser's `localStorage` — clearing browser data
  loses favourites, notes and prices. There is no account or sync.

## Status

Built 2026-12-08. Complete and tested (see TEST_RESULTS.md).

## Sources

- BBS Yearbook 2025 (2024–25): ripe coconut 61,000 acres (~24,686 ha),
  398,000 tonnes; green coconut (daab) 54,000 acres (~21,853 ha),
  459,000 tonnes. BBS counts ripe and green as separate crops.
- FAOSTAT 2024: Bangladesh 400,392 tonnes of coconuts in shell on
  26,320 ha; world rank 15 of 84; 0.6% of world output; yield
  15.2 t/ha.
- DAE via Deshkal News, May 2025: area fell from 46,960 ha (2016–17)
  to 38,221 ha (2022–23); output from 688,691 tonnes to 457,088
  tonnes.
- DAE 2025–2035 plan: 250,000 ha in 15 coastal districts; target
  20–25 billion nuts by 2035; cut edible-oil imports 20–30%.
- DAE, Barishal division 2024–25: 89,472 tonnes from 7,411 ha.
  Districts: Pirojpur 29,004 t (2,417 ha), Bhola 22,200 t (1,850 ha),
  Patuakhali 17,460 t (1,455 ha), Barguna 8,012 t (641 ha), Jhalakathi
  7,284 t (607 ha), Barishal 5,112 t (441 ha).
- BARI: BARI Narikel-1 (selected from local germplasm, Deshi Narikel;
  medium palm, fruits year-round, 65–75 nuts per mature palm, fruit
  1,200–1,300 g, kernel 370–390 g, oil 55–60%, tolerant of stem
  bleeding, approved 1997 — one BARI table lists 1996); BARI
  Narikel-2 (introduced from abroad, Malayan Tall; 65–75 nuts per
  palm, fruit 1.5–1.7 kg, kernel 10–12 mm thick, oil 50–55%,
  tolerates leaf spot, suits the south better).
- Bangladesh J. Agril. Res. 34(1) 2009: BARI germplasm populations —
  Rahmatpur Tall (Singhalese Tall), Rahmatpur Yellow Dwarf, Khairtala
  Tall, Hathazari Tall, Hathazari Red Tall (Bini/Shundhi Narikel),
  Jamalpur Tall, Ishurdi Tall.
- BARC Fertilizer Recommendation Guide 2024: yield goal about 80 nuts
  per tree per year for a tree over 20 years old; varieties BARI
  Narikel-1 and Narikel-2.
- BARI PBRG report: green coconut (daab) harvested 5–6 months after
  flowering; matured fruit after 11–12 months.
- USDA FAS: Bangladesh coconut oil production 31,000 tonnes
  (MY 2025/26); copra meal 17,000 tonnes.
- USDA FoodData Central: raw coconut meat (FDC 170169) per 100 g —
  354 kcal, 33.49 g fat (29.7 g saturated), 15.23 g carbs, 9.0 g
  fibre, 6.23 g sugars, 3.33 g protein, 356 mg potassium, 1.5 mg
  manganese, 2.43 mg iron, 3.3 mg vitamin C; 1 cup shredded = 80 g =
  283 kcal; 1 medium coconut meat = 397 g = 1,405 kcal. Coconut water
  (FDC 170174) per 100 g — 19 kcal, 0.72 g protein, 3.71 g carbs,
  2.61 g sugars, 1.1 g fibre, 0.20 g fat, 250 mg potassium, 105 mg
  sodium, 24 mg calcium, 25 mg magnesium. Packaged unsweetened
  coconut water (FDC 174831): 18 kcal, 165 mg potassium, 26 mg sodium
  per 100 g. Dried unsweetened coconut (FDC 170170) per 100 g —
  660 kcal, 64.53 g fat (57.2 g saturated), 23.65 g carbs, 16.3 g
  fibre.
- All six recipes are the author's own home-cooking instructions.
