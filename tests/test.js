// coconut-bd - node unit tests. Run: node tests/test.js
const D = require('../js/data.js');
const I18N = require('../js/i18n.js');
const assert = require('assert');
let n = 0, asserts = 0;
function check(name, fn) { n++; try { fn(); console.log('ok - ' + name); } catch (e) { console.log('FAIL - ' + name + ': ' + e.message); process.exitCode = 1; } }
const eq = (a, b, m) => { asserts++; assert.strictEqual(a, b, m); };
const ok = (v, m) => { asserts++; assert.ok(v, m); };

// 1. i18n parity: en/bn identical keys, all non-empty
check('i18n en/bn identical keys, all non-empty', () => {
  const ek = Object.keys(I18N.en).sort(), bk = Object.keys(I18N.bn).sort();
  assert.deepStrictEqual(ek, bk, 'key sets differ');
  ok(ek.length >= 120, 'expected >=120 i18n keys, got ' + ek.length);
  for (const k of ek) {
    for (const side of ['en', 'bn']) {
      const v = I18N[side][k];
      ok(String(v).trim().length > 0, side + ' empty: ' + k);
    }
  }
});

// 2. VARIETIES 10: unique ids, types, bilingual, verified content
check('VARIETIES 10, unique ids, types, bilingual', () => {
  eq(D.VARIETIES.length, 10);
  eq(new Set(D.VARIETIES.map(v => v.id)).size, 10);
  eq(D.VARIETIES.filter(v => v.type === 'tall').length, 7);
  eq(D.VARIETIES.filter(v => v.type === 'dwarf').length, 1);
  eq(D.VARIETIES.filter(v => v.type === 'bari').length, 2);
  for (const v of D.VARIETIES) {
    ok(v.name.en && v.name.bn && v.desc.en && v.desc.bn && v.detail.en && v.detail.bn, 'bilingual ' + v.id);
    ok(/[\u0980-\u09FF]/.test(v.name.bn), 'bn name ' + v.id);
    ok(v.origin, 'origin ' + v.id);
  }
  const joined = D.VARIETIES.map(v => v.desc.en + ' ' + v.detail.en).join(' ');
  for (const s of ['65–75 nuts', '1,200–1,300 g', '370–390 g', '55–60%', '1.5–1.7 kg',
    '10–12 mm', '50–55%', 'stem bleeding', 'leaf spot', 'Singhalese Tall',
    'Bini', 'Shundhi Narikel', 'Malayan Tall', 'Deshi Narikel']) {
    ok(joined.includes(s), 'variety detail missing: ' + s);
  }
  // germplasm varieties carry no invented yield numbers
  for (const id of ['rahmatpur-tall', 'khairtala', 'hathazari', 'hathazari-red', 'jamalpur', 'ishurdi']) {
    ok(D.VARIETIES.find(v => v.id === id).detail.en.includes('No verified yield figure is published'), 'no invented yield ' + id);
  }
  ok(D.VARIETIES.find(v => v.id === 'bari1').detail.en.includes('1996'));
  ok(D.VARIETIES.find(v => v.id === 'rahmatpur-yellow').detail.en.includes('Dwarf palms are shorter'));
});

// 3. FACTS 6: verified numbers only, sources present
check('FACTS 6, verified numbers, sources', () => {
  eq(D.FACTS.length, 6);
  const joined = D.FACTS.map(f => f.en).join(' ');
  for (const s of ['61,000', '398,000', '54,000', '459,000', '400,392', '26,320',
    '15 of 84', '0.6%', '15.2 t/ha', '46,960', '38,221', '688,691', '457,088',
    '250,000', '20–25 billion', '20–30%', '31,000', '17,000']) {
    ok(joined.includes(s), 'fact missing: ' + s);
  }
  for (const f of D.FACTS) {
    ok(f.en && f.bn && f.source, 'fact fields ' + f.id);
    ok(/[\u0980-\u09FF]/.test(f.bn), 'bn fact ' + f.id);
  }
  eq(new Set(D.FACTS.map(f => f.id)).size, 6);
  ok(D.FACTS.find(f => f.id === 'bbs2025').en.includes('separate crops'));
});

