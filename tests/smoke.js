// coconut-bd smoke test - raw CDP over file:// (headless_shell).
// Usage: node tests/smoke.js [width] [height]
// Writes tests/smoke-<WxH>.png and prints PASS/FAIL lines + console errors.
const { execFile } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const W = parseInt(process.argv[2] || '1280', 10);
const H = parseInt(process.argv[3] || '900', 10);
const CHROME = process.env.CHROME || '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1187/chrome-linux/headless_shell';
const PAGE = 'file:///home/hatch/workspace/muse-project-factory/builds/coconut-bd/index.html';
const PORT = 9465 + (W === 390 ? 1 : 0);

function get(p) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: PORT, path: p }, r => {
      let d = ''; r.on('data', c => d += c); r.on('end', () => res(d));
    }).on('error', rej);
  });
}
function wsConnect(url) {
  const crypto = require('crypto');
  const net = require('net');
  const u = new URL(url);
  const key = crypto.randomBytes(16).toString('base64');
  return new Promise((resolve, reject) => {
    const sock = net.connect(u.port, u.hostname, () => {
      sock.write(`GET ${u.pathname} HTTP/1.1\r\nHost: ${u.host}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: ${key}\r\nSec-WebSocket-Version: 13\r\n\r\n`);
    });
    let buf = Buffer.alloc(0), hs = false, id = 0;
    const pending = new Map();
    const events = [];
    function send(method, params) {
      return new Promise((res2, rej2) => {
        const mid = ++id;
        pending.set(mid, { res: res2, rej: rej2 });
        const payload = Buffer.from(JSON.stringify({ id: mid, method, params: params || {} }));
        const mask = crypto.randomBytes(4);
        let header;
        if (payload.length < 126) header = Buffer.from([0x81, 0x80 | payload.length]);
        else if (payload.length < 65536) { header = Buffer.alloc(4); header[0] = 0x81; header[1] = 0xFE; header.writeUInt16BE(payload.length, 2); }
        else { header = Buffer.alloc(10); header[0] = 0x81; header[1] = 0xFF; header.writeBigUInt64BE(BigInt(payload.length), 2); }
        const masked = Buffer.from(payload);
        for (let i = 0; i < masked.length; i++) masked[i] ^= mask[i % 4];
        sock.write(Buffer.concat([header, mask, masked]));
      });
    }
    function parseFrames() {
      while (true) {
        if (buf.length < 2) return;
        const fin = buf[0] & 0x80, op = buf[0] & 0x0f;
        let len = buf[1] & 0x7f, off = 2;
        if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
        else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
        if (buf.length < off + len) return;
        const payload = buf.slice(off, off + len);
        buf = buf.slice(off + len);
        if (op === 1) {
          try {
            const msg = JSON.parse(payload.toString());
            if (msg.id && pending.has(msg.id)) { pending.get(msg.id).res(msg); pending.delete(msg.id); }
            else if (msg.method) events.push(msg);
          } catch (e) { /* ignore */ }
        }
      }
    }
    sock.on('data', d => {
      buf = Buffer.concat([buf, d]);
      if (!hs) {
        const idx = buf.indexOf('\r\n\r\n');
        if (idx === -1) return;
        buf = buf.slice(idx + 4); hs = true;
        resolve({ send, events, close: () => sock.destroy() });
      } else parseFrames();
    });
    sock.on('error', reject);
  });
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const chrome = execFile(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-gpu',
    `--remote-debugging-port=${PORT}`, '--window-size=' + W + ',' + H, 'about:blank'
  ], () => {});
  let fails = 0;
  const fail = m => { fails++; console.log('FAIL - ' + m); };
  const ok = m => console.log('ok - ' + m);
  try {
    let targets = null;
    for (let i = 0; i < 30; i++) { await sleep(500); try { targets = JSON.parse(await get('/json')); break; } catch (e) {} }
    if (!targets) throw new Error('chrome did not start');
    const page = targets.find(t => t.type === 'page');
    const ws = await wsConnect(page.webSocketDebuggerUrl);
    await ws.send('Page.enable');
    await ws.send('Runtime.enable');
    await ws.send('Log.enable');
    await ws.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W <= 500 });
    await ws.send('Page.navigate', { url: PAGE });
    await sleep(2500);

    const evalJs = async expr => {
      const r = await ws.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
      if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description || r.result.exceptionDetails.text));
      return r.result && r.result.result ? r.result.result.value : undefined;
    };

    // 1. No console errors / failed requests
    const errs = ws.events.filter(e => (e.method === 'Log.entryAdded' && e.params.entry.level === 'error') ||
      (e.method === 'Runtime.exceptionThrown'));
    if (errs.length) fail('console errors: ' + JSON.stringify(errs.slice(0, 3)));
    else ok('no console errors / exceptions');
    const failedReq = ws.events.filter(e => e.method === 'Network.loadingFailed' || (e.method === 'Log.entryAdded' && /Failed to load resource/.test(e.params.entry.text || '')));
    if (failedReq.length) fail('failed requests: ' + JSON.stringify(failedReq.slice(0, 2)));
    else ok('no failed requests');

    // 2. App mounted: hero stats 400,392/26,320/15th/65-75; 6 facts, 10 varieties,
    //    5 maturity rows, 11 meat + 10 water nutrition rows, 6 recipes, 6 districts
    const stats = await evalJs(`[...document.querySelectorAll('#stats .stat strong')].map(e=>e.textContent).join(',')`);
    if (stats !== '400,392,26,320,15th,65–75') fail('hero stats should be 400,392,26,320,15th,65–75, got ' + stats);
    else ok('hero stats 400,392/26,320/15th/65–75');
    const badge = await evalJs(`document.getElementById('hero-badge').textContent`);
    if (!/year-round/.test(badge)) fail('hero badge should say year-round, got ' + badge); else ok('hero badge: in season now - year-round');
    const facts = await evalJs(`document.querySelectorAll('#fact-grid .fact').length`);
    if (facts !== 6) fail('expected 6 fact cards, got ' + facts); else ok('6 fact cards rendered');
    const ftext = await evalJs(`document.getElementById('fact-grid').textContent`);
    if (!/400,392/.test(ftext) || !/398,000/.test(ftext) || !/15 of 84/.test(ftext)) fail('fact cards should carry 400,392 / 398,000 / 15 of 84'); else ok('fact cards carry verified numbers 400,392 / 398,000 / 15 of 84');
    if (!/BBS Yearbook 2025/.test(ftext)) fail('facts should cite BBS Yearbook 2025'); else ok('facts cite BBS Yearbook 2025');
    const vars = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (vars !== 10) fail('expected 10 variety cards, got ' + vars); else ok('10 variety cards rendered');
    const vtext = await evalJs(`document.getElementById('variety-grid').textContent`);
    if (!/Deshi Narikel/.test(vtext) || !/Hathazari/.test(vtext) || !/BARI Narikel-2/.test(vtext)) fail('varieties should include Deshi Narikel, Hathazari, BARI Narikel-2'); else ok('varieties include Deshi Narikel, Hathazari, BARI Narikel-2');
    if (!/65–75 nuts/.test(vtext)) fail('varieties should mention 65–75 nuts'); else ok('varieties mention 65–75 nuts per palm');
    const stages = await evalJs(`document.querySelectorAll('#maturity-body tr').length`);
    if (stages !== 5) fail('expected 5 maturity rows, got ' + stages); else ok('5 maturity stages rendered');
    const stageText = await evalJs(`document.getElementById('maturity-body').textContent`);
    if (!/Young daab/.test(stageText) || !/Dry \/ copra/.test(stageText)) fail('maturity stages should run Young daab to Dry / copra'); else ok('maturity stages run Young daab to Dry / copra');
    const nut = await evalJs(`document.querySelectorAll('#nutrition-meat-body tr').length`);
    if (nut !== 11) fail('expected 11 meat nutrition rows, got ' + nut); else ok('11 meat nutrition rows rendered');
    const nutText = await evalJs(`document.getElementById('nutrition-meat-body').textContent`);
    if (!/356 mg/.test(nutText) || !/354 kcal/.test(nutText)) fail('meat nutrition should show 354 kcal and 356 mg potassium'); else ok('meat nutrition shows 354 kcal / 356 mg potassium (USDA FDC 170169)');
    const wnut = await evalJs(`document.querySelectorAll('#nutrition-water-body tr').length`);
    if (wnut !== 10) fail('expected 10 water nutrition rows, got ' + wnut); else ok('10 water nutrition rows rendered');
    const wnutText = await evalJs(`document.getElementById('nutrition-water-body').textContent`);
    if (!/250 mg/.test(wnutText) || !/19 kcal/.test(wnutText)) fail('water nutrition should show 19 kcal and 250 mg potassium'); else ok('water nutrition shows 19 kcal / 250 mg potassium (USDA FDC 170174)');
    const prod = await evalJs(`document.querySelectorAll('#production-body tr').length`);
    if (prod !== 6) fail('expected 6 production rows, got ' + prod); else ok('6 Barishal production rows rendered');
    const prodText = await evalJs(`document.getElementById('production-body').textContent`);
    if (!/Pirojpur/.test(prodText) || !/29,004/.test(prodText) || !/2,417/.test(prodText)) fail('production should show Pirojpur 29,004 t / 2,417 ha'); else ok('production shows Pirojpur 29,004 t / 2,417 ha');
    const recs = await evalJs(`document.querySelectorAll('#recipe-grid .recipe').length`);
    if (recs !== 6) fail('expected 6 recipe cards, got ' + recs); else ok('6 recipe cards rendered');
    const recText = await evalJs(`document.getElementById('recipe-grid').textContent`);
    if (!/Chingri Malai Curry/.test(recText) || !/Narikeler Nadu/.test(recText)) fail('recipes should include Malai Curry and Nadu'); else ok('recipes include Chingri Malai Curry and Narikeler Nadu');
    if (!/home-cooking/.test(recText)) fail('recipes should carry author home-cooking note'); else ok('recipes carry author home-cooking note');
    const dists = await evalJs(`document.querySelectorAll('#regions .chip').length`);
    if (dists !== 6) fail('expected 6 district chips, got ' + dists); else ok('6 growing-district chips rendered');
    const guide = await evalJs(`document.getElementById('guide-what').textContent`);
    if (!/Cocos nucifera/.test(guide) || !/drupe/.test(guide)) fail('guide should explain Cocos nucifera / drupe'); else ok('guide explains Cocos nucifera, drupe');
    const harvest = await evalJs(`document.getElementById('harvest-note').textContent`);
    if (!/5\u20136 months/.test(harvest) || !/11\u201312 months/.test(harvest)) fail('harvest note should say 5-6 and 11-12 months, got ' + harvest); else ok('harvest note: daab 5-6 months, matured 11-12 months after flowering');

    // 3. Varieties: search 'hathazari' -> 2, filter tall -> 7, dwarf -> 1, bari -> 2, clear -> 10
    await evalJs(`document.getElementById('var-search').value='hathazari'; document.getElementById('var-search').dispatchEvent(new Event('input')); 'x'`);
    await sleep(200);
    const ch = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (ch !== 2) fail("search hathazari should show 2 varieties, got " + ch); else ok("search hathazari -> 2 varieties (Hathazari Tall + Red Tall)");
    await evalJs(`document.getElementById('var-search').value=''; document.getElementById('var-search').dispatchEvent(new Event('input')); 'x'`);
    await evalJs(`document.querySelector('[data-filter="tall"]').click(); 'x'`);
    await sleep(200);
    const ck = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (ck !== 7) fail('tall filter should show 7 varieties, got ' + ck); else ok('tall filter -> 7 varieties');
    await evalJs(`document.querySelector('[data-filter="dwarf"]').click(); 'x'`);
    await sleep(200);
    const dw = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (dw !== 1) fail('dwarf filter should show 1 variety, got ' + dw); else ok('dwarf filter -> 1 variety (Rahmatpur Yellow Dwarf)');
    await evalJs(`document.querySelector('[data-filter="bari"]').click(); 'x'`);
    await sleep(200);
    const ba = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (ba !== 2) fail('bari filter should show 2 varieties, got ' + ba); else ok('bari filter -> 2 BARI varieties');
    await evalJs(`document.querySelector('[data-filter="all"]').click(); 'x'`);
    await sleep(200);
    const al = await evalJs(`document.querySelectorAll('#variety-grid .variety').length`);
    if (al !== 10) fail('all filter should show 10 varieties, got ' + al); else ok('all filter -> 10 varieties');
    await evalJs(`document.getElementById('var-search').value='zzz'; document.getElementById('var-search').dispatchEvent(new Event('input')); 'x'`);
    await sleep(200);
    const nm = await evalJs(`document.getElementById('var-nomatch').hidden`);
    if (nm !== false) fail('no-match message should show for zzz'); else ok('no-match message shows for empty search');
    await evalJs(`document.getElementById('var-search').value=''; document.getElementById('var-search').dispatchEvent(new Event('input')); 'x'`);
    await sleep(200);

    // 4. Maturity checker: all worst -> Over-mature; reset; all green -> Daab
    await evalJs(`for (let ci=0; ci<5; ci++) document.querySelector('input[data-ci="'+ci+'"][data-oi="2"]').click(); 'x'`);
    await evalJs(`document.getElementById('check-btn').click(); 'x'`);
    await sleep(300);
    const res1 = await evalJs(`document.getElementById('check-result').textContent`);
    if (!/Over-mature/.test(res1) || !/copra only/i.test(res1)) fail('all worst should give Over-mature / copra only, got ' + res1.slice(0, 150)); else ok('checker all worst -> Over-mature, copra only');
    if (!/10 \/ 10/.test(res1)) fail('checker should show score 10 / 10, got ' + res1.slice(0, 150)); else ok('checker shows score 10 / 10');
    await evalJs(`document.getElementById('check-reset').click(); 'x'`);
    await sleep(200);
    await evalJs(`for (let ci=0; ci<5; ci++) document.querySelector('input[data-ci="'+ci+'"][data-oi="0"]').click(); 'x'`);
    await evalJs(`document.getElementById('check-btn').click(); 'x'`);
    await sleep(300);
    const res2 = await evalJs(`document.getElementById('check-result').textContent`);
    if (!/Daab/.test(res2)) fail('all green should give Daab, got ' + res2.slice(0, 150)); else ok('checker all green -> Daab, drink it now');
    await evalJs(`document.getElementById('check-reset').click(); 'x'`);
    await sleep(200);
    await evalJs(`document.getElementById('check-btn').click(); 'x'`);
    await sleep(300);
    const res3 = await evalJs(`document.getElementById('check-result').textContent`);
    if (!/Answer all 5 checks/.test(res3)) fail('empty checker should prompt to answer all 5, got ' + res3.slice(0, 150)); else ok('empty checker prompts to answer all 5');

    // 5. Kitchen: daab 4 -> 1,200 ml typical / 800-2,000 ml range; milk 2 nuts -> 760 g / 760 ml;
    //    oil 10 kg -> 6 / 6.5 kg; meat 2 nuts -> 760 g / 2,690 kcal / 254.5 g fat / 68.4 g fibre
    const daab = await evalJs(`document.getElementById('daab-results').textContent`);
    if (!/1,200 ml/.test(daab) || !/800–2,000 ml/.test(daab)) fail('daab calc for 4 should be 1,200 ml typical / 800–2,000 ml range, got ' + daab); else ok('daab calc 4 nuts -> 1,200 ml typical / 800–2,000 ml range');
    await evalJs(`document.getElementById('daab-count').value='12'; document.getElementById('daab-count').dispatchEvent(new Event('input')); 'x'`);
    await sleep(200);
    const daab12 = await evalJs(`document.getElementById('daab-results').textContent`);
    if (!/3,600 ml/.test(daab12) || !/2,400–6,000 ml/.test(daab12)) fail('daab calc for 12 should be 3,600 ml / 2,400–6,000 ml, got ' + daab12); else ok('daab calc 12 nuts -> 3,600 ml typical / 2,400–6,000 ml range');
    await evalJs(`document.getElementById('daab-count').value='4'; document.getElementById('daab-count').dispatchEvent(new Event('input')); 'x'`);
    await sleep(200);
    const milk = await evalJs(`document.getElementById('milk-results').textContent`);
    if (!/760 g/.test(milk) || !/760 ml/.test(milk)) fail('milk calc for 2 nuts should be 760 g kernel / 760 ml water, got ' + milk); else ok('milk calc 2 nuts -> 760 g kernel / 760 ml hot water / 760 ml milk');
    const oil = await evalJs(`document.getElementById('oil-results').textContent`);
    if (!/6 kg/.test(oil) || !/6.5 kg/.test(oil)) fail('oil calc for 10 kg copra should be 6 / 6.5 kg, got ' + oil); else ok('oil calc 10 kg copra -> 6 kg / 6.5 kg oil');
    const meat = await evalJs(`document.getElementById('meat-results').textContent`);
    if (!/760 g/.test(meat) || !/2,690/.test(meat) || !/254.5 g/.test(meat) || !/68.4 g/.test(meat)) fail('meat calc for 2 nuts should be 760 g / 2,690 kcal / 254.5 g fat / 68.4 g fibre, got ' + meat); else ok('meat calc 2 nuts -> 760 g / 2,690 kcal / 254.5 g fat / 68.4 g fibre');

    // 6. Price notebook: valid row -> per dozen 60, per coconut 5; invalid date -> error
    await evalJs(`document.getElementById('price-date').value='2026-12-01'; document.getElementById('price-market').value='Kawran Bazar'; document.getElementById('price-dozens').value='2'; document.getElementById('price-total').value='120'; document.getElementById('price-add').click(); 'x'`);
    await sleep(300);
    const prow = await evalJs(`[...document.querySelectorAll('#price-body td')].map(e=>e.textContent).join('|')`);
    if (!/Kawran Bazar/.test(prow)) fail('price row should show Kawran Bazar, got ' + prow); else ok('price row added: Kawran Bazar');
    const cells = await evalJs(`[...document.querySelectorAll('#price-body td')].map(e=>e.textContent)`);
    if (cells[4] !== '60' || cells[5] !== '5') fail('per-dozen should be 60 and per-coconut 5, got ' + cells[4] + ' / ' + cells[5]); else ok('price math: per dozen 60, per coconut 5');
    const psum = await evalJs(`document.getElementById('price-summary').textContent`);
    if (!/120/.test(psum) || !/60/.test(psum)) fail('price summary should show total 120 and avg 60, got ' + psum); else ok('price summary: total spent 120, avg per dozen 60');
    await evalJs(`document.getElementById('price-date').value=''; document.getElementById('price-market').value='X'; document.getElementById('price-dozens').value='1'; document.getElementById('price-total').value='50'; document.getElementById('price-add').click(); 'x'`);
    await sleep(300);
    const pinv = await evalJs(`document.getElementById('price-invalid').hidden`);
    if (pinv !== false) fail('empty date should show the invalid-price message'); else ok('invalid price row shows validation message');
    const prow2 = await evalJs(`document.querySelectorAll('#price-body tr').length`);
    if (prow2 !== 1) fail('invalid row should not be added, got ' + prow2 + ' rows'); else ok('invalid price row rejected, still 1 row');

    // 7. Recipes: quick filter -> 2; scaler to 8 servings -> 16 prawns in Malai Curry
    await evalJs(`document.querySelector('#rec-filters [data-filter="quick"]').click(); 'x'`);
    await sleep(200);
    const rq = await evalJs(`document.querySelectorAll('#recipe-grid .recipe').length`);
    if (rq !== 2) fail('quick filter should show 2 recipes, got ' + rq); else ok('quick filter -> 2 recipes');
    await evalJs(`document.querySelector('#rec-filters [data-filter="all"]').click(); 'x'`);
    await sleep(200);
    await evalJs(`document.getElementById('rec-servings').value='8'; document.getElementById('rec-servings').dispatchEvent(new Event('change')); 'x'`);
    await sleep(300);
    const scaled = await evalJs(`document.querySelector('#recipe-grid .recipe:nth-child(3) ul').textContent`);
    if (!/16 pieces large prawns/.test(scaled)) fail('8 servings should scale Malai Curry to 16 prawns, got ' + scaled.slice(0, 120)); else ok('recipe scaler 8 servings -> 16 large prawns in Malai Curry');
    await evalJs(`document.getElementById('rec-servings').value='4'; document.getElementById('rec-servings').dispatchEvent(new Event('change')); 'x'`);
    await sleep(200);

    // 8. Quiz: start, Q1 correct (15th), fact shows Correct, advance to Q2
    await evalJs(`document.getElementById('quiz-start').click(); 'x'`);
    await sleep(300);
    const q1 = await evalJs(`document.querySelector('#quiz .quiz-q').textContent`);
    if (!/Question 1/.test(q1) || !/world rank/.test(q1)) fail('quiz should start at Q1 about world rank, got ' + q1); else ok('quiz starts at question 1 (world rank)');
    await evalJs(`[...document.querySelectorAll('#quiz .quiz-opt')].find(b=>b.textContent.trim()==='15th').click(); 'x'`);
    await sleep(300);
    const qfb = await evalJs(`document.querySelector('#quiz .quiz-fb').textContent`);
    if (!/Correct/.test(qfb) || !/400,392/.test(qfb)) fail('quiz correct answer should show Correct + 400,392, got ' + qfb); else ok('quiz correct answer shows fact (400,392 tonnes)');
    await evalJs(`document.getElementById('quiz-next').click(); 'x'`);
    await sleep(300);
    const q2 = await evalJs(`document.querySelector('#quiz .quiz-q').textContent`);
    if (!/Question 2/.test(q2)) fail('quiz should advance to question 2, got ' + q2); else ok('quiz advances to question 2');

    // 9. My Narikel: favourite BARI Narikel-1, add a note, export contains coconut-bd
    await evalJs(`document.querySelector('.star[data-var="bari1"]').click(); 'x'`);
    await sleep(300);
    const fav = await evalJs(`document.getElementById('my-fav-var').textContent`);
    if (!/BARI Narikel-1/.test(fav)) fail('favourite BARI Narikel-1 should appear in My Narikel, got ' + fav); else ok('favourite BARI Narikel-1 appears in My Narikel');
    await evalJs(`document.getElementById('my-note-input').value='Family likes BARI Narikel-1 best'; document.getElementById('my-note-add').click(); 'x'`);
    await sleep(300);
    const note = await evalJs(`document.getElementById('my-notes').textContent`);
    if (!/Family likes BARI Narikel-1 best/.test(note)) fail('note should appear, got ' + note); else ok('note added in My Narikel');
    await evalJs(`document.getElementById('my-export').click(); 'x'`);
    await sleep(300);
    const exp = await evalJs(`document.getElementById('my-export-box').value`);
    if (!/coconut-bd/.test(exp) || !/bari1/.test(exp)) fail('export should contain coconut-bd and bari1'); else ok('export JSON contains coconut-bd + bari1 favourite');
    await evalJs(`document.getElementById('my-import-box').value='{"app":"mango-bd","state":{}}'; document.getElementById('my-import').click(); 'x'`);
    await sleep(300);
    const impBad = await evalJs(`document.getElementById('my-import-bad').hidden`);
    if (impBad !== false) fail('wrong-app import should show the bad-import message'); else ok('wrong-app import rejected with message');

    // 10. Language toggle to Bangla: tagline, stats digits, variety text
    await evalJs(`document.getElementById('lang-bn').click(); 'x'`);
    await sleep(400);
    const bnT = await evalJs(`document.querySelector('.tag').textContent`);
    if (!/\u0985\u09AB\u09B2\u09BE\u0987\u09A8/.test(bnT)) fail('Bangla toggle did not translate tagline: ' + bnT); else ok('Bangla toggle translates UI');
    const bnStat = await evalJs(`document.querySelector('#stats .stat strong').textContent`);
    if (!/[\u09E6-\u09EF]/.test(bnStat)) fail('Bengali digits expected in stats, got ' + bnStat); else ok('Bengali digits shown in stats');
    const bnVar = await evalJs(`document.querySelector('#variety-grid .variety h4').textContent`);
    if (!/\u09AC\u09BE\u09B0\u09BF/.test(bnVar)) fail('Bangla variety name expected, got ' + bnVar); else ok('Bangla variety name shown');
    const bnBadge = await evalJs(`document.getElementById('hero-badge').textContent`);
    if (!/\u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0/.test(bnBadge)) fail('Bangla hero badge expected, got ' + bnBadge); else ok('Bangla hero badge shown');
    await evalJs(`document.getElementById('lang-en').click(); 'x'`);
    await sleep(400);

    // 11. Persistence: favourite + note + price survive reload
    await ws.send('Page.navigate', { url: PAGE });
    await sleep(2000);
    const persisted = await evalJs(`document.getElementById('my-fav-var').textContent`);
    if (!/BARI Narikel-1/.test(persisted)) fail('favourite BARI Narikel-1 should persist after reload, got ' + persisted); else ok('favourite persists after reload');
    const pnote = await evalJs(`document.getElementById('my-notes').textContent`);
    if (!/Family likes BARI Narikel-1 best/.test(pnote)) fail('note should persist after reload'); else ok('note persists after reload');
    const pprice = await evalJs(`document.querySelectorAll('#price-body tr').length`);
    if (pprice !== 1) fail('price row should persist after reload, got ' + pprice); else ok('price row persists after reload');
    await evalJs(`localStorage.clear(); 'x'`);

    // 12. No network requests: only file:// resources
    const reqs = ws.events.filter(e => e.method === 'Network.requestWillBeSent');
    const nonFile = reqs.filter(e => !(e.params.request.url || '').startsWith('file://') && !(e.params.request.url || '').startsWith('data:'));
    if (nonFile.length) fail('non-file requests: ' + JSON.stringify(nonFile.slice(0, 2).map(e => e.params.request.url)));
    else ok('zero non-file network requests');

    // 13. No horizontal overflow
    const overflow = await evalJs(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
    if (overflow > 1) fail('horizontal overflow: ' + overflow + 'px at width ' + W);
    else ok('no horizontal overflow at width ' + W);

    // Screenshot
    const shot = await ws.send('Page.captureScreenshot', { format: 'png' });
    const out = path.join(__dirname, 'smoke-' + W + 'x' + H + '.png');
    fs.writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
    console.log('screenshot: ' + out);
    ws.close();
  } catch (e) {
    fail('harness error: ' + e.message);
  } finally {
    chrome.kill();
  }
  console.log(fails === 0 ? '\nSMOKE PASS' : '\nSMOKE FAIL (' + fails + ' failures)');
  process.exit(fails === 0 ? 0 : 1);
})();
