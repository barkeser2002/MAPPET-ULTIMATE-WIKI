// Gerçek sesle eşleme: konuşma nerede, ne kadar beklemiş? node dene/esleme.cjs <sahne> <sn> [tel]
const SLUG = process.env.DERS ?? 'panel-ve-ilk-calistirma';
const {chromium, devices} = require('playwright'); const [,, sahne = '', sn = '50', kip = 'mas'] = process.argv;
(async () => {
  const b = await chromium.launch({args: ['--autoplay-policy=user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const p = await (await b.newContext(kip === 'tel' ? {...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1} : {viewport: {width: 1366, height: 768}})).newPage(), h = [];
  p.on('console', (m) => { if (m.type() === 'error') h.push(m.text().slice(0, 200)); }); p.on('pageerror', (e) => h.push('PE ' + e.message.slice(0, 200)));
  await p.addInitScript((s) => {
    localStorage.setItem('anlatim-ayar', JSON.stringify({hiz: 1, yazi: true, sessiz: false})); localStorage.setItem('mappet-bootcamp', JSON.stringify({ad: '', adim: {}, taslak: {}, canli: s ? {[location.pathname.split('/').pop().replace('.html', '')]: {s}} : {}, son: '', ses: 1}));
    const A = window.Audio; window.kayit = []; window.Audio = function () {
      const e = new A(), t0 = performance.now(), y = (ad) => window.kayit.push([+((performance.now() - t0) / 1000).toFixed(2), ad, +e.currentTime.toFixed(2), +(e.duration || 0).toFixed(2), document.querySelector('.yn-yazi')?.textContent.trim().slice(0, 50) ?? '']);
      for (const ad of ['playing', 'pause', 'waiting', 'ended', 'error']) e.addEventListener(ad, () => y(ad)); return e;
    };
  }, sahne);
  await p.goto('http://localhost:8130/bootcamp/' + SLUG + '.html' + (process.env.Q ?? '')); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(500); await p.click('.canli-baslat');
  await p.waitForTimeout(sn * 1000);
  const l = await p.evaluate(() => window.kayit); let dur = null, top = 0;
  for (const [t, ad, c, d, y] of l) { if (ad === 'pause' && c < d - 0.05) dur = [t, c]; else if (ad === 'playing' && dur) { const g = t - dur[0]; if (c >= dur[1] - 0.1 && c > 0.05) { top += g; console.log(`${c.toFixed(1)}/${d} sn: ${g.toFixed(2)} sn bekledi | ${y}`); } dur = null; } else if (ad !== 'pause') console.log(t, ad, c, '/', d, y); }
  console.log('toplam bekleme', top.toFixed(1), 'hatalar', [...new Set(h)]); await b.close();
})();
