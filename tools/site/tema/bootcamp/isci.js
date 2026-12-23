/* Mappet Bootcamp: öğrencinin kodu bu Web Worker'ın içinde çalışır.

   Sayfadan ayrı bir iş parçacığıdır: kod takılırsa sayfa donmaz, arayuz.js
   cevap alamayınca işçiyi kapatıp yenisini açar. */
'use strict';
var SURUM = self.location.search;     // eski sürüm önbellekten gelmesin
importScripts('acorn.js' + SURUM, 'derleyici.js' + SURUM, 'taklit.js' + SURUM, 'kosul.js' + SURUM, 'mappet.js' + SURUM, 'bolge.js' + SURUM, 'kayit.js' + SURUM, 'npc.js' + SURUM, 'diyalog.js' + SURUM, 'gorev.js' + SURUM, 'taraf.js' + SURUM, 'uretim.js' + SURUM, 'guvenlik.js' + SURUM, 'sunucu.js' + SURUM, 'olay.js' + SURUM, 'betik.js' + SURUM, 'olcum.js' + SURUM, 'denetim.js' + SURUM, 'kap.js' + SURUM, 'toplu.js' + SURUM, 'isin.js' + SURUM, 'boyut.js' + SURUM, 'java.js' + SURUM, 'ag.js' + SURUM, 'poz.js' + SURUM, 'gorunum.js' + SURUM, 'ses.js' + SURUM, 'uiistemci.js' + SURUM, 'uiyap.js' + SURUM, 'athena.js' + SURUM, 'tuslar.js' + SURUM, 'savas.js' + SURUM, 'arena.js' + SURUM, 'api.js' + SURUM);

var dunya = null, ayar = {}, yayinlanan = [], kodu = null, blokSurum = 0, girdi = null, dunyaNo;

function kur(yeniAyar) {
  ayar = yeniAyar || ayar; ayar.elle = {};      // elle: denetim düğmelerinden seçilen değerler (savas.js, taze)
  blokSurum = 0;
  dunya = new Taklit.Ortam(Object.assign({}, ayar, { api: self.MAPPET_API, dinle: function (e) { yayinlanan.push(e); } }));
  if (kodu !== null) dunya.yukle(kodu);
  if (ayar.kurulum) new Sistem(dunya, JSON.parse(JSON.stringify(ayar.kurulum)));
  gonder();
}

/** Editördeki kod yüklü olandan farklıysa önce o yüklenir: düğme hep ekranda görünen kodu çalıştırır. yerinde: dünya baştan kurulmaz. */
function yeniKod(kod, yerinde) {
  if (!kod || kod === kodu) return null;
  if (kodu !== null) dunya.yay({ t: 'sistem', yazi: 'Yeni kodun kaydedildi' + (ayar.taze === true && !yerinde ? ', dünya baştan kuruldu' : '') });
  kodu = kod;
  if (yerinde) return dunya.yerindeYukle(kod);
  dunya.kuyruk = [];
  return dunya.yukle(kod);
}

/** Biriken olayları ve değişen dünyayı sayfaya yollar. */
function gonder() {
  if (yayinlanan.length) {
    postMessage({ t: 'olaylar', dunya: dunyaNo, liste: yayinlanan.slice(0, 400) });
    yayinlanan = [];
    dunya.olaylar.length = 0;
  }
  if (dunya.kirli) { dunya.kirli = false; postMessage({ t: 'anlik', dunya: dunyaNo, d: dunya.anlik(blokSurum) }); blokSurum = dunya.blokSurum; }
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
    var tur = o.varlik || 'zombie', v = d.varliklar.filter(function (v) { return o.uuid ? v._.uuid === o.uuid : v._.tur === tur; })[0] || d.varlikEkle(tur, 2, 64, 1.5);
    s = d.tetikle('main', v, { damageType: 'player' }, d.ben);
    d.yay({ t: 'parcacik', ad: 'cloud', x: v._.x, y: v._.y + 0.8, z: v._.z, n: 14, dx: 0.3, dy: 0.5, dz: 0.3, hiz: 0 });
    d.sil(v);
  } else if (Taklit.TETIK && Taklit.TETIK[o.tur]) s = Taklit.TETIK[o.tur](d, o);      // gorunum.js: npc, hasarAl, cagir
  else if (o.tur === 'blok') s = d.blokTikla(o);
  else s = d.tetikle(o.fonksiyon || 'main', d.ben);
  return s.hata;
}

