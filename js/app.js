// coconut-bd - app logic (browser only).
// All user-visible strings come from I18N / COCONUT_DATA (data.js, i18n.js).
(function () {
  'use strict';
  var KEY = 'coconut-bd';
  var DEFAULTS = { lang: 'en', favVarieties: [], favRecipes: [],
    notes: [], prices: [], quizBest: 0 };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULTS));
      var v = validateImport(JSON.parse(raw));
      if (!v) return JSON.parse(JSON.stringify(DEFAULTS));
      return v;
    } catch (e) { return JSON.parse(JSON.stringify(DEFAULTS)); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ app: KEY, state: state })); } catch (e) {}
  }
  var state = load();
  function t(k) { return I18N[state.lang][k]; }
  function L(obj) { return obj[state.lang]; }
  function el(id) { return document.getElementById(id); }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fmtDate(iso) {
    if (state.lang === 'bn') return bnDigits(iso.split('-').reverse().join('/'));
    var p = iso.split('-');
    return p[2] + '/' + p[1] + '/' + p[0];
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  // ---------- static chrome ----------
  var NAV = [['guide', 'navGuide'], ['varieties', 'navVarieties'], ['checker', 'navChecker'],
    ['kitchen', 'navKitchen'], ['recipes', 'navRecipes'], ['quiz', 'navQuiz'], ['mynarikel', 'navMyNarikel']];
  function renderNav() {
    el('main-nav').innerHTML = NAV.map(function (n) {
      return '<a href="#' + n[0] + '">' + t(n[1]) + '</a>';
    }).join('');
  }
  function renderChrome() {
    el('app-title').textContent = t('appTitle');
    document.title = t('appTitle') + ' - Narikel Guide';
    el('tagline').textContent = t('tagline');
    el('lang-label').textContent = t('langLabel');
    el('lang-en').classList.toggle('on', state.lang === 'en');
    el('lang-bn').classList.toggle('on', state.lang === 'bn');
    renderNav();
    el('hero-badge').textContent = t('heroBadge');
    var stats = [
      { n: 400392, label: 'stat1' }, { n: 26320, label: 'stat2' },
      { s: '15th', label: 'stat3' }, { s: '65–75', label: 'stat4' }
    ];
    el('stats').innerHTML = stats.map(function (s) {
      var num;
      if (s.s !== undefined) {
        if (s.s === '15th') num = state.lang === 'bn' ? bnDigits('15') + 'th' : '15th';
        else num = state.lang === 'bn' ? bnDigits('65') + '–' + bnDigits('75') : '65–75';
      } else num = fmtNum(s.n, state.lang);
      return '<div class="stat"><strong>' + num + '</strong><span>' + t(s.label) + '</span></div>';
    }).join('');
    el('stats-note').textContent = t('statsNote');
    el('footer-note').textContent = t('footerNote');
  }

  // ---------- Guide ----------
  function renderGuide() {
    el('guide-title').textContent = t('guideTitle');
    el('guide-sub').textContent = t('guideSub');
    el('what-title').textContent = t('whatTitle');
    el('guide-what').innerHTML = WHAT.map(function (p) { return '<p>' + L(p) + '</p>'; }).join('');
    el('facts-title').textContent = t('factsTitle');
    el('facts-sub').textContent = t('factsSub');
    el('fact-grid').innerHTML = FACTS.map(function (f) {
      return '<div class="fact"><p>' + L(f) + '</p><p class="src">' + t('sourceLabel') + ': ' + f.source + '</p></div>';
    }).join('');
    el('regions-title').textContent = t('regionsTitle');
    el('regions').innerHTML = DISTRICTS.map(function (d) { return '<span class="chip">' + L(d) + '</span>'; }).join('');
    el('harvest-title').textContent = t('harvestTitle');
    el('harvest-note').textContent = L(HARVEST);
    el('production-title').textContent = t('productionTitle');
    el('production-sub').textContent = t('productionSub');
    el('th-district').textContent = t('districtCol');
    el('th-tonnes').textContent = t('tonnesCol');
    el('th-ha').textContent = t('haCol');
    el('production-body').innerHTML = PRODUCTION.top.map(function (r) {
      return '<tr><td>' + L(r.d) + '</td><td>' + fmtNum(parseInt(r.t.replace(/,/g, ''), 10), state.lang) + '</td><td>' + fmtNum(parseInt(r.ha.replace(/,/g, ''), 10), state.lang) + '</td></tr>';
    }).join('');
    el('production-note').textContent = t('productionNote');
    el('nutrition-meat-title').textContent = t('nutritionMeatTitle');
    el('nutrition-meat-note').textContent = t('nutritionMeatNote');
    el('th-nutrient-meat').textContent = t('nutrientCol');
    el('th-per100-meat').textContent = t('per100Col');
    el('nutrition-meat-body').innerHTML = NUTRITION_MEAT.map(function (n) {
      return '<tr><td>' + L(n.name) + '</td><td>' + (state.lang === 'bn' ? bnDigits(n.value) : n.value) + ' ' + n.unit + '</td></tr>';
    }).join('');
    el('nutrition-water-title').textContent = t('nutritionWaterTitle');
    el('nutrition-water-note').textContent = t('nutritionWaterNote');
    el('th-nutrient-water').textContent = t('nutrientCol');
    el('th-per100-water').textContent = t('per100Col');
    el('nutrition-water-body').innerHTML = NUTRITION_WATER.map(function (n) {
      return '<tr><td>' + L(n.name) + '</td><td>' + (state.lang === 'bn' ? bnDigits(n.value) : n.value) + ' ' + n.unit + '</td></tr>';
    }).join('');
    el('nutrition-pack-note').textContent = t('nutritionPackNote');
    el('maturity-title').textContent = t('maturityTitle');
    el('maturity-sub').textContent = t('maturitySub');
    el('th-stage').textContent = t('stageCol');
    el('th-husk').textContent = t('huskCol');
    el('th-kernel').textContent = t('kernelCol');
    el('th-water').textContent = t('waterCol');
    el('th-use').textContent = t('useCol');
    el('maturity-body').innerHTML = STAGES.map(function (s) {
      return '<tr><td><strong>' + (state.lang === 'bn' ? bnDigits(String(s.stage)) : s.stage) + '. ' + L(s.name) + '</strong></td><td>' + L(s.husk) + '</td><td>' + L(s.kernel) + '</td><td>' + L(s.water) + '</td><td>' + L(s.use) + '</td></tr>';
    }).join('');
  }

  // ---------- Varieties ----------
  var varFilter = 'all';
  function typeLabel(type) {
    return type === 'tall' ? t('typeTall') : type === 'dwarf' ? t('typeDwarf') : t('typeBari');
  }
  function renderVarieties() {
    el('var-title').textContent = t('varTitle');
    el('var-sub').textContent = t('varSub');
    el('var-search').placeholder = t('varSearchPh');
    el('var-filters').innerHTML = ['all', 'tall', 'dwarf', 'bari'].map(function (f) {
      var label = f === 'all' ? t('varFilterAll') : f === 'tall' ? t('varFilterTall') : f === 'dwarf' ? t('varFilterDwarf') : t('varFilterBari');
      return '<button type="button" class="filter-btn' + (varFilter === f ? ' on' : '') + '" data-filter="' + f + '">' + label + '</button>';
    }).join('');
    Array.prototype.forEach.call(el('var-filters').querySelectorAll('.filter-btn'), function (b) {
      b.addEventListener('click', function () { varFilter = b.getAttribute('data-filter'); renderVarieties(); });
    });
    var q = el('var-search').value || '';
    var list = filterVarieties(q, varFilter);
    el('variety-grid').innerHTML = list.map(function (v) {
      var fav = state.favVarieties.indexOf(v.id) !== -1;
      return '<div class="variety"><div class="variety-head"><div><span class="tag-pill">' + typeLabel(v.type) + '</span><h4>' + L(v.name) + '</h4></div>' +
        '<button type="button" class="star' + (fav ? ' on' : '') + '" data-var="' + v.id + '" title="' + (fav ? t('favRemove') : t('favAdd')) + '" aria-label="' + (fav ? t('favRemove') : t('favAdd')) + '">' + (fav ? '★' : '☆') + '</button></div>' +
        '<p>' + L(v.desc) + '</p><p><strong>' + t('originLabel') + ':</strong> ' + v.origin + '</p>' +
        '<p>' + L(v.detail) + '</p></div>';
    }).join('');
    el('var-nomatch').hidden = list.length > 0;
    el('var-nomatch').textContent = t('varNoMatch');
    el('bari-note').textContent = t('bariNote');
    Array.prototype.forEach.call(el('variety-grid').querySelectorAll('.star'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-var');
        var i = state.favVarieties.indexOf(id);
        if (i === -1) state.favVarieties.push(id); else state.favVarieties.splice(i, 1);
        save(); renderVarieties(); renderMyNarikel();
      });
    });
  }

  // ---------- Maturity checker ----------
  var checkSel = [null, null, null, null, null];
  function renderChecker() {
    el('check-title').textContent = t('checkTitle');
    el('check-sub').textContent = t('checkSub');
    el('check-btn').textContent = t('checkBtn');
    el('check-reset').textContent = t('checkReset');
    el('checker-checks').innerHTML = CHECKS.map(function (c, ci) {
      var opts = c.options.map(function (o, oi) {
        var on = checkSel[ci] === oi;
        return '<label class="check-opt"><input type="radio" name="check-' + c.id + '" data-ci="' + ci + '" data-oi="' + oi + '"' + (on ? ' checked' : '') + '><span>' + L(o) + '</span></label>';
      }).join('');
      return '<p class="check-label">' + (state.lang === 'bn' ? bnDigits(String(ci + 1)) : ci + 1) + '. ' + L(c.label) + '</p><div class="check-row">' + opts + '</div>';
    }).join('');
    Array.prototype.forEach.call(el('checker-checks').querySelectorAll('input'), function (inp) {
      inp.addEventListener('change', function () {
        checkSel[parseInt(inp.getAttribute('data-ci'), 10)] = parseInt(inp.getAttribute('data-oi'), 10);
      });
    });
  }
  function doCheck() {
    var box = el('check-result');
    if (checkSel.indexOf(null) !== -1) {
      box.hidden = false; box.className = 'result daab';
      box.innerHTML = '<p>' + t('checkPick') + '</p>';
      return;
    }
    var r = maturityScore(checkSel);
    var band = BANDS.filter(function (b) { return b.id === r.band; })[0];
    box.hidden = false; box.className = 'result ' + r.band;
    box.innerHTML = '<h3>' + L(band.title) + '</h3>' +
      '<p>' + t('checkScore') + ': ' + (state.lang === 'bn' ? bnDigits(String(r.total)) : r.total) + ' / ' + (state.lang === 'bn' ? bnDigits('10') : '10') + '</p>' +
      '<p>' + L(band.text) + '</p>' +
      '<p><strong>' + t('checkUse') + ':</strong> ' + L(band.use) + '</p>';
  }
  function resetCheck() {
    checkSel = [null, null, null, null, null];
    renderChecker();
    el('check-result').hidden = true;
  }

  // ---------- Kitchen ----------
  function calcBox(v, l) {
    return '<div class="calc-box"><strong>' + v + '</strong><span>' + l + '</span></div>';
  }
  function renderDaab() {
    el('daab-title').textContent = t('daabTitle');
    el('daab-label').textContent = t('daabLabel');
    el('daab-assumption').textContent = t('daabAssumption');
    var n = parseInt(el('daab-count').value, 10);
    var r = daabWater(n);
    if (!r) {
      el('daab-results').innerHTML = '<p class="muted">' + t('calcInvalid') + ' 1–24</p>';
      return;
    }
    var range = fmtNum(r.lowMl, state.lang) + '–' + fmtNum(r.highMl, state.lang) + ' ml';
    el('daab-results').innerHTML = calcBox(fmtNum(r.typicalMl, state.lang) + ' ml', t('daabTypical')) +
      calcBox(range, t('daabRange'));
  }
  function renderMilk() {
    el('milk-title').textContent = t('milkTitle');
    el('milk-label').textContent = t('milkLabel');
    el('milk-assumption').textContent = t('milkAssumption');
    var n = parseInt(el('milk-count').value, 10);
    var r = milkCalc(n);
    if (!r) {
      el('milk-results').innerHTML = '<p class="muted">' + t('calcInvalid') + ' 1–12</p>';
      return;
    }
    el('milk-results').innerHTML = calcBox(fmtNum(r.kernelG, state.lang) + ' g', t('milkKernel')) +
      calcBox(fmtNum(r.waterMl, state.lang) + ' ml', t('milkWater')) +
      calcBox(fmtNum(r.milkMl, state.lang) + ' ml', t('milkExpected'));
  }
  function renderOil() {
    el('oil-title').textContent = t('oilTitle');
    el('oil-label').textContent = t('oilLabel');
    el('oil-assumption').textContent = t('oilAssumption');
    var kg = parseFloat(el('oil-kg').value);
    var r = oilCalc(kg);
    if (!r) {
      el('oil-results').innerHTML = '<p class="muted">' + t('calcInvalid') + ' 0.5–100 kg</p>';
      return;
    }
    el('oil-results').innerHTML = calcBox(fmt1(r.lowKg) + ' kg', t('oilLow')) +
      calcBox(fmt1(r.highKg) + ' kg', t('oilHigh'));
  }
  function renderMeat() {
    el('meat-title').textContent = t('meatTitle');
    el('meat-label').textContent = t('meatLabel');
    el('meat-assumption').textContent = t('meatAssumption');
    var n = parseInt(el('meat-count').value, 10);
    var r = meatNutrition(n);
    if (!r) {
      el('meat-results').innerHTML = '<p class="muted">' + t('calcInvalid') + ' 1–12</p>';
      return;
    }
    el('meat-results').innerHTML = calcBox(fmtNum(r.kernelG, state.lang) + ' g', t('meatKernel')) +
      calcBox(fmtNum(r.kcal, state.lang), t('meatKcal')) +
      calcBox(fmt1(r.fatG) + ' g', t('meatFat')) +
      calcBox(fmt1(r.fibreG) + ' g', t('meatFibre'));
  }
  function renderPrices() {
    el('price-title').textContent = t('priceTitle');
    el('price-sub').textContent = t('priceSub');
    el('price-date-label').textContent = t('priceDate');
    el('price-market-label').textContent = t('priceMarket');
    el('price-market').placeholder = t('priceMarketPh');
    el('price-dozens-label').textContent = t('priceDozens');
    el('price-total-label').textContent = t('priceTotal');
    el('price-add').textContent = t('priceAdd');
    el('th-pdate').textContent = t('priceDate');
    el('th-pmarket').textContent = t('priceMarket');
    el('th-pdozens').textContent = t('priceDozens');
    el('th-ptotal').textContent = t('priceTotal');
    el('th-pperdozen').textContent = t('pricePerDozen');
    el('th-ppernut').textContent = t('pricePerBanana');
    el('price-empty').hidden = state.prices.length > 0;
    el('price-empty').textContent = t('priceEmpty');
    el('price-body').innerHTML = state.prices.map(function (p, i) {
      return '<tr><td>' + fmtDate(p.date) + '</td><td>' + esc(p.market) + '</td>' +
        '<td>' + (state.lang === 'bn' ? bnDigits(fmt1(p.dozens)) : fmt1(p.dozens)) + '</td>' +
        '<td>' + fmtNum(Math.round(p.total * 100) / 100, state.lang) + '</td>' +
        '<td>' + fmtNum(Math.round(pricePerDozen(p) * 100) / 100, state.lang) + '</td>' +
        '<td>' + fmtNum(Math.round(pricePerBanana(p) * 100) / 100, state.lang) + '</td>' +
        '<td><button type="button" class="del-btn" data-price="' + i + '">' + t('priceDelete') + '</button></td></tr>';
    }).join('');
    var s = priceSummary(state.prices);
    if (s.count === 0) { el('price-summary').innerHTML = ''; }
    else {
      el('price-summary').innerHTML =
        '<div class="calc-box"><strong>' + fmtNum(s.totalSpent, state.lang) + '</strong><span>' + t('priceTotalSpent') + ' (৳)</span></div>' +
        '<div class="calc-box"><strong>' + (state.lang === 'bn' ? bnDigits(fmt1(s.totalDozens)) : fmt1(s.totalDozens)) + '</strong><span>' + t('priceTotalDozens') + '</span></div>' +
        '<div class="calc-box"><strong>' + fmtNum(s.avgPerDozen, state.lang) + '</strong><span>' + t('priceAvgDozen') + ' (৳)</span></div>';
    }
    Array.prototype.forEach.call(el('price-body').querySelectorAll('.del-btn'), function (b) {
      b.addEventListener('click', function () {
        state.prices.splice(parseInt(b.getAttribute('data-price'), 10), 1);
        save(); renderPrices();
      });
    });
  }
  function addPrice() {
    var row = {
      date: el('price-date').value,
      market: el('price-market').value.trim(),
      dozens: parseFloat(el('price-dozens').value),
      total: parseFloat(el('price-total').value)
    };
    if (!validatePriceRow(row)) {
      el('price-invalid').hidden = false;
      el('price-invalid').textContent = t('priceInvalid');
      return;
    }
    el('price-invalid').hidden = true;
    state.prices.push(row);
    save();
    el('price-market').value = '';
    el('price-dozens').value = '';
    el('price-total').value = '';
    renderPrices();
  }
  function renderKitchen() {
    el('kit-title').textContent = t('kitTitle');
    el('kit-sub').textContent = t('kitSub');
    renderDaab(); renderMilk(); renderOil(); renderMeat();
    renderPrices();
  }

  // ---------- Recipes ----------
  var recFilter = 'all';
  function renderRecipes() {
    el('rec-title').textContent = t('recTitle');
    el('rec-sub').textContent = t('recSub');
    el('rec-filters').innerHTML = ['all', 'quick', 'longer'].map(function (f) {
      var label = f === 'all' ? t('recFilterAll') : f === 'quick' ? t('recFilterQuick') : t('recFilterLonger');
      return '<button type="button" class="filter-btn' + (recFilter === f ? ' on' : '') + '" data-filter="' + f + '">' + label + '</button>';
    }).join('');
    Array.prototype.forEach.call(el('rec-filters').querySelectorAll('.filter-btn'), function (b) {
      b.addEventListener('click', function () { recFilter = b.getAttribute('data-filter'); renderRecipes(); });
    });
    el('rec-servings-label').textContent = t('recServings');
    var servings = parseInt(el('rec-servings').value, 10);
    var list = filterRecipes(recFilter);
    el('recipe-grid').innerHTML = list.map(function (r) {
      var fav = state.favRecipes.indexOf(r.id) !== -1;
      var ings = scaleRecipe(r, servings).map(function (ing) {
        return '<li>' + (state.lang === 'bn' ? bnDigits(fmt1(ing.qty)) : fmt1(ing.qty)) + ' ' + L(ing.unit) + ' ' + L(ing.item) + '</li>';
      }).join('');
      var steps = r.steps.map(function (s, i) {
        return '<li>' + (state.lang === 'bn' ? bnDigits(String(i + 1)) : i + 1) + '. ' + L(s) + '</li>';
      }).join('');
      return '<div class="recipe"><div class="recipe-head"><div><span class="tag-pill">' + t('recTime') + ': ' + (state.lang === 'bn' ? bnDigits(String(r.minutes)) : r.minutes) + ' ' + t('recMinutes') + '</span><h4>' + L(r.name) + '</h4></div>' +
        '<button type="button" class="star' + (fav ? ' on' : '') + '" data-rec="' + r.id + '" title="' + (fav ? t('favRemove') : t('favAdd')) + '" aria-label="' + (fav ? t('favRemove') : t('favAdd')) + '">' + (fav ? '★' : '☆') + '</button></div>' +
        '<p class="muted small">' + t('recAuthorNote') + '</p>' +
        '<p><strong>' + t('recIngredients') + ' (' + (state.lang === 'bn' ? bnDigits(String(servings)) : servings) + ' ' + t('recServings') + '):</strong></p><ul>' + ings + '</ul>' +
        '<p><strong>' + t('recSteps') + ':</strong></p><ol>' + steps + '</ol></div>';
    }).join('');
    el('rec-nomatch').hidden = list.length > 0;
    el('rec-nomatch').textContent = t('recNoMatch');
    Array.prototype.forEach.call(el('recipe-grid').querySelectorAll('.star'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-rec');
        var i = state.favRecipes.indexOf(id);
        if (i === -1) state.favRecipes.push(id); else state.favRecipes.splice(i, 1);
        save(); renderRecipes(); renderMyNarikel();
      });
    });
  }

  // ---------- Quiz (shuffled options) ----------
  var quiz = { i: 0, qs: [], started: false };
  function renderQuizHead() {
    el('quiz-title').textContent = t('quizTitle');
    el('quiz-sub').textContent = t('quizSub');
    el('quiz-best-label').textContent = t('quizBest') + ':';
    el('quiz-best').textContent = (state.lang === 'bn' ? bnDigits(String(state.quizBest)) : state.quizBest) + ' / ' + (state.lang === 'bn' ? bnDigits('8') : '8');
    el('quiz-start').textContent = t('quizStart');
    el('quiz-next').textContent = t('quizNext');
    el('quiz-restart').textContent = t('quizRestart');
  }
  function quizShow() {
    var item = quiz.qs[quiz.i];
    var q = item.q;
    el('quiz-q').textContent = t('quizQof') + ' ' + (state.lang === 'bn' ? bnDigits(String(quiz.i + 1)) : quiz.i + 1) + ' ' + t('quizOf') + ' ' + (state.lang === 'bn' ? bnDigits('8') : '8') + ': ' + L(q.q);
    el('quiz-opts').innerHTML = item.order.map(function (oi) {
      return '<button type="button" class="quiz-opt" data-idx="' + oi + '">' + L(q.opts[oi]) + '</button>';
    }).join('');
    el('quiz-fb').hidden = true;
    el('quiz-next').hidden = true;
    el('quiz-next').textContent = quiz.i === QUIZ.length - 1 ? t('quizSeeResult') : t('quizNext');
    Array.prototype.forEach.call(el('quiz-opts').querySelectorAll('.quiz-opt'), function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-idx'), 10);
        item.answer = idx;
        Array.prototype.forEach.call(el('quiz-opts').querySelectorAll('.quiz-opt'), function (x) { x.disabled = true; });
        var correct = idx === q.answer;
        b.classList.add(correct ? 'correct' : 'wrong');
        if (!correct) {
          Array.prototype.forEach.call(el('quiz-opts').querySelectorAll('.quiz-opt'), function (x) {
            if (parseInt(x.getAttribute('data-idx'), 10) === q.answer) x.classList.add('correct');
          });
        }
        var fb = el('quiz-fb');
        fb.hidden = false;
        fb.textContent = (correct ? t('quizCorrect') : t('quizWrong')) + ' ' + L(q.fact);
        el('quiz-next').hidden = false;
      });
    });
  }
  function quizStart() {
    quiz = { i: 0, qs: QUIZ.map(function (q) { return { q: q, order: shuffle([0, 1, 2, 3]), answer: null }; }), started: true };
    el('quiz-start').hidden = true;
    el('quiz-result').hidden = true;
    el('quiz-body').hidden = false;
    quizShow();
  }
  function quizNext() {
    if (quiz.i < QUIZ.length - 1) { quiz.i++; quizShow(); return; }
    var score = quizScore(quiz.qs.map(function (x) { return x.answer; }));
    if (score > state.quizBest) { state.quizBest = score; save(); }
    el('quiz-body').hidden = true;
    el('quiz-result').hidden = false;
    el('quiz-score-line').textContent = t('quizScore') + ': ' + (state.lang === 'bn' ? bnDigits(String(score)) : score) + ' / ' + (state.lang === 'bn' ? bnDigits('8') : '8');
    el('quiz-best').textContent = (state.lang === 'bn' ? bnDigits(String(state.quizBest)) : state.quizBest) + ' / ' + (state.lang === 'bn' ? bnDigits('8') : '8');
  }

  // ---------- My Narikel ----------
  function renderMyNarikel() {
    el('my-title').textContent = t('myTitle');
    el('my-sub').textContent = t('mySub');
    el('my-fav-var-title').textContent = t('myFavVar');
    el('my-fav-rec-title').textContent = t('myFavRec');
    var favVars = VARIETIES.filter(function (v) { return state.favVarieties.indexOf(v.id) !== -1; });
    var favRecs = RECIPES.filter(function (r) { return state.favRecipes.indexOf(r.id) !== -1; });
    el('my-fav-var').innerHTML = favVars.map(function (v) { return '<span class="chip">' + L(v.name) + '</span>'; }).join('');
    el('my-fav-rec').innerHTML = favRecs.map(function (r) { return '<span class="chip">' + L(r.name) + '</span>'; }).join('');
    el('my-empty-favs').hidden = favVars.length + favRecs.length > 0;
    el('my-empty-favs').textContent = t('myEmptyFavs');
    el('my-notes-title').textContent = t('myNotesTitle');
    el('my-note-input').placeholder = t('myNotePh');
    el('my-note-add').textContent = t('myNoteAdd');
    el('my-notes').innerHTML = state.notes.map(function (nt, i) {
      return '<div class="note-row"><div><span>' + esc(nt.text) + '</span><span class="ndate">' + fmtDate(nt.date) + '</span></div>' +
        '<button type="button" class="del-btn" data-note="' + i + '">' + t('myNoteDelete') + '</button></div>';
    }).join('');
    el('my-notes-empty').hidden = state.notes.length > 0;
    el('my-notes-empty').textContent = t('myNotesEmpty');
    Array.prototype.forEach.call(el('my-notes').querySelectorAll('.del-btn'), function (b) {
      b.addEventListener('click', function () {
        state.notes.splice(parseInt(b.getAttribute('data-note'), 10), 1);
        save(); renderMyNarikel();
      });
    });
    el('my-data-title').textContent = t('myDataTitle');
    el('my-export').textContent = t('myExport');
    el('my-import').textContent = t('myImport');
    el('my-import-box').placeholder = t('myImportPh');
    el('my-erase').textContent = t('myErase');
    el('my-erase-label').textContent = t('myEraseLabel');
    el('my-erase-input').placeholder = t('myErasePh');
  }
  function addNote() {
    var v = el('my-note-input').value.trim();
    if (!v) { el('my-note-input').focus(); return; }
    state.notes.push({ id: 'n' + Date.now(), text: v.slice(0, 500), date: todayISO() });
    save();
    el('my-note-input').value = '';
    renderMyNarikel();
  }
  function doExport() {
    el('my-export-box').hidden = false;
    el('my-export-box').value = JSON.stringify({ app: KEY, state: state }, null, 2);
    el('my-exported').hidden = false;
    el('my-exported').textContent = t('myExported');
  }
  function doImport() {
    var raw = el('my-import-box').value.trim();
    var ok = false;
    try {
      var v = validateImport(JSON.parse(raw));
      if (v) { state = v; save(); ok = true; }
    } catch (e) { ok = false; }
    el('my-import-ok').hidden = !ok;
    el('my-import-bad').hidden = ok;
    if (ok) {
      el('my-import-ok').textContent = t('myImportOk');
      el('my-import-box').value = '';
      renderAll();
    } else {
      el('my-import-bad').textContent = t('myImportBad');
    }
  }
  function doErase() {
    if (el('my-erase-input').value.trim() !== 'DELETE') { el('my-erase-input').focus(); return; }
    state = JSON.parse(JSON.stringify(DEFAULTS));
    save();
    el('my-erase-input').value = '';
    el('my-erased').hidden = false;
    el('my-erased').textContent = t('myErased');
    renderAll();
  }

  function renderAll() {
    renderChrome(); renderGuide(); renderVarieties(); renderChecker();
    renderKitchen(); renderRecipes(); renderQuizHead(); renderMyNarikel();
  }

  el('lang-en').addEventListener('click', function () { state.lang = 'en'; save(); renderAll(); });
  el('lang-bn').addEventListener('click', function () { state.lang = 'bn'; save(); renderAll(); });
  el('var-search').addEventListener('input', renderVarieties);
  el('check-btn').addEventListener('click', doCheck);
  el('check-reset').addEventListener('click', resetCheck);
  el('daab-count').addEventListener('input', renderDaab);
  el('milk-count').addEventListener('input', renderMilk);
  el('oil-kg').addEventListener('input', renderOil);
  el('meat-count').addEventListener('input', renderMeat);
  el('price-add').addEventListener('click', addPrice);
  el('rec-servings').addEventListener('change', renderRecipes);
  el('quiz-start').addEventListener('click', quizStart);
  el('quiz-next').addEventListener('click', quizNext);
  el('quiz-restart').addEventListener('click', quizStart);
  el('my-note-add').addEventListener('click', addNote);
  el('my-export').addEventListener('click', doExport);
  el('my-import').addEventListener('click', doImport);
  el('my-erase').addEventListener('click', doErase);

  renderAll();
})();
