/* Mappet Bootcamp: /mp profile. Hangi iş ne kadar sürüyor?

   Satır türleri, satır adları, iç içe sayma ve iletiler Mappet'in MappetProfiler, ProfileTable ve CommandProfile sınıflarındaki gibidir:
   süre, içeride çağrılan her şeyi kapsar; script çalıştıran tetikleyici scriptin süresini de sayar.

   Süre gerçek saatten okunmaz: yapılan iş sayılır (Mappet çağrıları, döngü turları, bakılan varlıklar, koşullar) ve her birine
   temsili bir süre verilir. Böylece sonuç her bilgisayarda aynıdır. Gerçek sunucunun sayıları farklı olur, sıralama mantığı aynıdır.

   Kurulumda: profil: { yavas: 50 }     profiler.slow_call_ms: bu kadar ms süren çağrı günlüğe WARNING yazar (yoksa kapalı)
   İş: { tur: "kalabalik", n: 11 }      n oyuncu girer; kontrol düğmesi "kalabalik:11" */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur((require('./olay.js'), require('./npc.js'), require('./betik.js')), require('./taklit.js'));
  else kur(kok.Sistem, kok.Taklit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, T) {
  'use strict';

  var P = Sistem.prototype, TUR = ['script', 'event', 'function', 'expression', 'trigger', 'tick'];
  // Temsili süreler, mikrosaniye
  var AGIR = { getBlock: 2.5, setBlock: 14, setBlocks: 60, getAllPlayers: 3, executeCommand: 70, spawnEntity: 120, spawnNpc: 260, dropItemStack: 40, createItem: 9, createCompoundFromNBT: 14, send: 7, spawnParticles: 9, setPosition: 6 };
  var TETIK = 4, SCRIPT = 16, YUKLE = 7000, HARF = 5, DONGU = 0.35, EMIR = 1.2, KOSUL = 2.6, VARLIK = 0.55, TIK = 38;

  function Olcum(s) { this.s = s; this.satir = {}; this.acik = false; this.bas = -1; this.son = 0; this.dur = 0; this.sayac = 0; this.uyari = {}; this.hazir(); }
  Olcum.prototype = {
    hazir: function () { this.s.o.is = { dongu: 0, ek: 0 }; },
    /** Dünya başından beri yapılan işin temsili süresi. */
    tut: function () {
      var o = this.s.o, x = o.is.dongu * DONGU + o.is.ek, s = o.sayim, n = o.varliklar.length + o.oyuncular.length;
      for (var k in s) x += s[k] * (AGIR[k] || (/^getEntities/.test(k) ? 30 + 1.5 * n : EMIR));
      return x;
    },
    yaz: function (tur, id, sure) {
      // Aynı iş her seferinde aynı sürmez: dalgalanma, sıra sayısından gelir. Dıştaki işin süresine de girer.
      var n = this.sayac = (this.sayac * 1103 + 12345) % 1048573, g = sure * (n % 1000 / 6000 + (n % 89 === 7 ? 0.8 : 0)), us = sure + g, a = tur + ' ' + id, r;
      this.s.o.is.ek += g;
      if (this.acik) {
        r = this.satir[a] = this.satir[a] || { tur: tur, id: id, cagri: 0, toplam: 0, enUzun: 0 };
        r.cagri++; r.toplam += us / 1000; r.enUzun = Math.max(r.enUzun, us / 1000);
      }
      var sinir = (this.s.k.profil || {}).yavas, t = this.s.o.simdi();
      if (sinir && us / 1000 >= sinir && !(this.uyari[a] > t - 10000)) {
        this.uyari[a] = t;
        this.s.o.yay({ t: 'kayit', duzey: 'warning', yazi: '[Mappet Profiler] slow ' + tur + " '" + id + "': " + Math.floor(us / 1000) + ' ms (limit ' + sinir + ' ms, profiler.slow_call_ms; next warning for it in 10 s at the earliest)' });
      }
    },
    basla: function (sn) { this.kisi = this.s.o.oyuncular.length; this.satir = {}; this.acik = true; this.bas = this.s.o.simdi(); this.son = sn > 0 ? this.bas + sn * 1000 : 0; this.dur = 0; },
    bitir: function (t) { if (this.acik) this.dur = t; this.acik = false; this.son = 0; },
    bak: function () { var t = this.s.o.simdi(); if (this.acik && this.son && t >= this.son) this.bitir(this.son); },
    gecen: function () { return this.bas < 0 ? 0 : (this.acik ? this.s.o.simdi() : this.dur) - this.bas; },
    tablo: function (tur) {
      var l = [], k; for (k in this.satir) if (!tur || this.satir[k].tur === tur) l.push(this.satir[k]);
      return l.sort(function (a, b) { return b.toplam - a.toplam; });
    }
  };
  function olcum(s) { return s.olc && s.olc.s === s ? s.olc : (s.olc = new Olcum(s)); }

  /** Yöntemi sarar: önce ve sonra yapılan işe bakar, farkı satıra yazar. taban: işin kendi yükü. */
  function sar(ad, tur, id, taban) {
    var eski = P[ad];
    if (!eski) return;
    P[ad] = function () {
      var x = this.olc, i = x && id.apply(this, arguments);
      if (!i) return eski.apply(this, arguments);
      var o = this.o, t = x.tut();
      o.is.ek += typeof taban === 'function' ? taban.apply(this, arguments) : taban;
      try { return eski.apply(this, arguments); } finally { x.yaz(tur, i, x.tut() - t); }
    };
  }
  function yer(ad) { return function (b) { return ad + ' ' + b.x + ' ' + b.y + ' ' + b.z + ' (dim 0)'; }; }

  sar('calistir', 'script', function (ad, f) { return this.k.scripts && this.k.scripts[ad] !== undefined && ad + ':' + (f || 'main'); }, SCRIPT);
  sar('betikYukle', 'script', function (ad) { return ad + ':(load)'; }, function (ad) { return YUKLE + String(this.k.scripts[ad]).length * HARF; });
  sar('olay', 'event', function (id) { return id; }, 12);
  sar('fonksiyon', 'function', function (id) { return id; }, 12);
  sar('tetik', 'trigger', function (l, b, y) { var m = /^settings\/(\w+)/.exec(y || ''); return l && l.length && (m ? m[1] : '(inline)'); }, TETIK);
  sar('bolgeTik', 'tick', yer('region'), function (b, i) {
    var d = this.bolgeler[i], o = this.o;
    return 1.5 + (((d ? d.tick : 0) % Math.max(b.siklik || 1, 1)) ? 0 : (b.varlik ? o.varliklar.length + o.oyuncular.length : o.oyuncular.length) * VARLIK);
  });
  sar('yayiciTik', 'tick', yer('emitter'), 1);
  sar('modelTik', 'tick', yer('condition_model'), 1);
  sar('npcTik', 'tick', function (v) { return 'npc ' + (v._.npc || ''); }, 55);

  var kosul = P.kosulTutar, tik = P.tik;
  P.kosulTutar = function (k) {
    if (this.olc) this.o.is.ek += KOSUL * (k && k.bloklar ? k.bloklar.length : k && k.ifade ? 3 : 0.2);
    return kosul.apply(this, arguments);
  };
  /** Sunucunun turu: blokların ve NPC'lerin kendi satırı vardır, kalanı "mappet server tick" satırıdır. */
  P.tik = function () {
    var x = this.olc, t, tetik;
    if (x) { x.bak(); t = x.tut(); }
    tik.apply(this, arguments);
    tetik = (this.k.settings || {}).server_tick;
    if (x) t = x.tut();
    if (tetik && tetik.length) this.genel('server_tick', null);
    if (x) { x.yaz('tick', 'mappet server tick', TIK + (x.sira || 0) + x.tut() - t); x.sira = 0; }
  };
  /* Zamanlanan işler sunucunun turunda çalışır (EventHandler.serverTick), süreleri o satıra girer. Adıyla çağrılanın kendi satırı da olur
     (Script.execute); scheduleScript(10, function...) ile verilenin olmaz. */
  var scriptBul = T.Ortam.prototype.scriptBul;
  T.Ortam.prototype.scriptBul = function (ad) {
    var s = scriptBul.apply(this, arguments), o = this, x = this.sirada && this.sistem && this.sistem.olc;
    if (!x || !s || s.hata) return s;
    return {
      cagir: function (f, l) {
        var t = x.tut(), adli = typeof f === 'string';
        if (adli) o.is.ek += SCRIPT;
        try { return s.cagir(f, l); } finally { t = x.tut() - t; x.sira = (x.sira || 0) + t; if (adli) x.yaz('script', ad + ':' + f, t); }
      }
    };
  };
  (Sistem.KUR = Sistem.KUR || []).push(function () { if (this.k.profil) olcum(this); });

  // ---- /mp profile ----

  function sn(ms) { return (ms / 1000).toFixed(1); }
  function ms(n) { return n.toFixed(2); }
  Sistem.KOMUT.profile = {
    start: {
      en: 0, kullanim: '[saniye]', yap: function (a, kim, yanlis) {
        var n = a.length ? Number(a[0]) : 0;
        if (!/^\d+$/.test(a[0] || '0') || n > 86400) return yanlis('"' + a[0] + '" geçerli bir sayı değil. 0 ile 86400 arası saniye yaz.');
        olcum(this).basla(n);
        this.bildir(n ? '§fProfil ölçümü §7' + n + ' sn§f için başladı, önceki sonuçlar silindi. Sonuçlar için §7/mp profile top§f yazın.' : '§fProfil ölçümü başladı, önceki sonuçlar silindi. §7/mp profile stop§f yazılana kadar sürer.');
        return 1;
      }
    },
    stop: {
      en: 0, kullanim: '', yap: function () {
        var x = olcum(this); x.bak();
        if (!x.acik) { this.bildir('§fProfil ölçümü çalışmıyor.'); return 1; }
        x.bitir(this.o.simdi()); this.bildir('§fProfil ölçümü §7' + sn(x.gecen()) + ' sn§f sonra durdu. Sonuçlar için §7/mp profile top§f yazın.'); return 1;
      }
    },
    reset: { en: 0, kullanim: '', yap: function () { var x = olcum(this); x.satir = {}; x.bas = x.acik ? this.o.simdi() : -1; x.dur = 0; this.bildir('§fProfil sonuçları silindi.'); return 1; } },
    top: {
      en: 0, kullanim: '[satır] [tür]', yap: function (a, kim, yanlis) {
        var x = olcum(this), n = 10, tur = null, self = this, l, g, kalan, i;
        x.bak();
        for (i = 0; i < a.length; i++) {
          if (/^\d+$/.test(a[i]) && Number(a[i]) > 0) n = Math.min(30, Number(a[i]));
          else if (TUR.indexOf(a[i].toLowerCase()) >= 0) tur = a[i].toLowerCase();
          else return yanlis('Bilinmeyen sözcük: ' + a[i] + '. Satır sayısı (1 ile 30 arası) ve/veya bir tür yazın: ' + TUR.join(', ') + '.');
        }
        g = sn(x.gecen()); kalan = Math.ceil((x.son - this.o.simdi()) / 1000);
        this.bildir(!x.acik ? '§fProfil ölçümü durdu: §7' + g + ' sn§f kaydedildi.' : x.son ? '§fProfil ölçümü sürüyor: §7' + g + ' sn§f kaydedildi, §7' + kalan + ' sn§f sonra kendiliğinden durur.' : '§fProfil ölçümü sürüyor: §7' + g + ' sn§f kaydedildi, §7/mp profile stop§f yazılana kadar sürer.');
        l = x.tablo(tur);
        this.o.yay({ t: 'yapildi', ad: 'profil:top:' + Math.min(this.o.oyuncular.length, x.kisi || this.o.oyuncular.length) + ':' + Math.floor(x.gecen() / 1000) });
        if (!l.length) { this.bildir('§fKayıt yok. Ölçümü §7/mp profile start [saniye]§f ile başlatın.'); return 1; }
        this.bildir('§7' + Math.min(n, l.length) + '§f satır gösteriliyor (toplam §7' + l.length + '§f' + (tur ? ', tür: §7' + tur + '§f' : '') + '), toplam süresi en uzun olan önce:');
        l.slice(0, n).forEach(function (r, i) {
          self.bildir('§7' + (i + 1) + '. ' + r.tur + ' §f' + r.id + '§7: §f' + r.cagri + '§7 çağrı, toplam §f' + ms(r.toplam) + ' ms§7, ortalama §f' + ms(r.toplam / r.cagri) + ' ms§7, en uzun §f' + ms(r.enUzun) + ' ms');
        });
        this.o.yay({ t: 'profil', satir: l.slice(0, n).map(function (r) { return [r.tur, r.id, r.cagri, ms(r.toplam), ms(r.toplam / r.cagri), ms(r.enUzun)]; }), sure: g });
        return 1;
      }
    }
  };

  // ---- Kalabalık: ölçüm ancak oyuncu varken bir şey söyler ----

  var ADLAR = 'Ece Can Naz Efe Ada Mert Su Kaan Defne Bora Lale Cem Ela Umut Derin Arda Nil Ozan Mira Tuna'.split(' ');
  Sistem.IS = Sistem.IS || {};
  Sistem.IS.kalabalik = function (i) {
    var o = this.o, m = this.k.kalabalikYeri || [0.5, 6.5], n = 0, var_ = o.oyuncular.map(function (p) { return p._.ad; });
    ADLAR.forEach(function (ad, j) {
      if (n >= i.n || var_.indexOf(ad) >= 0) return;
      n++; o.oyuncu(ad, m[0] + Math.cos(j * 2.4) * (1.5 + j * 0.16), 64, m[1] + Math.sin(j * 2.4) * (1.5 + j * 0.16));
    });
    o.kirli = true; o.yay({ t: 'sistem', yazi: n + ' oyuncu girdi. Çevrimiçi: ' + o.oyuncular.length });
  };

  Sistem.DENEME = Object.assign(Sistem.DENEME || {}, {
    /** n saniye ölçer, tabloyu verir: [{ tur, id, cagri, toplam, enUzun }], süreler ms. Önce gereken oyuncuları koy: d.kalabalik(11) */
    profil: function (sn) { var x = olcum(this.sistem); x.basla(0); this.bekle(Math.round(sn * 20)); x.bitir(this.ortam.simdi()); return x.tablo(); },
    kalabalik: function (n) { this.sistem.is({ tur: 'kalabalik', n: n }); },
    /** Tablodaki bir satırın toplam süresi (ms); satır yoksa 0. d.sure(tablo, /region/) */
    sure: function (l, re) { return l.filter(function (r) { return re.test(r.tur + ' ' + r.id); }).reduce(function (t, r) { return t + r.toplam; }, 0); }
  });
  return Sistem;
});
