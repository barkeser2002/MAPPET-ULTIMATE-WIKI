/* Mappet Bootcamp: öğrencinin kodu bu Web Worker'ın içinde çalışır.

   Sayfadan ayrı bir iş parçacığıdır: kod takılırsa sayfa donmaz, arayuz.js
   cevap alamayınca işçiyi kapatıp yenisini açar. */
'use strict';
var SURUM = self.location.search;     // eski sürüm önbellekten gelmesin
importScripts('acorn.js' + SURUM, 'derleyici.js' + SURUM, 'taklit.js' + SURUM, 'denetim.js' + SURUM, 'api.js' + SURUM);

var dunya = null, ayar = {}, yayinlanan = [], kodu = null;

function kur(yeniAyar) {
  ayar = yeniAyar || ayar;
  dunya = new Taklit.Ortam(Object.assign({}, ayar, { api: self.MAPPET_API, dinle: function (e) { yayinlanan.push(e); } }));
  if (kodu !== null) dunya.yukle(kodu);
  gonder();
}

/** Biriken olayları ve değişen dünyayı sayfaya yollar. */
function gonder() {
  if (yayinlanan.length) {
    postMessage({ t: 'olaylar', liste: yayinlanan.slice(0, 400) });
    yayinlanan = [];
    dunya.olaylar.length = 0;
  }
  if (dunya.kirli) { dunya.kirli = false; postMessage({ t: 'anlik', d: dunya.anlik() }); }
}

function tetikle(o) {
  var d = dunya, s;
  if (o.tur === 'sohbet') {
    s = d.tetikle('main', d.ben, { message: o.yazi });
    if (!s.iptal) d.yay({ t: 'sohbet', kim: d.ben._.uuid, yazi: '<' + d.ben._.ad + '> ' + o.yazi, herkese: true, oyuncudan: true });
    else d.yay({ t: 'iptal' });
  } else if (o.tur === 'konsol') s = d.tetikle('main', null);
  else if (o.tur === 'vurus') {
    // Zombi oyuncuya vurur: subject hasar alan, object vuran.
    var z = d.varliklar.filter(function (v) { return v._.tur === 'zombie'; })[0] || d.varlikEkle('zombie', 2, 64, 0.5);
    s = d.tetikle('main', d.ben, { damage: 3 }, z);
    if (!s.iptal) d.hasar(d.ben, 3, null);
  } else if (o.tur === 'oldur') {
    // Oyuncu yaratığı öldürür: subject ölen, object öldüren.
    var tur = o.varlik || 'zombie', v = d.varliklar.filter(function (v) { return v._.tur === tur; })[0] || d.varlikEkle(tur, 2, 64, 1.5);
    s = d.tetikle('main', v, { damageType: 'player' }, d.ben);
    d.yay({ t: 'parcacik', ad: 'cloud', x: v._.x, y: v._.y + 0.8, z: v._.z, n: 14, dx: 0.3, dy: 0.5, dz: 0.3, hiz: 0 });
    d.sil(v);
  } else s = d.tetikle(o.fonksiyon || 'main', d.ben);
  return s.hata;
}

onmessage = function (m) {
  var i = m.data;
  switch (i.t) {
    case 'kur': kodu = null; kur(i.ayar); break;
    case 'sifirla': kur(); break;
    case 'ayar':
      if (i.ad === 'yagmur') dunya.yagmur = !!i.deger;
      else if (i.ad === 'gece') dunya.zaman = i.deger ? 16000 : 4000;
      else dunya.ben._[i.ad] = i.deger;
      dunya.kirli = true; gonder();
      break;
    case 'calistir': {
      kodu = i.kod;
      dunya.kuyruk = [];
      var hata = dunya.yukle(i.kod);
      if (!hata && i.tetik) hata = tetikle(i.tetik);
      var son = null;
      if (i.denetim) {
        try { son = Denetim.denetle(i.kod, i.denetim, { api: self.MAPPET_API, ad: ayar.ad }); } catch (e) {
          son = { sonuc: null, ic: String(e && e.message || e) };
        }
      }
      gonder();
      postMessage({ t: 'sonuc', no: i.no, hata: hata, denetim: son, bekleyen: dunya.kuyruk.length });
      break;
    }
    case 'olay': {
      var h = tetikle(i.tetik);
      gonder();
      postMessage({ t: 'oldu', hata: h });
      break;
    }
    case 'arayuz': {
      var a = i.kapat ? dunya.arayuzKapat(dunya.ben) : dunya.arayuzVeri(dunya.ben, i.veri, i.son);
      gonder();
      postMessage({ t: 'oldu', hata: a.hata });
      break;
    }
    case 'gun': dunya.bas += 86400000; dunya.yay({ t: 'sistem', yazi: 'Bir gün geçti' }); gonder(); break;
    case 'ilerlet': dunya.ilerle(i.tick); gonder(); postMessage({ t: 'ilerledi', tick: i.tick }); break;
  }
};

setInterval(function () {
  if (!dunya) return;
  var vardi = dunya.kuyruk.length;
  dunya.birTick();
  gonder();
  if (vardi && !dunya.kuyruk.length) postMessage({ t: 'bosaldi' });
}, 50);

postMessage({ t: 'hazir' });