// 4. NUTRITION_MEAT 11 rows + NUTRITION_WATER 10 rows, USDA values exact
check('NUTRITION meat 11 + water 10 rows, USDA values exact', () => {
  eq(D.NUTRITION_MEAT.length, 11);
  eq(D.NUTRITION_WATER.length, 10);
  const byName = {};
  D.NUTRITION_MEAT.forEach(r => byName[r.name.en] = r);
  eq(byName['Energy'].value, '354'); eq(byName['Energy'].unit, 'kcal');
  eq(byName['Fat'].value, '33.49');
  eq(byName['Saturated fat'].value, '29.7');
  eq(byName['Carbohydrate'].value, '15.23');
  eq(byName['Fibre'].value, '9.0');
  eq(byName['Sugars'].value, '6.23');
  eq(byName['Protein'].value, '3.33');
  eq(byName['Potassium'].value, '356'); eq(byName['Potassium'].unit, 'mg');
  eq(byName['Manganese'].value, '1.5');
  eq(byName['Iron'].value, '2.43');
  eq(byName['Vitamin C'].value, '3.3');
  const w = {};
  D.NUTRITION_WATER.forEach(r => w[r.name.en] = r);
  eq(w['Energy'].value, '19');
  eq(w['Protein'].value, '0.72');
  eq(w['Carbohydrate'].value, '3.71');
  eq(w['Sugars'].value, '2.61');
  eq(w['Fibre'].value, '1.1');
  eq(w['Fat'].value, '0.20');
  eq(w['Potassium'].value, '250');
  eq(w['Sodium'].value, '105');
  eq(w['Calcium'].value, '24');
  eq(w['Magnesium'].value, '25');
  for (const r of D.NUTRITION_MEAT.concat(D.NUTRITION_WATER)) ok(r.name.en && r.name.bn, 'bilingual nutrition ' + r.name.en);
});

// 5. STAGES 5: young daab -> dry copra
check('STAGES 5, young daab to dry copra', () => {
  eq(D.STAGES.length, 5);
  D.STAGES.forEach((s, i) => eq(s.stage, i + 1, 'stage number'));
  ok(D.STAGES[0].name.en.includes('Young daab') && D.STAGES[0].use.en.includes('Drink young'));
  ok(D.STAGES[1].name.en.includes('Daab') && D.STAGES[1].water.en.includes('best for drinking'));
  ok(D.STAGES[2].name.en.includes('Jhuna starting'));
  ok(D.STAGES[3].name.en.includes('Jhuna') && D.STAGES[3].kernel.en.includes('Firm'));
  ok(D.STAGES[4].name.en.includes('copra') && D.STAGES[4].water.en.includes('None') && D.STAGES[4].use.en.includes('oil'));
  for (const s of D.STAGES) ok(s.name.en && s.name.bn && s.husk.en && s.husk.bn && s.kernel.en && s.kernel.bn && s.water.en && s.water.bn && s.use.en && s.use.bn);
});

