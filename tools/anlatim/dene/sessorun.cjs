// Ses inmezse ya da tarayıcı engellerse ders durmamalı: node dene/sessorun.cjs <yok|engel>
const SLUG = process.env.DERS ?? 'panel-ve-ilk-calistirma';
const {chromium} = require('playwright'); const tur = process.argv[2] ?? 'yok';
(async () => {
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}), p = await (await b.newContext({viewport: {width: 1366, height: 768}})).newPage();
  if (tur === 'yok') await p.route('**/anlatim/**/*.mp3*', (r) => r.abort());
  else await p.addInitScript(() => { HTMLMediaElement.prototype.play = function () { return Promise.reject(new DOMException('engel', 'NotAllowedError')); }; });
  await p.goto('http://localhost:8130/bootcamp/' + SLUG + '.html'); await p.waitForSelector('.canli-baslat'); await p.waitForTimeout(500); await p.click('.canli-baslat');
  for (let i = 0; i < 5; i++) { await p.waitForTimeout(3000); console.log(tur, await p.evaluate(() => [document.querySelector('.yn-yazi')?.textContent.trim().slice(0, 70), document.querySelector('.yn-not:not([hidden])')?.textContent ?? ''].join(' | '))); }
  await b.close();
})();
