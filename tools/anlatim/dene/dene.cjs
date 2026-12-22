// node dene.cjs <mas|tel> <hız> <kaç sn> <aralık sn> <önek> [başlangıç sahnesi]
const KARE = require('path').resolve(__dirname, '../.gecici/kare'); require('fs').mkdirSync(KARE, {recursive: true});
const SESSIZ = !!process.env.SESSIZ;
const SLUG = process.env.DERS ?? 'panel-ve-ilk-calistirma';
const {chromium, devices} = require('playwright');
const [,, kip = 'mas', hiz = '1', sure = '30', ara = '3', on = 'a', sahne = ''] = process.argv;
(async () => {
  const b = await chromium.launch({args: ['--autoplay-policy=user-gesture-required', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const c = await b.newContext(kip === 'tel' ? {...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1} : {viewport: {width: 1366, height: 768}}), p = await c.newPage(), h = [];
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall/.test(m.text())) h.push(m.text().slice(0, 300)); }); p.on('pageerror', (e) => h.push('PE ' + (e.stack || e.message).slice(0, 400)));
  await p.addInitScript(([hz, s, SESSIZ]) => { localStorage.setItem('anlatim-ayar', JSON.stringify({hiz: +hz, yazi: true, sessiz: SESSIZ})); if (s) localStorage.setItem('mappet-bootcamp', JSON.stringify({ad: '', adim: {}, taslak: {}, canli: {[location.pathname.split('/').pop().replace('.html', '')]: {s}}, son: '', ses: 1})); }, [hiz, sahne, SESSIZ]);
  await p.goto('http://localhost:8130/bootcamp/' + SLUG + '.html' + (process.env.Q ?? '')); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(600);
  await p.click('.canli-baslat');
  const n = Math.round(sure / ara);
  for (let i = 1; i <= n; i++) { await p.waitForTimeout(ara * 1000); await p.screenshot({path: `${KARE}/${on}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70}); const y = await p.evaluate(() => (document.querySelector('.yn-yazi')?.textContent ?? '').slice(0, 90) + ' | ' + (document.querySelector('.yn-serit .simdi')?.title ?? '') + ' | ' + document.querySelector('.boot-ders').dataset.duzen); console.log(i, y); }
  console.log('hatalar', [...new Set(h)]); await b.close();
})();