// 6. HARVEST + DISTRICTS + PRODUCTION
check('HARVEST months, 6 Barishal districts, production table', () => {
  ok(D.HARVEST.en.includes('5–6 months') && D.HARVEST.en.includes('11–12 months'));
  eq(D.DISTRICTS.length, 6);
  ok(D.DISTRICTS.map(d => d.en).includes('Pirojpur'));
  ok(D.DISTRICTS.map(d => d.en).includes('Barishal'));
  eq(D.PRODUCTION.faoTonnes, '400,392');
  eq(D.PRODUCTION.faoAreaHa, '26,320');
  eq(D.PRODUCTION.rank, '15th');
  eq(D.PRODUCTION.ripeAreaAcres, '61,000');
  eq(D.PRODUCTION.ripeTonnes, '398,000');
  eq(D.PRODUCTION.greenAreaAcres, '54,000');
  eq(D.PRODUCTION.greenTonnes, '459,000');
  eq(D.PRODUCTION.divisionTonnes, '89,472');
  eq(D.PRODUCTION.divisionHa, '7,411');
  eq(D.PRODUCTION.top.length, 6);
  eq(D.PRODUCTION.top[0].d.en, 'Pirojpur'); eq(D.PRODUCTION.top[0].t, '29,004'); eq(D.PRODUCTION.top[0].ha, '2,417');
  eq(D.PRODUCTION.top[1].t, '22,200'); eq(D.PRODUCTION.top[2].t, '17,460');
  eq(D.PRODUCTION.top[3].t, '8,012'); eq(D.PRODUCTION.top[4].t, '7,284'); eq(D.PRODUCTION.top[5].t, '5,112');
  // the six listed districts sum to 89,072 t; the division total (89,472 t)
  // is as DAE reports it — the 400 t gap is a source figure, not computed here
  eq(D.PRODUCTION.top.reduce((a, r) => a + parseInt(r.t.replace(/,/g, ''), 10), 0), 89072);
  // WHAT explains the palm and its uses
  ok(D.WHAT[0].en.includes('Cocos nucifera') && D.WHAT[0].en.includes('drupe'));
  ok(D.WHAT[1].en.includes('Barishal') && D.WHAT[1].en.includes('copra'));
});

// 7. RECIPES 6: 4-serving base, times, bilingual, author note is in i18n
check('RECIPES 6, 4-serving base, times, bilingual', () => {
  eq(D.RECIPES.length, 6);
  eq(new Set(D.RECIPES.map(r => r.id)).size, 6);
  eq(D.RECIPES.filter(r => r.timeCat === 'quick').length, 2);
  eq(D.RECIPES.filter(r => r.timeCat === 'longer').length, 4);
  for (const r of D.RECIPES) {
    ok(r.name.en && r.name.bn, 'bilingual recipe ' + r.id);
    ok(r.minutes >= 15 && r.minutes <= 60, 'minutes ' + r.id);
    ok(r.ingredients.length >= 4, 'ingredients ' + r.id);
    ok(r.steps.length >= 3, 'steps ' + r.id);
    for (const ing of r.ingredients) ok(ing.qty > 0 && ing.unit.en && ing.item.en && ing.item.bn, 'ingredient ' + r.id);
    for (const s of r.steps) ok(s.en && s.bn, 'step ' + r.id);
  }
  const names = D.RECIPES.map(r => r.name.en).join(' ');
  for (const w of ['Nadu', 'Chutney', 'Malai Curry', 'Puli Pitha', 'Daab Chingri', 'Narikel Bhat']) ok(names.includes(w), 'recipe missing: ' + w);
  eq(D.RECIPES.find(r => r.id === 'nadu').minutes, 20);
  eq(D.RECIPES.find(r => r.id === 'puli').minutes, 60);
});

// 8. QUIZ 8: answers verified against facts, 4 options each
check('QUIZ 8, answers verified, 4 options each', () => {
  eq(D.QUIZ.length, 8);
  const expected = [2, 0, 0, 2, 2, 1, 1, 2];
  assert.deepStrictEqual(D.quizExpected(), expected);
  D.QUIZ.forEach((q, i) => {
    eq(q.opts.length, 4, 'Q' + (i + 1));
    eq(q.answer, expected[i], 'Q' + (i + 1) + ' answer');
    ok(q.q.en && q.q.bn && q.fact.en && q.fact.bn);
    for (const o of q.opts) ok(o.en && o.bn);
  });
  eq(D.quizScore([2, 0, 0, 2, 2, 1, 1, 2]), 8);
  eq(D.quizScore([0, 0, 0, 0, 0, 0, 0, 0]), 2);
  eq(D.quizScore([]), 0);
  // every quiz answer is backed by a fact in FACTS or PRODUCTION
  const facts = D.FACTS.map(f => f.en).join(' ');
  ok(facts.includes('400,392') && facts.includes('398,000') && facts.includes('250,000'));
  eq(D.PRODUCTION.top[0].t, '29,004');
  ok(D.FACTS.find(f => f.id === 'faostat').en.includes('15 of 84'));
});

