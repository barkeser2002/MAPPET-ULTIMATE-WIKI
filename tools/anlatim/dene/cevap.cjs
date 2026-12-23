// Ders dosyasındaki "dene" listesini gerçek sayfada dener: her yanlış kod beklenen cevabı alıyor mu? DERS=<slug> node dene/cevap.cjs [mas|tel]
const {resolve} = require('path'), {pathToFileURL} = require('url'); const SLUG = process.env.DERS ?? 'panel-ve-ilk-calistirma';
const {chromium, devices} = require('playwright'); const [,, kip = 'mas'] = process.argv;
// Panel işleri: ['bas', yol] ['yaz', yol, metin] ['sec', yol, değer] ['kod', [satırlar]] ['sohbet', metin] ['ipucu'], ['cozum'] (sayfanın hazır çözümü; oyunda oynanması gereken adım böyle geçilir), taşıma adımında ['tasi', parça no, kutu no] (1'den başlar), kod adımında ['calistir']; aynı adlı düğmenin ikincisi 'tetik/blok#2'
const panelIsi = async (p, is, a) => {
  const [, yol, n] = /^(.*?)(?:#(\d+))?$/.exec(String(a[0] ?? '')) ?? [], e = yol && !['kod', 'sohbet', 'tasi'].includes(is) ? p.locator(`${is === 'sec' ? 'select' : ''}[data-p="${yol}"]`).filter({visible: true}).nth((n ?? 1) - 1) : null;
  if (is === 'tasi') { const S = p.locator('.adim:not([hidden])'); await S.locator(`.tasi-parca[data-no="${a[0] - 1}"]`).click(); await S.locator('.tasi-kutu').nth(a[1] - 1).locator('> button').first().click(); }
  else if (is === 'bas') await e.click(); else if (is === 'yaz') await e.fill(a[1]); else if (is === 'sec') await e.selectOption(a[1]);
  else if (is === 'cozum') await p.evaluate(() => document.querySelector('.adim:not([hidden]) .cozum-koy').click());
  else if (is === 'calistir') await p.click('.tz-calis'); else if (is === 'kod') await p.locator('.ed textarea').filter({visible: true}).last().fill(a[0].join('\n'));
  else if (is === 'sohbet') { await p.fill('.tz-sohbet input', a[0]); await p.keyboard.press('Enter'); }
  else if (is === 'ipucu') await p.click('.yn-cubuk [data-e="ipucu"]'); else throw new Error('bilinmeyen panel işi ' + is);
  await p.waitForTimeout(150);
};
(async () => {
  const D = (await import(pathToFileURL(resolve(__dirname, `../ders/${SLUG}.mjs`)))).default, b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}), h = []; let kotu = 0, say = 0;
  for (const [n, l] of Object.entries(D.dene ?? {})) {
    const s = D.akis.find((x) => (x.gorev ?? x.soru) === +n), c = await b.newContext(kip === 'tel' ? {...devices['iPhone 13'], defaultBrowserType: undefined, deviceScaleFactor: 1} : {viewport: {width: 1366, height: 768}}), p = await c.newPage();
    p.on('pageerror', (e) => h.push('PE ' + e.message.slice(0, 200))); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall|404/.test(m.text())) h.push(m.text().slice(0, 200)); });
    await p.addInitScript(([s, slug]) => { localStorage.setItem('anlatim-ayar', JSON.stringify({hiz: 3, yazi: true, sessiz: true})); localStorage.setItem('mappet-bootcamp', JSON.stringify({ad: '', adim: {}, taslak: {}, canli: {[slug]: {s}}, son: '', ses: 1})); }, [s.ad, SLUG]);
    await p.goto(`http://localhost:8130/bootcamp/${SLUG}.html?duz`); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(500); await p.click('.canli-baslat'); await p.waitForSelector('.yn-cubuk [data-e="gec"]', {state: 'visible', timeout: 20000}); await p.waitForTimeout(400);
    for (const [bekle, kod] of l) {
      await p.evaluate(() => { document.querySelector('.boot-ders').dataset.tepki = ''; });
      if (Array.isArray(kod) && Array.isArray(kod[0])) for (const [is, ...a] of kod) await panelIsi(p, is, a);
      else if (typeof kod === 'number') await p.locator('.adim:not([hidden]) .soru button').nth(kod).click(); else { await p.fill('.ed textarea', kod.join('\n')); await p.click('.tz-calis'); }
      const t = await p.waitForFunction(() => document.querySelector('.boot-ders').dataset.tepki, null, {timeout: 9500}).then((x) => x.jsonValue(), () => '(cevap yok)'); say++;
      // Aynı cevap ikinci kez gelirse ipucuna döner; beklenen bir kez denenir
      if (t !== bekle) { kotu++; const not = await p.evaluate(() => document.querySelector('.tz-durum:not([hidden])')?.innerText.replace(/\s+/g, ' ').slice(0, 300) ?? ''); console.log(`  adım ${n}: beklenen ${bekle}, gelen ${t}; sayfadaki not: ${not}\n${typeof kod === 'number' ? 'şık ' + kod : Array.isArray(kod[0]) ? JSON.stringify(kod).slice(0, 200) : kod.slice(4, -1).join('\n')}`); }
    }
    await c.close();
  }
  console.log(`${SLUG}: ${say - kotu}/${say} cevap doğru`, [...new Set(h)]); await b.close(); process.exitCode = kotu ? 1 : 0;
})();
