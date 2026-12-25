/* Mappet Bootcamp: Mappet panelinde kurulan şeylerin taklidi.

   Panel dersleri kodla değil "kurulum" ile çalışır: öğrencinin panelde yaptığı
   her şey tek bir JSON nesnesidir. Burası o nesneyi taklit dünyada yaşatır:
   tetikleyicileri çalıştırır, /mp komutlarını işler, blokları ve eşyaları koyar.

       { scripts: { merhaba: "function main(c) ..." },
         settings: { player_login: [tetikleyici...] },
         blocks: [{ id: "trigger", x: 0, y: 64, z: 4, sol: [], sag: [], carpisir: true }],
         items: { "0": { id: "chest", ad: "Şans Kutusu", interact_with_air: [] } } }

   Tetikleyici: { tur: "sound", siklik: 1, ses: "entity.player.levelup", hedef: "global" }

   Hem Web Worker'da (self.Sistem) hem Node'da (module.exports) çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./derleyici.js'), require('./taklit.js'));
  else kok.Sistem = kur(kok.Derleyici, kok.Taklit);
})(typeof self !== 'undefined' ? self : this, function (D, T) {
  'use strict';

  function Sistem(ortam, kurulum) {
    this.o = ortam; ortam.sistem = this;
    this.hatalar = {};       // script adı -> [{ satir, mesaj, fonksiyon, tick }]
    this.kur(kurulum);
  }

  Sistem.prototype = {
    /** Kurulumu değiştirir. Dünya, oyuncu ve state'ler yerinde kalır; tetikleyici sayaçları baştan başlar. */
    kur: function (k) {
      var o = this.o, self = this;
      (this.konan || []).forEach(function (y) { delete o.bloklar[y]; o.blokSurum++; });
      this.k = k || {}; this.derli = {}; this.sayaclar = {}; this.konan = [];
      (this.k.blocks || []).forEach(function (b) { var y = [b.x, b.y, b.z]; o.bloklar[y] = T.hamBlok('mappet:' + b.id, b.id === 'trigger' && b.carpisir !== false ? 1 : 0); self.konan.push(y); });
      if (this.konan.length) o.blokSurum++;
      for (var i in this.k.items || {}) {
        var e = this.k.items[i], es = T.esya(e.id, e.n || 1);
        if (e.ad || (e.lore || []).length) { es.setData(o.mappet.createCompound()); if (e.ad) es.setDisplayName(e.ad); (e.lore || []).forEach(function (s) { es.addLore(s); }); }
        o.ben._.env._.y[i] = es;
      }
      (Sistem.KUR || []).forEach(function (f) { f.call(self); });
      o.kirli = true;
    },
    /** Sunucunun bir turu: bölgeler, yayıcılar, NPC'ler... (bolge.js ve ötekiler ekler) */
    tik: function () { var self = this; (Sistem.TIK || []).forEach(function (f) { f.call(self); }); },

    // ---- Script ----

    /** Adıyla script: derlenmiş hali, { hata } ya da null (öyle bir script yok). */
    script: function (ad) {
      var l = this.k.scripts || {};
      if (!Object.prototype.hasOwnProperty.call(l, ad)) return null;
      return this.derli[ad] || (this.derli[ad] = D.derle(l[ad], this.o));
    },
    /** b: { ozne, nesne, deger, iptal } */
    calistir: function (ad, fonksiyon, b) {
      var o = this.o, s = this.script(ad), f = fonksiyon || 'main', h, c;
      if (!s) return { yok: true, hata: null };
      if (s.hata) h = s.hata;
      else {
        c = o.olay(b.ozne, b.deger, b.nesne, f); c._.script = ad;
        h = s.cagir(f, [c]);
        if (c._.iptal.oldu) b.iptal = true;
      }
      if (h) this.hataYaz(ad, f, h);
      return { hata: h || null };
    },
    hataYaz: function (ad, f, h) {
      var l = this.hatalar[ad] = this.hatalar[ad] || [];
      l.push({ satir: h.satir, mesaj: h.mesaj, fonksiyon: f, tick: this.o.tick });
      if (l.length > 10) l.shift();
      h.script = ad;
      this.o.yay({ t: 'scripthatasi', ad: ad, hata: h });
      this.bildir('§c[Mappet]§f §7' + ad + '§f scriptinde hata var. Ayrıntı için §7/mp script errors ' + ad + '§f yazın.');
    },

    /** Mappet'in yetkili oyuncuya yazdığı bilgi satırı. */
    bildir: function (yazi) { this.o.sohbet(this.o.ben, yazi); },
    /** Gerçek oyunda sessiz kalan durum: öğrenci görsün diye yazılır, dersin notu olduğu belli edilir. */
    not: function (yazi) { this.o.yay({ t: 'not', yazi: yazi }); },

    // ---- Tetikleyiciler ----

    varlik: function (hedef, b) {
      if (hedef === 'subject') return b.ozne || null;
      if (hedef === 'object') return b.nesne || null;
      if (hedef === 'player') return b.ozne && b.ozne.isPlayer() ? b.ozne : b.nesne && b.nesne.isPlayer() ? b.nesne : null;
      if (hedef === 'npc') return b.ozne && b.ozne.isNPC() ? b.ozne : b.nesne && b.nesne.isNPC() ? b.nesne : null;
      return null;
    },
    defter: function (hedef, b) {
      if (!hedef || hedef === 'global') return this.o.defter;
      var v = this.varlik(hedef, b);
      return v ? v._.defter : null;
    },
    baglam: function (ozne, nesne, deger) { return { ozne: ozne || null, nesne: nesne || null, deger: deger || {}, iptal: false }; },

    /** Listeyi sırayla çalıştırır. Biri iptal ederse arkasındakiler çalışmaz. yol: sıklık sayacının adı. */
    tetik: function (liste, b, yol) {
      liste = liste || [];
      for (var i = 0; i < liste.length && !b.iptal; i++) {
        var t = liste[i], y = yol + '/' + i, n = (this.sayaclar[y] || 0) + 1;
        this.sayaclar[y] = n >= Math.max(t.siklik || 1, 1) ? 0 : n;
        if (this.sayaclar[y] === 0 && Sistem.TETIK[t.tur]) Sistem.TETIK[t.tur].call(this, t, b);
      }
      return b;
    },
    /** Sunucu ayarlarındaki genel tetikleyici: player_login, player_chat... */
    genel: function (ad, ozne, nesne, deger) { return this.tetik((this.k.settings || {})[ad], this.baglam(ozne, nesne, deger), 'settings/' + ad); },

    // ---- Öğrencinin oyunda yaptığı işler ----

    is: function (i) {
      var o = this.o, ben = o.ben, b, self = this;
      if (i.tur === 'komut') return this.komut(i.yazi, ben, true);
      if (i.tur === 'calistir') return this.komut('mp script exec ' + ben._.ad + ' ' + i.ad, ben, true);
      if (Sistem.IS && Sistem.IS[i.tur]) return Sistem.IS[i.tur].call(this, i);
      if (i.tur === 'giris') return this.genel('player_login', ben);
      if (i.tur === 'sohbet') {
        b = this.genel('player_chat', ben, null, { message: i.yazi });
        o.yay(b.iptal ? { t: 'iptal' } : { t: 'sohbet', kim: ben._.uuid, yazi: '<' + ben._.ad + '> ' + i.yazi, herkese: true, oyuncudan: true });
        return b;
      }
      if (i.tur === 'blok') {
        var k = (this.k.blocks || []).filter(function (x) { return x.x === i.x && x.y === i.y && x.z === i.z; })[0], yer = { x: i.x, y: i.y, z: i.z }, sag = i.el !== 'sol';
        if (k && k.id === 'trigger') return this.tetik(sag ? k.sag : k.sol, this.baglam(ben, null, yer), 'blocks/' + this.k.blocks.indexOf(k) + (sag ? '/sag' : '/sol'));
        var bl = o.blokAl(i.x, i.y, i.z);
        yer.block = 'minecraft:' + bl._.id; yer.meta = bl._.meta; yer.hand = 'main';
        return this.genel(sag ? 'block_interact' : 'block_click', ben, null, yer);
      }
      if (i.tur === 'esya') {
        var e = (this.k.items || {})[ben._.secili], a = i.nerede === 'blok' ? 'interact_with_block' : 'interact_with_air';
        return this.tetik(e && e[a], this.baglam(ben), 'items/' + ben._.secili + '/' + a);
      }
      return null;
    },

    // ---- Komutlar ----

    /** @p, @s, oyuncu adı ya da ~ (sunucu). Birden çok kişiyi tutan seçici Mappet'te hata verir. */
    hedefBul: function (yazi, kim) {
      var o = this.o, l;
      if (yazi === '~') return { sunucu: true, ozne: null, defter: o.defter };
      if (yazi === '@s') l = kim ? [kim] : [];
      else if (yazi === '@p' || yazi === '@r') l = o.oyuncular.slice(0, 1);
      else if (yazi === '@a') l = o.oyuncular;
      else l = o.oyuncular.filter(function (p) { return p._.uuid === yazi || p._.ad.toLowerCase() === String(yazi).toLowerCase(); }).slice(0, 1);
      return l.length === 1 ? { ozne: l[0], defter: l[0]._.defter } : null;
    },

    /** Bir komut satırı. yetkili: komutu yazan op. Bizim işlemediğimiz komut taklit oyunun kendi komutlarına gider. */
    komut: function (yazi, kim, yetkili) {
      yazi = String(yazi).trim().replace(/^\//, '');
      var p = yazi.split(/\s+/), self = this, o = this.o;
      if (p[0] !== 'mp') return o.komut(yazi, yetkili ? null : kim);
      if (!yetkili) { o.yay({ t: 'komut', yazi: yazi, sonuc: 0, yetkisiz: true }); return 0; }
      o.yay({ t: 'komut', yazi: yazi, sonuc: 1, bilinen: true });
      var dal = Sistem.KOMUT[p[1]], alt = dal && dal[p[2]];
      function yanlis(m) { self.bildir('§c' + m); return 0; }
      if (!dal) return yanlis(p[1] ? '"' + p[1] + '" diye bir /mp alt komutu yok. Olanlar: ' + Object.keys(Sistem.KOMUT).join(', ') : 'Kullanım: /mp <' + Object.keys(Sistem.KOMUT).join('|') + '>');
      if (!alt) return yanlis('Kullanım: /mp ' + p[1] + ' <' + Object.keys(dal).join('|') + '>');
      var arg = p.slice(3);
      if (arg.length < alt.en) return yanlis('Kullanım: /mp ' + p[1] + ' ' + p[2] + ' ' + alt.kullanim);
      return alt.yap.call(this, arg, kim, yanlis);
    }
  };

  /** Tetikleyici türleri. Her biri this = Sistem ile çağrılır. */
  Sistem.TETIK = {
    command: function (t, b) { if (t.komut) this.komut(this.doldur ? this.doldur(t.komut, b) : t.komut, b.ozne, true); },
    sound: function (t, b) {
      if (!t.ses) return;
      var v = t.hedef && t.hedef !== 'global' ? this.varlik('player', b) : null;
      if (!v && t.hedef && t.hedef !== 'global') return;
      this.o.yay({ t: 'ses', kim: v ? v._.uuid : null, ad: T.kisa(t.ses), perde: 1 });
    },
    script: function (t, b) {
      if (t.satirici && t.kod) {
        // Satır içi kod fonksiyon istemez: Mappet onu olduğu gibi çalıştırır, c hazırdır.
        var s = D.derle('function __satirici(c) {' + t.kod + '\n}', this.o), c = this.o.olay(b.ozne, b.deger, b.nesne, 'main'), h = s.hata || s.cagir('__satirici', [c]);
        if (h) this.hataYaz('(inline-trigger)', '', h); else if (c._.iptal.oldu) b.iptal = true;
      }
      if (!t.ad) return;
      if (this.calistir(t.ad, (t.fonksiyon || '').trim(), b).yok) this.not('Tetikleyici "' + t.ad + '" scriptini aradı, bulamadı. Gerçek Mappet bunu oyunda söylemez.');
    },
    item: function (t, b) {
      var p = this.varlik(t.hedef || 'subject', b), e = t.esya && (Sistem.esya ? Sistem.esya(t.esya) : T.esya(t.esya.id, t.esya.n || 1));
      if (!e || e.isEmpty() || !p || !p.isPlayer()) { b.iptal = true; return; }
      if (t.mod === 'ver') { p.giveItem(e); return; }
      var y = p._.env._.y, var_ = 0, kalan = e._.n;
      y.forEach(function (s) { if (s && s._.id === e._.id) var_ += s._.n; });
      // Yetmiyorsa hiçbir şey alınmaz ve arkadaki tetikleyiciler çalışmaz.
      if (var_ < kalan) { b.iptal = true; return; }
      for (var i = 0; i < y.length && kalan > 0; i++) if (y[i] && y[i]._.id === e._.id) { var n = Math.min(kalan, y[i]._.n); y[i]._.n -= n; kalan -= n; if (!y[i]._.n) y[i] = null; }
      this.o.kirli = true;
    },
    state: function (t, b) {
      var d = this.defter(t.hedef, b), s = Number(t.deger), sayi = String(t.deger === undefined ? 0 : t.deger).trim() !== '' && !isNaN(s);
      if (!d || !t.anahtar) return;
      if (t.mod === 'ekle' && sayi) d.add(t.anahtar, s);
      else if (t.mod === 'kaldir') d.reset(t.anahtar);
      else if (sayi) d.setNumber(t.anahtar, s); else d.setString(t.anahtar, String(t.deger));
    }
  };

  function deger(v) { return typeof v === 'number' ? v.toFixed(1) === String(v) || v % 1 ? String(v) : v.toFixed(1) : v; }   // Java'da 10 sayısı 10.0 diye yazılır

  /** /mp alt komutları: en = en az bilgi sayısı, yap(bilgiler, yazan, yanlis). */
  Sistem.KOMUT = {
    script: {
      exec: {
        en: 2, kullanim: '<hedef> <script> [fonksiyon] [veri]', yap: function (a, kim, yanlis) {
          var h = this.hedefBul(a[0], kim), f = a[2] || 'main', s;
          if (!h) return yanlis('"' + a[0] + '" bulunamadı. İlk sıra hedefindir: @p, @s, oyuncu adı ya da ~');
          s = this.calistir(a[1], f, this.baglam(h.ozne));
          if (s.yok) return yanlis('"' + a[1] + '" kimlikli script eksik ya da "' + f + '" fonksiyonu yok.');
          if (s.hata) return yanlis('"' + a[1] + '" kimlikli script çalıştırılamadı: ' + (s.hata.satir ? s.hata.satir + '. satır, ' : '') + s.hata.mesaj);
          return 1;
        }
      },
      list: {
        en: 0, kullanim: '', yap: function () {
          var l = Object.keys(this.k.scripts || {}), self = this;
          this.bildir('Scriptler: §7' + l.length + '§f, durdurulmuş: §70§f.');
          l.forEach(function (ad) { var n = (self.hatalar[ad] || []).length; self.bildir('§7- §f' + ad + (n ? ' §7(§c' + n + '§7 hata)' : '')); });
          return 1;
        }
      },
      errors: {
        en: 0, kullanim: '[script]', yap: function (a) {
          var self = this, l = a[0] ? this.hatalar[a[0]] : null, adlar = Object.keys(this.hatalar);
          if (a[0]) {
            if (!l) this.bildir('§7' + a[0] + '§f scriptinin hatası yok.');
            else {
              this.bildir('Son §7' + l.length + '§f hata, §7' + a[0] + '§f, eskiden yeniye:');
              l.forEach(function (h) { self.bildir('§7' + Math.round((self.o.tick - h.tick) / 20) + ' sn önce, ' + h.fonksiyon + '() satır ' + (h.satir || '?') + ': §f' + h.mesaj); });
            }
          } else if (!adlar.length) this.bildir('Sunucu açıldığından beri script hatası yok.');
          else this.bildir('Hatası olan script: §7' + adlar.join(', ') + '§f. Birini görmek için §7/mp script errors <id>§f yazın.');
          return 1;
        }
      }
    },
    state: {
      set: {
        en: 3, kullanim: '<hedef> <anahtar> <değer>', yap: function (a, kim, yanlis) {
          var h = this.hedefBul(a[0], kim), v = a.slice(2).join(' ');
          if (!h) return yanlis('Genel veya oyuncu durumları "' + a[0] + '" bulunamadı!');
          if (!isNaN(Number(a[2]))) h.defter.setNumber(a[1], Number(a[2])); else h.defter.setString(a[1], v);
          this.bildir('Anahtarı §7' + a[1] + '§f olan değer §7' + deger(h.defter._.d[a[1]]) + '§r olarak ayarlandı.');
          return 1;
        }
      },
      add: { en: 3, kullanim: '<hedef> <anahtar> <sayı>', yap: function (a, kim, yanlis) { return ekle.call(this, a, kim, yanlis, 1); } },
      sub: { en: 3, kullanim: '<hedef> <anahtar> <sayı>', yap: function (a, kim, yanlis) { return ekle.call(this, a, kim, yanlis, -1); } },
      print: {
        en: 1, kullanim: '<hedef>', yap: function (a, kim, yanlis) {
          var h = this.hedefBul(a[0], kim), self = this;
          if (!h) return yanlis('Genel veya oyuncu durumları "' + a[0] + '" bulunamadı!');
          var d = h.defter._.d, l = Object.keys(d);
          this.bildir('Durumlar (§7' + a[0] + '§r):');
          l.forEach(function (k) { self.bildir(k + ' ' + (typeof d[k] === 'string' ? '(s)' : '(n)') + ' §7=§r ' + deger(d[k])); });
          return 1;
        }
      },
      clear: {
        en: 1, kullanim: '<hedef> [anahtar]', yap: function (a, kim, yanlis) {
          var h = this.hedefBul(a[0], kim);
          if (!h) return yanlis('Genel veya oyuncu durumları "' + a[0] + '" bulunamadı!');
          if (a[1]) { h.defter.reset(a[1]); this.bildir('Anahtarı §7' + a[1] + '§f olan değer durumlardan kaldırıldı.'); }
          else { h.defter.clear(); this.bildir('Tüm değerler §7' + a[0] + '§f için durumlardan kaldırıldı.'); }
          return 1;
        }
      }
    }
  };
  function ekle(a, kim, yanlis, isaret) {
    var h = this.hedefBul(a[0], kim), n = Number(a[2]);
    if (!h) return yanlis('Genel veya oyuncu durumları "' + a[0] + '" bulunamadı!');
    if (isNaN(n)) return yanlis('"' + a[2] + '" geçerli bir sayı değil');
    var once = h.defter.getNumber(a[1]);
    h.defter.add(a[1], n * isaret);
    this.bildir('Anahtarı §7' + a[1] + '§f olan değer, §7' + deger(once) + '§r iken §7' + deger(h.defter.getNumber(a[1])) + '§r oldu.');
    return 1;
  }

  /** Sekme tuşu: yazılan komutun son parçası için adaylar. */
  Sistem.prototype.tamamla = function (yazi) {
    var p = String(yazi).replace(/^\//, '').split(' '), son = p[p.length - 1], n = p.length, l = [], kisiler = this.o.oyuncular.map(function (o) { return o._.ad; }), self = this;
    if (n === 1) l = ['mp', 'give', 'say', 'title', 'kill', 'time', 'gamemode'];
    else if (p[0] === 'mp' && n === 2) l = Object.keys(Sistem.KOMUT);
    else if (p[0] === 'mp' && n === 3) l = Object.keys(Sistem.KOMUT[p[1]] || {});
    else if (p[0] === 'mp') {
      var k = (Sistem.KOMUT[p[1]] || {})[p[2]], ne = k ? k.kullanim.split(' ')[n - 4] : null;
      if (ne === '<hedef>' || ne === '[hedef]') l = kisiler.concat(['~', '@p', '@s']);
      else if (/script/.test(ne)) l = Object.keys(this.k.scripts || {});
      else if (/anahtar/.test(ne)) { var h = this.hedefBul(p[3], this.o.ben); l = h ? Object.keys(h.defter._.d) : []; }
      else if (ne === '[fonksiyon]') { var s = (this.k.scripts || {})[p[4]] || ''; s.replace(/^function\s+([\w$]+)/gm, function (_, ad) { l.push(ad); }); }
      else if (ne && Sistem.TAMAMLA[ne]) l = Object.keys(self.k[Sistem.TAMAMLA[ne]] || {});
    } else if (n === 2) l = kisiler.concat(['@p', '@a', '@s']);
    return l.filter(function (x) { return x.toLowerCase().indexOf(son.toLowerCase()) === 0; });
  };
  Sistem.TAMAMLA = {};      // '<npc>' gibi bir bilginin adayları hangi bölümden gelir

  return Sistem;
});