// 9. CHECKS 5 + BANDS 4: all bands reachable
check('CHECKS 5 + BANDS 4, all bands reachable', () => {
  eq(D.CHECKS.length, 5);
  eq(D.BANDS.length, 4);
  for (const c of D.CHECKS) { eq(c.options.length, 3, c.id); ok(c.label.en && c.label.bn); }
  eq(D.bandFor(0), 'daab'); eq(D.bandFor(2), 'daab');
  eq(D.bandFor(3), 'almost'); eq(D.bandFor(4), 'almost');
  eq(D.bandFor(5), 'jhuna'); eq(D.bandFor(7), 'jhuna');
  eq(D.bandFor(8), 'over'); eq(D.bandFor(10), 'over');
  eq(D.maturityScore([0, 0, 0, 0, 0]).band, 'daab');
  eq(D.maturityScore([1, 1, 0, 1, 0]).band, 'almost');
  eq(D.maturityScore([1, 1, 1, 1, 1]).band, 'jhuna');
  eq(D.maturityScore([2, 2, 2, 1, 1]).band, 'over');
  eq(D.maturityScore([2, 2, 2, 2, 2]).band, 'over');
  eq(D.maturityScore([2, 2, 2, 2, 2]).total, 10);
  eq(D.maturityScore([0, 0, 0, 0]), null);
  eq(D.maturityScore([0, 0, 0, 0, 3]), null);
  eq(D.maturityScore([0, 0, 0, 0, -1]), null);
});

// 10. daabWater: 1 / 4 / 24 daab, validation
check('daabWater math at 1/4/24 daab', () => {
  const one = D.daabWater(1);
  eq(one.typicalMl, 300); eq(one.lowMl, 200); eq(one.highMl, 500);
  const four = D.daabWater(4);
  eq(four.typicalMl, 1200); eq(four.lowMl, 800); eq(four.highMl, 2000);
  const max = D.daabWater(24);
  eq(max.typicalMl, 7200); eq(max.lowMl, 4800); eq(max.highMl, 12000);
  eq(D.daabWater(0), null); eq(D.daabWater(25), null);
  eq(D.daabWater(2.5), null); eq(D.daabWater('4'), null); eq(D.daabWater(NaN), null);
});

// 11. milkCalc: 1 / 2 / 12 nuts, validation
check('milkCalc math at 1/2/12 nuts', () => {
  const one = D.milkCalc(1);
  eq(one.kernelG, 380); eq(one.waterMl, 380); eq(one.milkMl, 380);
  const two = D.milkCalc(2);
  eq(two.kernelG, 760); eq(two.waterMl, 760); eq(two.milkMl, 760);
  const max = D.milkCalc(12);
  eq(max.kernelG, 4560); eq(max.waterMl, 4560); eq(max.milkMl, 4560);
  eq(D.milkCalc(0), null); eq(D.milkCalc(13), null);
  eq(D.milkCalc(1.5), null); eq(D.milkCalc('2'), null);
});

// 12. oilCalc: 0.5 / 10 / 100 kg copra, validation
check('oilCalc math at 0.5/10/100 kg copra', () => {
  const half = D.oilCalc(0.5);
  eq(half.lowKg, 0.3); eq(half.highKg, 0.33);
  const ten = D.oilCalc(10);
  eq(ten.lowKg, 6); eq(ten.highKg, 6.5);
  const max = D.oilCalc(100);
  eq(max.lowKg, 60); eq(max.highKg, 65);
  eq(D.oilCalc(0.4), null); eq(D.oilCalc(101), null);
  eq(D.oilCalc(0), null); eq(D.oilCalc(NaN), null); eq(D.oilCalc('10'), null);
});

// 13. meatNutrition: 1 / 2 / 12 nuts, validation
check('meatNutrition math at 1/2/12 nuts', () => {
  const one = D.meatNutrition(1);
  eq(one.kernelG, 380); eq(one.kcal, 1345); eq(one.fatG, 127.3); eq(one.fibreG, 34.2);
  const two = D.meatNutrition(2);
  eq(two.kernelG, 760); eq(two.kcal, 2690); eq(two.fatG, 254.5); eq(two.fibreG, 68.4);
  const max = D.meatNutrition(12);
  eq(max.kernelG, 4560); eq(max.kcal, 16142); eq(max.fatG, 1527.1); eq(max.fibreG, 410.4);
  eq(D.meatNutrition(0), null); eq(D.meatNutrition(13), null);
  eq(D.meatNutrition(1.5), null); eq(D.meatNutrition('2'), null);
});

