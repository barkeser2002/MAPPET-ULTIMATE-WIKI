/* Bootcamp derslerini sınar: her görevin başlangıç kodu denetimden kalmalı, çözümü geçmeli.

       node tools/site/bootcamp/sina.js            bütün dersler
       node tools/site/bootcamp/sina.js bekletme   tek ders (slug)

   Tarayıcıdaki aynı derleyici, taklit oyun ve denetim dosyalarını kullanır. */
'use strict';
var path = require('path'), cocuk = require('child_process'), fs = require('fs');
var site = path.join(__dirname, '..'), boot = path.join(site, 'tema', 'bootcamp');
var Denetim = require(path.join(boot, 'denetim.js')), Taklit = require(path.join(boot, 'taklit.js')), Kayit = require(path.join(boot, 'kayit.js'));

var py = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
var veri = JSON.parse(cocuk.execFileSync(py, [path.join(site, 'bootcamp.py'), '--json'], { encoding: 'utf8', maxBuffer: 1 << 26 }));
var hata = [], sayi = 0;

function dene(yer, tur, kod, a, gecmeli) {
  sayi++;
  var ayar = Object.assign({}, a.ortam, { api: veri.api }), s;
  try { s = Denetim.denetle(kod, a.denetim, ayar); } catch (e) { hata.push(yer + ' ' + tur + ': denetim kodu bozuk: ' + (e.stack || e)); return; }
  var kalan = s.hata ? ['yazım hatası: ' + s.hata.mesaj] : s.sonuc.filter(function (x) { return !x.gecti; }).map(function (x) { return x.etiket + ': ' + x.neden; });
  if (gecmeli && kalan.length) hata.push(yer + ' ' + tur + ' geçmeliydi:\n    ' + kalan.join('\n    '));
  if (!gecmeli && !kalan.length) hata.push(yer + ' ' + tur + ' kalmalıydı ama geçti');
  if (process.argv.indexOf('--ayrinti') >= 0 && !gecmeli) console.log(yer + ' [' + tur + ']\n    ' + kalan.join('\n    '));
  if (!s.hata && s.sonuc.length !== a.etiketler.length) hata.push(yer + ': etiket sayısı denetimle uyuşmuyor');
}

/** Panel adımı: çözüm ve yanlışlar kurulumu değiştiren koddur, k öğrencinin kurulumudur. */
function panel(yer, a) {
  function kur(kod) { var k = Kayit.hazirla(JSON.parse(JSON.stringify(a.kurulum))); k.yapilan = []; if (kod) new Function('k', 'yap', kod)(k, Kayit.yap(k, (a.ortam || {}).koy)); return k; }
  function bir(tur, kod, gecmeli) {
    var k;
    try { k = kur(kod); } catch (e) { hata.push(yer + ' ' + tur + ': kod bozuk: ' + e); return; }
    dene(yer, tur, '', Object.assign({}, a, { ortam: Object.assign({}, a.ortam, { kurulum: k }) }), gecmeli);
  }
  bir('başlangıç', null, a.hazir);
  bir('çözüm', a.cozum, true);
  a.baska.forEach(function (c, i) { bir('başka çözüm ' + (i + 1), c, true); });
  a.yanlis.forEach(function (c, i) { bir('yanlış ' + (i + 1), c, false); });
}

veri.dersler.forEach(function (d) {
  if (process.argv[2] && process.argv[2][0] !== '-' && process.argv[2] !== d.slug) return;
  d.adimlar.forEach(function (a) {
    if (a.tur === 'panel') { panel(d.slug + ' / ' + a.ad, a); return; }
    if (a.tur !== 'kod') return;
    var yer = d.slug + ' / ' + a.ad;
    dene(yer, 'başlangıç', a.baslangic, a, a.hazir);
    dene(yer, 'çözüm', a.cozum, a, true);
    a.baska.forEach(function (k, i) { dene(yer, 'başka çözüm ' + (i + 1), k, a, true); });
    a.yanlis.forEach(function (k, i) { dene(yer, 'yanlış ' + (i + 1), k, a, false); });
  });
});

JSON.parse(fs.readFileSync(path.join(__dirname, 'serbest.json'), 'utf8')).forEach(function (o) {
  sayi++;
  var d = new Taklit.Ortam(Object.assign({}, o.ortam, { api: veri.api })), t = o.ortam.tetik;
  var h = d.yukle(o.kod.join('\n')) || d.tetikle('main', undefined, t === 'sohbet' ? { message: o.ortam.mesaj } : {}, t === 'vurus' ? d.varlikEkle('zombie', 2, 64, 0) : null).hata;
  d.ilerle(100);
  h = h || d.zamanlanmisHata;
  if (h) hata.push('serbest alan / ' + o.ad + ': ' + h.satir + '. satır ' + h.mesaj);
  if (!d.olaylar.length) hata.push('serbest alan / ' + o.ad + ': hiçbir şey olmadı');
});

if (hata.length) { console.error(hata.join('\n\n')); console.error('\n' + hata.length + ' sorun, ' + sayi + ' deneme'); process.exit(1); }
console.log(sayi + ' deneme, hepsi beklendiği gibi');
