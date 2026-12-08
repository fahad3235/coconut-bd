# TEST_RESULTS.md — coconut-bd

Run date: 2026-12-08. All results are real, from running the commands below.

## Unit tests

Command: `node tests/test.js`

Result: **19 unit checks run, 816 assertions, exit PASS** (0 failures).

Covered: i18n EN/BN key parity (120+ keys, all non-empty); VARIETIES 10
(tall 7 / dwarf 1 / BARI 2, unique ids, bilingual, verified details incl.
65–75 nuts, 1,200–1,300 g fruit, 370–390 g kernel, 55–60% oil, and no
invented yield for the seven germplasm populations); FACTS 6 (all verified
numbers incl. 400,392 / 398,000 / 459,000 / 250,000 / 31,000); nutrition
tables exact (meat 11 rows: 354 kcal, 33.49 g fat, 29.7 g saturated,
15.23 g carbs, 9.0 g fibre, 6.23 g sugars, 3.33 g protein, 356 mg
potassium, 1.5 mg manganese, 2.43 mg iron, 3.3 mg vitamin C; water 10
rows: 19 kcal, 0.72 g protein, 3.71 g carbs, 2.61 g sugars, 1.1 g fibre,
0.20 g fat, 250 mg potassium, 105 mg sodium, 24 mg calcium, 25 mg
magnesium); STAGES 5 (young daab → dry/copra); harvest months (daab 5–6,
matured 11–12); 6 Barishal districts with tonnes and hectares; production
figures; RECIPES 6 (quick 2 / longer 4, 4-serving base); QUIZ 8 (expected
answers [2,0,0,2,2,1,1,2], score 8/8 for all-correct); CHECKS 5 + BANDS 4
(all bands reachable, score validation); daabWater (1/4/24: 300/1,200/
7,200 ml typical, 200–500 ml per nut range); milkCalc (1/2/12: 380/760/
4,560 g kernel, water 1:1); oilCalc (0.5/10/100 kg: 0.3–0.33 / 6–6.5 /
60–65 kg); meatNutrition (1/2/12: 1,345/2,690/16,142 kcal); isValidDate
(leap years, 31 Feb and 31 Apr rejected); price notebook math
(per-dozen 60, per-coconut 5, summary totals); scaleRecipe 2/4/6/8;
filterVarieties / filterRecipes; bnDigits / fmtNum / fmt1;
validateImport (accept, reject wrong app, sanitise bad rows, export
round trip).

Repairs during testing (2, both in the test file, not the app): the
district-tonnes sum assertion was corrected — the six listed districts
sum to 89,072 t, not the DAE division total of 89,472 t (a 400 t source
figure gap, now documented in README Limitations); the quiz-fact backing
check was corrected to read the Pirojpur figure from PRODUCTION, not
FACTS; and the filterVarieties 'germplasm' expectation was corrected
from 2 to 9 (the origin field "BARI germplasm" is searchable).

## Smoke tests — desktop 1280×900

Command: `node tests/smoke.js 1280 900` (raw CDP over file://, headless_shell)

Result: **62 checks ok, 0 failures — SMOKE PASS**.

Verified: no console errors/exceptions; no failed requests; hero stats
400,392 / 26,320 / 15th / 65–75; hero badge "In season now — year-round";
6 fact cards carrying 400,392 / 398,000 / 15 of 84 and citing BBS Yearbook
2025; 10 variety cards (Deshi Narikel, Hathazari, BARI Narikel-2,
65–75 nuts); 5 maturity stages (Young daab → Dry / copra); 11 meat
nutrition rows (354 kcal / 356 mg potassium, USDA FDC 170169); 10 water
nutrition rows (19 kcal / 250 mg potassium, USDA FDC 170174); 6 Barishal
production rows (Pirojpur 29,004 t / 2,417 ha); 6 recipe cards (Chingri
Malai Curry, Narikeler Nadu) with the author home-cooking note; 6
growing-district chips; guide explains Cocos nucifera / drupe; harvest
note daab 5–6 months, matured 11–12 months; search 'hathazari' → 2,
tall filter → 7, dwarf filter → 1, bari filter → 2, all → 10, no-match
message for 'zzz'; checker all-worst → Over-mature, copra only, score
10 / 10; checker all-green → Daab, drink it now; empty checker prompts
to answer all 5; daab calc 4 nuts → 1,200 ml typical / 800–2,000 ml
range; daab calc 12 nuts → 3,600 ml / 2,400–6,000 ml; milk calc 2 nuts
→ 760 g kernel / 760 ml hot water / 760 ml milk; oil calc 10 kg copra
→ 6 kg / 6.5 kg oil; meat calc 2 nuts → 760 g / 2,690 kcal / 254.5 g
fat / 68.4 g fibre; price row added (Kawran Bazar, per dozen 60,
per coconut 5), summary total 120 / avg 60; invalid price row rejected
with message, still 1 row; quick filter → 2 recipes; scaler 8 servings
→ 16 large prawns in Malai Curry; quiz starts at Q1 (world rank),
correct answer shows fact (400,392 tonnes), advances to Q2; favourite
BARI Narikel-1 appears in My Narikel; note added; export JSON contains
coconut-bd + bari1; wrong-app import rejected; Bangla toggle translates
UI, Bengali digits in stats, Bangla variety name and hero badge; after
reload favourite, note and price row persist; zero non-file network
requests; no horizontal overflow at 1280px.

Screenshot: `tests/smoke-1280x900.png` (hand-verified: green theme,
hero stats and guide render cleanly, no layout breakage).

Repair during smoke testing (1): the recipe-scaler check selected the
first recipe card's list (Nadu), not Malai Curry's — the test selector
was fixed to `.recipe:nth-child(3) ul`; the app was not changed.

## Smoke tests — mobile 390×844

Command: `node tests/smoke.js 390 844`

Result: **62 checks ok, 0 failures — SMOKE PASS** (same 62 checks as
desktop, all passing at mobile width, no horizontal overflow).

Screenshot: `tests/smoke-390x844.png` (hand-verified: header, nav,
hero stats in 2 columns and guide render cleanly at 390px).

## Full quiz run (browser)

Command: `node /tmp/quiz-full.js` (one-off CDP script, not shipped)

Result: **QUIZ FULL PASS** — all 8 questions answered correctly in the
browser with the explanation shown after each answer; final score
8 / 8; best score persisted as 8 / 8; no console errors during the run.

## Hand-verified items

- Search, Tall/Dwarf/BARI filters, all four kitchen calculators, BN
  toggle (tagline, stats digits, variety names, hero badge), and the
  full quiz run were all exercised in the real page in headless Chrome
  (see smoke + quiz-full runs above).
- Screenshots at both widths were read and confirmed clean.
- Note: the six listed Barishal districts sum to 89,072 t against the
  DAE division total of 89,472 t — both figures are shown exactly as
  reported; the app does not compute a division total from the districts.