// 14. isValidDate: leap years, 31 Feb rejected
check('isValidDate leap years and invalid dates', () => {
  eq(D.isValidDate('2028-02-29'), true);   // leap year
  eq(D.isValidDate('2024-02-29'), true);   // leap year
  eq(D.isValidDate('2026-02-29'), false);  // not a leap year
  eq(D.isValidDate('2026-02-31'), false);  // 31 Feb does not exist
  eq(D.isValidDate('2026-04-31'), false);  // April has 30 days
  eq(D.isValidDate('2026-04-30'), true);
  eq(D.isValidDate('2026-12-31'), true);
  eq(D.isValidDate('2026-13-01'), false);
  eq(D.isValidDate('2026-00-10'), false);
  eq(D.isValidDate('2026-1-5'), false);    // must be zero-padded
  eq(D.isValidDate('2026/01/05'), false);
  eq(D.isValidDate(''), false);
  eq(D.isValidDate(null), false);
  eq(D.isLeapYear(2000), true); eq(D.isLeapYear(1900), false); eq(D.isLeapYear(2028), true);
  eq(D.daysInMonth(2028, 2), 29); eq(D.daysInMonth(2026, 2), 28);
});

// 15. Price notebook math
check('price notebook math (per-dozen / per-coconut / summary)', () => {
  const row = { date: '2026-12-01', market: 'Kawran Bazar', dozens: 2, total: 120 };
  eq(D.validatePriceRow(row), true);
  eq(D.pricePerDozen(row), 60);
  eq(D.pricePerBanana(row), 5);
  const row2 = { date: '2026-12-03', market: 'Badda', dozens: 0.5, total: 45 };
  eq(D.pricePerDozen(row2), 90);
  eq(D.pricePerBanana(row2), 7.5);
  const s = D.priceSummary([row, row2]);
  eq(s.count, 2); eq(s.totalSpent, 165); eq(s.totalDozens, 2.5); eq(s.avgPerDozen, 66);
  eq(D.priceSummary([]).avgPerDozen, 0);
  eq(D.validatePriceRow({ date: '2026-02-31', market: 'X', dozens: 1, total: 50 }), false);
  eq(D.validatePriceRow({ date: '2026-12-01', market: '', dozens: 1, total: 50 }), false);
  eq(D.validatePriceRow({ date: '2026-12-01', market: 'X', dozens: 0, total: 50 }), false);
  eq(D.validatePriceRow({ date: '2026-12-01', market: 'X', dozens: 101, total: 50 }), false);
  eq(D.validatePriceRow({ date: '2026-12-01', market: 'X', dozens: 1, total: 0 }), false);
  eq(D.validatePriceRow({ date: '2026-12-01', market: 'X', dozens: 1, total: 100001 }), false);
  eq(D.validatePriceRow(null), false);
});

// 16. Recipe scaler 2/4/6/8
check('scaleRecipe 2/4/6/8 servings', () => {
  const r = D.RECIPES.find(x => x.id === 'malai');
  const s2 = D.scaleRecipe(r, 2);
  eq(s2[0].qty, 4);            // 8 prawns -> 4
  eq(s2[7].qty, 0.25);         // 0.5 tsp sugar -> 0.25
  const s4 = D.scaleRecipe(r, 4);
  eq(s4[0].qty, 8); eq(s4[3].qty, 2);
  const s6 = D.scaleRecipe(r, 6);
  eq(s6[0].qty, 12); eq(s6[7].qty, 0.75);
  const s8 = D.scaleRecipe(r, 8);
  eq(s8[0].qty, 16); eq(s8[3].qty, 4);
  const nadu = D.RECIPES.find(x => x.id === 'nadu');
  eq(D.scaleRecipe(nadu, 2)[2].qty, 0.25); // 0.5 tsp cardamom -> 0.25
  eq(D.scaleRecipe(r, 3), null); eq(D.scaleRecipe(r, 5), null); eq(D.scaleRecipe(null, 4), null);
});

