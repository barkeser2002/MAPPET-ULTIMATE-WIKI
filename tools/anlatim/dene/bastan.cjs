// Dersi baştan sona bir öğrenci gibi bitirir: node dene/bastan.cjs [tel] [hız]
const {chromium, devices} = require('playwright'); const [,, kip = 'mas', hiz = '3'] = process.argv;
const K = (...s) => `function main(c)\n{\n    var p = c.getSubject();\n\n${s.map((x) => '    ' + x).join('\n')}\n}`;
(async () => {
  const b = await chromium.launch({args: ['--autoplay-policy=user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const p = await (await b.newContext(kip === 'tel' ? {...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1} : {viewport: {width: 1366, height: 768}})).newPage(), h = [], t0 = Date.now();
  p.on('console', (m) => { if (m.type() === 'error') h.push(m.text().slice(0, 200)); }); p.on('pageerror', (e) => h.push('PE ' + e.message.slice(0, 200)));
  p.on('response', (r) => { if (r.status() >= 400) h.push(r.status() + ' ' + r.url()); });
  await p.addInitScript((z) => localStorage.setItem('anlatim-ayar', JSON.stringify({hiz: +z, yazi: true, sessiz: false})), hiz);
  await p.goto('http://localhost:8130/bootcamp/panel-ve-ilk-calistirma.html'); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(500); await p.click('.canli-baslat');
  const yapildi = new Set(); let son = '';
  while (Date.now() - t0 < 170000) {
    await p.waitForTimeout(250);
    const d = await p.evaluate(() => ({soz: document.querySelector('.yn-yazi')?.textContent.trim() ?? '', bekle: [...document.querySelectorAll('.yn-cubuk [data-e="gec"]')].some((x) => x.offsetParent), adim: window.bootTezgah ? [...document.querySelectorAll('.adim')].findIndex((x) => !x.hidden) : -1, demo: document.querySelector('.canli.gosteri') !== null}));
    if (d.soz.slice(0, 40) !== son) { son = d.soz.slice(0, 40); }
    if (d.soz.startsWith('Ders bitti')) { console.log(kip, 'bitti', ((Date.now() - t0) / 1000).toFixed(0), 'sn'); break; }
    if (/dokun/i.test(d.soz) && !yapildi.has('dokun') && d.adim !== 4) { const y = await p.evaluate(() => { const r = window.bootTezgah.ed.yer(5, 'Merhaba'); return r && [r.x + r.width / 2, r.y + r.height / 2]; }); if (y) { yapildi.add('dokun'); await p.waitForTimeout(700); await p.mouse.click(...y); console.log(kip, 'dokundu'); } }
    if (!d.bekle || d.demo || yapildi.has(d.adim)) continue;
    yapildi.add(d.adim); await p.waitForTimeout(500);
    if (d.adim === 2) await p.fill('.ed textarea', K('p.send("Selam ben geldim");')); if (d.adim === 3) await p.fill('.ed textarea', K('p.send("Bir varmış,");', 'p.send("bir yokmuş.");'));
    if (d.adim === 4) await p.locator('.adim:not([hidden]) .soru button').nth(1).click(); else await p.click('.tz-calis');
    await p.waitForTimeout(500); console.log(kip, 'adım', d.adim, '|', await p.evaluate(() => document.querySelector('.yn-yazi')?.textContent.trim().slice(0, 90)));
  }
  console.log(kip, 'kayıt', await p.evaluate(() => JSON.stringify(JSON.parse(localStorage.getItem('mappet-bootcamp')).adim)), 'hatalar', [...new Set(h)]); await b.close();
})();
