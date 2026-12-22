// Dersi baştan sona bir öğrenci gibi bitirir: DERS=<slug> node dene/bastan.cjs [mas|tel] [hız]
// Kod adımında ders dosyasındaki çözüm yazılır, soruda doğru şık, taşımada doğru kutu, listede bütün işaretler; panel adımında sayfanın "çözümü koy" düğmesine basılır.
const {readFileSync, readdirSync} = require('fs'), {resolve} = require('path');
const SLUG = process.env.DERS ?? 'panel-ve-ilk-calistirma';
const {chromium, devices} = require('playwright'); const [,, kip = 'mas', hiz = '3'] = process.argv;
const D = resolve(__dirname, '../../site/bootcamp/dersler'), md = readFileSync(resolve(D, readdirSync(D).find((f) => f.endsWith(`-${SLUG}.md`))), 'utf8').replace(/\r/g, ''), veri = JSON.parse(readFileSync(resolve(__dirname, `../../../bootcamp/anlatim/${SLUG}.json`), 'utf8'));
const adimlar = md.split(/^## /m).slice(1).map((p) => { const b = (n) => (new RegExp('```' + n + '\\n([\\s\\S]*?)\\n```').exec(p) ?? [])[1]; return {cozum: b('cozum'), secenek: b('secenek')?.split('\n').findIndex((x) => /^- \[x\]/.test(x)), liste: b('liste'), tasi: b('tasi'), panel: b('kurulum') !== undefined}; });
const kac = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), tam = (x) => new RegExp('^\\s*(' + kac(x) + '|' + kac(x.replace(/[`*]/g, '')) + ')\\s*$'); // sayfa kod işaretini bazen olduğu gibi yazar
(async () => {
  const b = await chromium.launch({args: ['--autoplay-policy=user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const p = await (await b.newContext(kip === 'tel' ? {...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1} : {viewport: {width: 1366, height: 768}})).newPage(), h = [], t0 = Date.now();
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) h.push(m.text().slice(0, 200)); }); p.on('pageerror', (e) => h.push('PE ' + e.message.slice(0, 200)));
  p.on('response', (r) => { if (r.status() >= 400) h.push(r.status() + ' ' + r.url()); });
  await p.addInitScript((z) => localStorage.setItem('anlatim-ayar', JSON.stringify({hiz: +z, yazi: true, sessiz: false})), hiz);
  if (process.env.BASLA) await p.addInitScript(([s, slug]) => { if (!localStorage.getItem('mappet-bootcamp')) localStorage.setItem('mappet-bootcamp', JSON.stringify({ad: '', adim: {}, taslak: {}, canli: {[slug]: {s}}, son: '', ses: 1})); }, [process.env.BASLA, SLUG]); // BASLA=<sahne adı>: oradan başlar
  await p.goto('http://localhost:8130/bootcamp/' + SLUG + '.html'); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(500); await p.click('.canli-baslat');
  const KR = resolve(__dirname, '../.gecici/kare'), ara = +(process.env.KARE ?? 0); let sk = 0, kn = 0; if (ara) require('fs').mkdirSync(KR, {recursive: true}); // KARE=1.5: her 1.5 sn'de bir kare
  let takili = Date.now(), oncekiSoz = ''; const yapildi = new Set(); let bitti = false; const dokunlar = veri.akis.filter((s) => s.dokun);
  while (Date.now() - t0 < 420000) {
    await p.waitForTimeout(200);
    if (ara && Date.now() - sk > ara * 1000) { sk = Date.now(); await p.screenshot({path: `${KR}/${SLUG}${kip[0]}-${String(++kn).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 70}); }
    const d = await p.evaluate(() => ({soz: document.querySelector('.yn-yazi')?.textContent.trim() ?? '', bekle: [...document.querySelectorAll('.yn-cubuk [data-e="gec"]')].some((x) => x.offsetParent), adim: [...document.querySelectorAll('.adim')].findIndex((x) => !x.hidden), dokun: !!document.querySelector('.yn-dokun'), demo: document.querySelector('.canli.gosteri') !== null}));
    if (d.soz + d.adim !== oncekiSoz) { oncekiSoz = d.soz + d.adim; takili = Date.now(); } else if (Date.now() - takili > 45000) { console.log(kip, 'TAKILDI adım', d.adim, '|', d.soz); await p.screenshot({path: `${KR}/takildi.jpg`, type: 'jpeg'}).catch(() => {}); break; }
    if (d.soz.startsWith('Ders bitti')) { bitti = true; break; }
    if (d.dokun) { const s = dokunlar[0], y = s && await p.evaluate((x) => { const m = /^(\d+):([\s\S]*)$/.exec(x), r = window.bootTezgah.ed.yer(+m[1], m[2]); return r && [r.x + Math.min(r.width / 2, 40), r.y + r.height / 2]; }, s.dokun.dogru[0]); if (y) { await p.waitForTimeout(600); await p.mouse.click(...y); await p.waitForTimeout(900); if (!await p.evaluate(() => !!document.querySelector('.yn-dokun'))) { dokunlar.shift(); console.log(kip, 'dokundu', s.ad); } } continue; }
    if (!d.bekle || d.demo || yapildi.has(d.adim)) continue;
    yapildi.add(d.adim); await p.waitForTimeout(500); if (ara) await p.screenshot({path: `${KR}/${SLUG}${kip[0]}-s${d.adim}.jpg`, type: 'jpeg', quality: 80}); const a = adimlar[d.adim - 1] ?? {}, S = '.adim:not([hidden])';
    if (a.secenek >= 0) await p.locator(`${S} .soru button`).nth(a.secenek).click();
    else if (a.liste) { const l = p.locator(`${S} .yapilacak input`); for (let i = 0; i < await l.count(); i++) await l.nth(i).check(); }
    else if (a.tasi) { const l = a.tasi.split('\n').map((x) => /^- (.*?) => (.*?) ::/.exec(x)); for (const [, parca, kutu] of l) { await p.locator(`${S} .tasi-parca`, {hasText: tam(parca)}).first().click(); await p.locator(`${S} .tasi-kutu > button`, {hasText: tam(kutu)}).first().click(); await p.waitForTimeout(250); } }
    else if (a.panel) await p.evaluate(() => { const d = document.querySelector('.adim:not([hidden]) .cozum-koy'); if (!d) throw new Error('çözüm düğmesi yok'); d.click(); });
    else { await p.fill('.ed textarea', a.cozum); await p.waitForTimeout(200); await p.click('.tz-calis'); }
    await p.waitForTimeout(900); console.log(kip, 'adım', d.adim, '|', await p.evaluate(() => document.querySelector('.boot-ders').dataset.tepki + ' | ' + document.querySelector('.yn-yazi')?.textContent.trim().slice(0, 80)));
  }
  console.log(SLUG, kip, bitti ? 'bitti' : 'BİTMEDİ', ((Date.now() - t0) / 1000).toFixed(0), 'sn, kayıt', await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('mappet-bootcamp')).adim)), 'hatalar', [...new Set(h)]); await b.close(); process.exitCode = bitti && !h.length ? 0 : 1;
})();