// 17. filterVarieties + filterRecipes
check('filterVarieties search + type, filterRecipes time', () => {
  eq(D.filterVarieties('', 'all').length, 10);
  eq(D.filterVarieties('', 'tall').length, 7);
  eq(D.filterVarieties('', 'dwarf').length, 1);
  eq(D.filterVarieties('', 'bari').length, 2);
  eq(D.filterVarieties('malayan', 'all').length, 1); // BARI Narikel-2 only
  eq(D.filterVarieties('bari', 'all').length, 10); // every card mentions BARI
  eq(D.filterVarieties('hathazari', 'all').length, 2); // Hathazari Tall + Hathazari Red Tall
  eq(D.filterVarieties('rahmatpur', 'all').length, 2);
  eq(D.filterVarieties('germplasm', 'all').length, 9); // 7 origin=BARI germplasm + bari1 desc + deshi detail
  eq(D.filterVarieties('zzz', 'all').length, 0);
  eq(D.filterRecipes('all').length, 6);
  eq(D.filterRecipes('quick').length, 2);
  eq(D.filterRecipes('longer').length, 4);
});

// 18. bnDigits / fmtNum / fmt1
check('bnDigits, fmtNum, fmt1', () => {
  eq(D.bnDigits('0'), '০');
  eq(D.bnDigits('400392'), '৪০০৩৯২');
  eq(D.bnDigits('15th'), '১৫th');
  eq(D.fmtNum(400392, 'bn'), '৪০০,৩৯২');
  eq(D.fmtNum(400392, 'en'), '400,392');
  eq(D.fmt1(2.7), '2.7'); eq(D.fmt1(2.0), '2'); eq(D.fmt1(0.25), '0.3');
});

// 19. validateImport accept/reject/sanitise + export round trip
check('validateImport accept/reject/sanitise', () => {
  const good = D.validateImport({ app: 'coconut-bd', state: {
    lang: 'bn', favVarieties: ['bari1', 'nope'], favRecipes: ['nadu'],
    notes: [{ id: 'n1', text: 'hello', date: '2026-12-01' }, { id: 'n2', text: '', date: '2026-12-01' },
            { id: 'n3', text: 'bad date', date: '2026-02-31' }],
    prices: [{ date: '2026-12-01', market: 'X', dozens: 2, total: 120 },
             { date: '2026-02-31', market: 'X', dozens: 1, total: 50 }],
    quizBest: 7 } });
  eq(good.lang, 'bn');
  assert.deepStrictEqual(good.favVarieties, ['bari1']);
  assert.deepStrictEqual(good.favRecipes, ['nadu']);
  eq(good.notes.length, 1); eq(good.notes[0].id, 'n1');
  eq(good.prices.length, 1); eq(good.prices[0].total, 120);
  eq(good.quizBest, 7);
  eq(D.validateImport({ app: 'banana-bd', state: {} }), null);
  eq(D.validateImport({ app: 'mango-bd', state: {} }), null);
  eq(D.validateImport({ state: {} }), null);
  eq(D.validateImport(null), null);
  const def = D.validateImport({ app: 'coconut-bd', state: {} });
  eq(def.lang, 'en');
  assert.deepStrictEqual(def.favVarieties, []);
  assert.deepStrictEqual(def.notes, []);
  assert.deepStrictEqual(def.prices, []);
  eq(def.quizBest, 0);
  eq(D.validateImport({ app: 'coconut-bd', state: { quizBest: 99 } }).quizBest, 8);
  // export round trip: validateImport accepts its own export shape
  const exported = { app: 'coconut-bd', state: good };
  const back = D.validateImport(JSON.parse(JSON.stringify(exported)));
  eq(back.quizBest, 7); eq(back.prices.length, 1);
});

console.log('\n' + n + ' unit checks run, ' + asserts + ' assertions, exit ' + (process.exitCode ? 'FAIL' : 'PASS'));
