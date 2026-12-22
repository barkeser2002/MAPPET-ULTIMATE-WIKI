/* Mappet Bootcamp: kendi ses dosyan. playStaticAudio, playAudio ve tutamaçla yönetme.

     ortam:   { "sesler": { "koy_muzigi": { "sn": 24 }, "bozuk": { "hata": "..." }, "agir": { "sn": 60, "hazirlik": 40 } } }
     kurulum: { sounds: { koy_muzigi: { dosya, mb, sn } } }      Sesler panelinden yüklenenler

   Dosya gerçekten çalmaz: ekran tarafı (gorunum3b.js) kendi ürettiğimiz bir ezgiyi çalar ve adını yazar.
   Kurallar Mappet'in ServerAudio ve AudioPlays sınıflarındaki gibidir: bulunmayan ad null verir, bilinmeyen
   tutamaçta yöntemler false döner, sıfıra kısılan ses kendiliğinden durur, oyuncu çıkınca onun sesleri unutulur. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./uretim.js'), require('./denetim.js'), require('./kap.js'));
  else kok.Sesler = kur(kok.Taklit, kok.Sistem, kok.Denetim);
})(typeof self !== 'undefined' ? self : this, function (T, Sistem, Denetim) {
  'use strict';

  var A = T.arac, sayi = A.sayi, O = T.Ortam.prototype, D = Denetim.Deneme.prototype;
  var KAYITLI = /^(minecraft:)?(music\.(game|menu|creative|credits|end|nether|dragon)|record\.[a-z0-9]+)$/;

  function temiz(ad) { var s = ad === null || ad === undefined ? '' : String(ad).trim(); return s && s.length <= 512 ? s : null; }
  /** Yüklenmiş ses: kimliği harfi harfine tutmalı; kimlikte uzantı yoktur. */
  function bul(o, ad) {
    var k = o.sistem && o.sistem.k.sounds, l = k || o.ayar_.sesler || {}, id = ad.replace(/^upload:/, '');
    if (Object.prototype.hasOwnProperty.call(l, id)) return l[id];
    return KAYITLI.test(ad) ? { sn: 60 } : null;
  }
  O.sesHatasi = function (ad) {
    var s = temiz(ad), k = s && bul(this, s);
    if (!s) return 'the name is empty or too long';
    if (!k) return 'not found: it is not an allowed address, a registered sound, an uploaded sound or a file in the sounds folder';
    return k.hata || null;
  };
  /** Çalmaya hazırlar. Hazırlık bir kez istenir, bitince ses başlar. */
  function hazirla(o, ad) {
    var s = temiz(ad), k = s && bul(o, s);
    if (!k || k.hata) return null;
    if (!(s in o.sesHazir)) o.sesHazir[s] = o.tick + (k.hazirlik || 0);
    return k;
  }
  A.Fabrika.loadAudio = function (ad) { return !!hazirla(this._.o, ad); };
  A.Fabrika.isAudioReady = function (ad) { var o = this._.o, s = temiz(ad), k = s && bul(o, s); return !!k && !k.hata && (k.hazirlik ? s in o.sesHazir && o.sesHazir[s] <= o.tick : true); };
  A.Fabrika.getAudioError = function (ad) { return this._.o.sesHatasi(ad); };

  function cal(o, ad, ek, dongu, guc, perde, kaynak) {
    var k = hazirla(o, ad), n = o.sayac++, h = '00000000-0000-4000-8000-' + ('00000000000' + n.toString(16)).slice(-12);
    if (!k || Object.keys(o.calan).length >= 256) {
      o.yay({ t: 'uyari', yazi: kaynak + ' null döndürdü: "' + ad + '" çalınamıyor. Nedeni: mappet.getAudioError("' + ad + '")' });
      return null;
    }
    o.calan[h] = Object.assign({ ad: temiz(ad), no: n, dongu: !!dongu, guc: guc === undefined ? 1 : Math.max(0, Math.min(1, sayi(guc, kaynak))), perde: perde === undefined ? 1 : Math.max(0.5, Math.min(2, sayi(perde, kaynak))), boy: (k.sn || 20) * 20, an: 0, basladi: false, kisma: null, durak: false }, ek);
    o.yay({ t: 'calindi', ad: temiz(ad), h: h, kim: ek.kim || null }); o.kirli = true;
    return h;
  }
  /** Java'daki imzaların bilgi sayıları: playStaticAudio(ad, true, 0.6) diye üç bilgili bir imza yoktur. */
  function imza(ad, a, sayilar, ornek) { if (sayilar.indexOf(a.length) < 0) A.hataAt('Can not invoke method ' + ad + ' with the passed arguments; they do not match any of its method signatures.', ad + ' ' + a.length + ' bilgiyle çağrılmaz. Tam hali: ' + ornek); }
  function mesafe(n, ad) { n = n === undefined ? 48 : Number(n); return n > 0 ? Math.min(n, 512) : 48; }
  A.Oyuncu.playStaticAudio = function (ad, dongu, guc, perde) { imza('playStaticAudio', arguments, [1, 2, 4], 'playStaticAudio(ad, dongu, ses, perde)'); return cal(this._.o, ad, { kim: this._.uuid }, dongu, guc, perde, 'playStaticAudio'); };
  A.Dunya.playAudio = function (ad, x, y, z, uzak, dongu, guc, perde) { imza('playAudio', arguments, [4, 5, 6, 8], 'playAudio(ad, x, y, z, uzaklik, dongu, ses, perde)'); return cal(this._.o, ad, { yer: [sayi(x, 'playAudio'), sayi(y, 'playAudio'), sayi(z, 'playAudio')], uzak: mesafe(uzak) }, dongu, guc, perde, 'playAudio'); };
  A.Varlik.playAudio = function (ad, uzak, dongu, guc, perde) { imza('playAudio', arguments, [1, 2, 3, 5], 'playAudio(ad, uzaklik, dongu, ses, perde)'); return cal(this._.o, ad, { v: this, uzak: mesafe(uzak) }, dongu, guc, perde, 'playAudio'); };

  function onda(f, yok) { return function (h) { var o = this._.o, s = h === null || h === undefined ? null : o.calan[String(h)]; if (!s) return yok === undefined ? false : yok; o.kirli = true; return f.apply(o, [s, String(h)].concat(Array.prototype.slice.call(arguments, 1))); }; }
  function bitir(o, h) { delete o.calan[h]; o.kirli = true; }
  var W = A.Dunya;
  W.stopAudio = onda(function (s, h) { bitir(this, h); return true; });
  W.setAudioVolume = onda(function (s, h, n) { s.kisma = null; s.guc = Math.max(0, Math.min(1, sayi(n, 'setAudioVolume'))); return true; });
  W.setAudioPitch = onda(function (s, h, n) { s.perde = Math.max(0.5, Math.min(2, sayi(n, 'setAudioPitch'))); return true; });
  W.fadeAudio = onda(function (s, h, n, t) {
    n = Math.max(0, Math.min(1, sayi(n, 'fadeAudio'))); t = Math.trunc(sayi(t, 'fadeAudio'));
    if (t <= 0) { s.kisma = null; s.guc = n; if (!n) bitir(this, h); } else s.kisma = { a: s.guc, b: n, an: 0, sure: t };
    return true;
  });
  W.pauseAudio = onda(function (s) { s.durak = true; return true; });
  W.resumeAudio = onda(function (s) { s.durak = false; return true; });
  W.isAudioPaused = onda(function (s) { return s.durak; });
  W.isAudioPlaying = onda(function () { return true; });
  W.seekAudio = onda(function (s, h, ms) { ms = sayi(ms, 'seekAudio'); if (ms < 0) return false; s.an = ms / 50; if (s.dongu) s.an %= s.boy; return true; });
  W.getAudioPosition = onda(function (s) { return s.basladi ? s.an * 50 : 0; }, -1);
  W.getAudioDuration = onda(function (s) { return s.basladi ? s.boy * 50 : -1; }, -1);
  W.stopAllAudio = function () { this._.o.calan = {}; this._.o.kirli = true; };
  A.Oyuncu.stopAudio = A.Varlik.stopAudio = W.stopAudio;

  T.KUR.push(function (o) { o.calan = {}; o.sesHazir = {}; });
  var eskiTik = O.birTick;
  O.birTick = function () {
    eskiTik.call(this);
    for (var h in this.calan) {
      var s = this.calan[h];
      if (s.kim && !this.oyuncular.some(function (p) { return p._.uuid === s.kim; })) { bitir(this, h); continue; }      // oyuncu çıktı: tutamaç artık kimsenin
      if (!s.basladi) { if (this.sesHazir[s.ad] <= this.tick) { s.basladi = true; this.kirli = true; } continue; }
      if (s.durak) continue;
      if (++s.an >= s.boy) { if (s.dongu) s.an = 0; else { bitir(this, h); continue; } }
      if (s.kisma) { var k = s.kisma; k.an++; s.guc = k.a + (k.b - k.a) * k.an / k.sure; this.kirli = true; if (k.an >= k.sure) { s.kisma = null; s.guc = k.b; if (!k.b) bitir(this, h); } }
      else if (s.uzak && this.tick % 4 === 0) this.kirli = true;
    }
  };
  /** Bu oyuncunun duyduğu sesler: [{ h, ad, guc (0-1, uzaklıkla azalır), dongu, perde }] */
  function duyulan(o, p) {
    var l = [];
    for (var h in o.calan) {
      var s = o.calan[h], y = s.v ? [s.v._.x, s.v._.y + 0.9, s.v._.z] : s.yer, g = s.guc;
      if (!s.basladi || s.durak || s.kim && s.kim !== p._.uuid) continue;
      if (y) g *= Math.max(0, 1 - Math.hypot(y[0] - p._.x, y[1] - p._.y - 1.6, y[2] - p._.z) / s.uzak);
      if (y && g <= 0) continue;
      l.push({ h: h, no: s.no, ad: s.ad, guc: Math.round(g * 100) / 100, dongu: s.dongu, perde: s.perde, yerli: !!y });
    }
    return l;
  }
  T.ANLIK.push(function (o, d) { var l = duyulan(o, o.ben); if (l.length) d.calan = l; });

  // ---- Tetikleyici ve denetim ----

  D.calan = function (kim) { return duyulan(this.ortam, kim || this.oyuncu); };
  D.sesHatasi = function (ad) { return this.ortam.sesHatasi(ad); };

  return { duyulan: duyulan };
});