/** Kod adımının dünyasında panel yoktur; /mp komutlarını boş bir panel işler. Script bunu görmez: dunya.sistem boş kalır. */
var elden = null;
function eldenSistem() {
  if (dunya.sistem) return dunya.sistem;
  if (!elden || elden.o !== dunya) { elden = Object.create(Sistem.prototype); elden.o = dunya; elden.hatalar = {}; elden.k = { scripts: {} }; elden.derli = {}; elden.sayaclar = {}; }
  return elden;
}

onmessage = function (m) {
  var i = m.data;
  switch (i.t) {
    case 'kur': kodu = null; dunyaNo = i.dunya; kur(i.ayar); break;
    case 'sifirla': dunyaNo = i.dunya; kur(); break;
    case 'ayar':
      if (i.ad === 'yagmur') dunya.yagmur = !!i.deger;
      else if (i.ad === 'gece') dunya.zaman = i.deger ? 16000 : 4000;
      else dunya.ben._[i.ad] = ayar.elle[i.ad] = i.deger;
      dunya.kirli = true; gonder();
      break;
    // Ekrandaki oyuncu: bakış ve yürüme. Son girdi, yenisi gelene kadar her tickte uygulanır.
    case 'bak': dunya.ben._.yaw = i.yaw; dunya.ben._.pitch = i.pitch; if (ayar.kontrol && /yaw|pitch/.test(ayar.kontrol)) { dunya.kirli = true; gonder(); } break;
    case 'yuru': girdi = i.g; if (girdi.ileri || girdi.yan) dunya.rota = null; break;
    case 'git': {      // bölgesi olan adımda düğme ekranda görünen kodu yükler: bölge o kodun fonksiyonunu çağırır
      var gh = yeniKod(i.kod, dunya.script !== null);
      if (!gh) dunya.rotaKur(i.x, i.z);
      if (i.cevap) { gonder(); postMessage({ t: 'oldu', hata: gh }); }
      break;
    }
    case 'kir': {
      var b = dunya.blokAl(i.x, i.y, i.z);
      if (b._.id !== 'air' && b._.id !== 'bedrock' && !/^mappet:/.test(b._.id)) { dunya.blokKoy(dunya.mappet.createBlockState('minecraft:air', 0), i.x, i.y, i.z); gonder(); }
      break;
    }
    case 'koy': {
      var y = dunya.mappet.createBlockState(i.id, i.meta || 0), p = dunya.ben._;
      if (y.isAir() || !dunya.blokAl(i.x, i.y, i.z).isAir() || (Math.floor(p.x) === i.x && Math.floor(p.z) === i.z && (Math.floor(p.y) === i.y || Math.floor(p.y) + 1 === i.y))) break;
      dunya.blokKoy(y, i.x, i.y, i.z); gonder();
      break;
    }
    case 'vur': {
      var v = dunya.hepsi().filter(function (e) { return e._.uuid === i.uuid; })[0], n = null;
      if (!v || v === dunya.ben) break;
      if (ayar.tetik === 'oldur' && v._.tur === (ayar.oldur || 'zombie') && v._.can <= 7) n = tetikle({ tur: 'oldur', uuid: v._.uuid });
      else {
        var a = dunya.ben._.yaw * Math.PI / 180;
        v._.vx -= Math.sin(a) * 0.4; v._.vz += Math.cos(a) * 0.4; v._.vy = Math.max(v._.vy, 0.36);
        if (!v.isPlayer()) dunya.hasar(v, 7, dunya.ben); else dunya.yay({ t: 'hasar', kim: v._.uuid, n: 0 });
        dunya.kirli = true;
      }
      gonder();
      postMessage({ t: 'oldu', hata: n });
      break;
    }
    case 'calistir': {
      kodu = i.kod;
      dunya.kuyruk = [];
      var hata = dunya.yukle(i.kod);
      if (!hata && i.tetik) hata = tetikle(i.tetik);
      var son = null;
      if (i.denetim) {
        try { son = Denetim.denetle(i.kod, i.denetim, Object.assign({}, ayar, { api: self.MAPPET_API })); } catch (e) {
          son = { sonuc: null, ic: String(e && e.message || e) };
        }
      }
      gonder();
      postMessage({ t: 'sonuc', no: i.no, hata: hata, denetim: son, bekleyen: dunya.kuyruk.length });
      break;
    }
    // Panel dersi: kurulum değişti ve/ya da öğrenci dünyada bir iş yaptı (blok, komut, eşya, sohbet...).
    case 'panel': {
      var sis = dunya.sistem, son2 = null;
      if (i.kurulum) {
        var kodlar = JSON.stringify((ayar.kurulum || {}).scripts); ayar.kurulum = i.kurulum;
        // "taze": script değişti, dünya baştan kurulur; oyuncu durduğu yerde kalır (arena.js)
        if (ayar.taze && kodlar !== JSON.stringify(i.kurulum.scripts)) { var durus = dunya.ben._; kur(); Arena.tazele(dunya, durus); sis = dunya.sistem; } else sis.kur(JSON.parse(JSON.stringify(i.kurulum)));
      }
      if (i.is) sis.is(i.is);
      gonder();
      if (i.denetim) {
        try { son2 = Denetim.denetle('', i.denetim, Object.assign({}, ayar, { api: self.MAPPET_API, kurulum: Object.assign({}, ayar.kurulum, { yapilan: i.yapilan || [] }) })); } catch (e) { son2 = { sonuc: null, ic: String(e && e.message || e) }; }
      }
      postMessage({ t: 'sonuc', no: i.no, hata: null, denetim: son2, bekleyen: 0, panel: true });
      break;
    }
    case 'is': eldenSistem().is(i.is); gonder(); break;      // kod adımındaki sohbet kutusu, "11 oyuncu girsin" düğmesi
    case 'npcSil': dunya.varliklar.forEach(function (x) { if (x._.uuid === i.uuid) dunya.sil(x); }); gonder(); break;
    case 'npcNo': dunya.varliklar.forEach(function (x) { if (x._.uuid === i.uuid) { x._.no = i.no; dunya.sistem.konanNpc[i.no] = x; dunya.sistem.konanHal[i.no] = JSON.stringify([i.durum, i.hal]); } }); break;
    case 'tamamla': postMessage({ t: 'tamamlandi', no: i.no, liste: eldenSistem().tamamla(i.yazi) }); break;
    case 'olay': {
      var h = yeniKod(i.kod) || tetikle(i.tetik);
      gonder();
      postMessage({ t: 'oldu', hata: h, olay: true });
      break;
    }
    case 'arayuz': {
      var a = i.kapat ? dunya.arayuzKapat(dunya.ben) : dunya.arayuzVeri(dunya.ben, i.paket);
      gonder();
      postMessage({ t: 'oldu', hata: a.hata });
      break;
    }
    // Ekleri olan ekranlardan (kapekran.js, savas-ekran.js) gelen iş. Sayfa cevap bekliyorsa (tz.yolla(m, true)) her durumda 'oldu' gider.
    case 'ek': {
      // Giriş, çıkış, cevap ve tuş var olan dünyada denenir: çıkmış oyuncu, bekleyen istek, atanmış tuş yerinde kalsın.
      var e = yeniKod(i.kod, /^(cik|gir|kapat|tus|soyle)$/.test(i.is));
      if (!e) { dunya.olayHatasi = null; dunya.ekIs(i); e = dunya.olayHatasi || null; }
      gonder();
      if (i.cevap) postMessage({ t: 'oldu', hata: e, olay: i.is !== 'tus' || !!i.basili });
      break;
    }
    case 'gun': dunya.bas += i.ms || 86400000; dunya.yay({ t: 'sistem', yazi: i.yazi || 'Bir gün geçti' }); dunya.surelerGecti(); gonder(); break;
    case 'ilerlet': dunya.ilerle(i.tick); gonder(); postMessage({ t: 'ilerledi', tick: i.tick }); break;
  }
};

setInterval(function () {
  if (!dunya) return;
  var vardi = dunya.kuyruk.length;
  if (girdi) dunya.yuru(girdi);
  dunya.birTick();
  gonder();
  if (vardi && !dunya.kuyruk.length) postMessage({ t: 'bosaldi' });
}, 50);

postMessage({ t: 'hazir' });
