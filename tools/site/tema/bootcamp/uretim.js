/* Mappet Bootcamp: üretim masaları.

   crafting: { demirci: { baslik, eylem, tarif: [{ baslik, aciklama, kategori, girdi: [eşya], cikti: [eşya], yoksay: true, gorunur, tus, tetik }] } }

   Kurallar Mappet'in CraftingTable ve CraftingRecipe sınıflarındaki gibidir: görünmeyen tarifler masa açılırken ayıklanır,
   malzeme yetiyorsa alınır, sonuç verilir, sonra tetikleyici çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taraf.js'), require('./taklit.js'), require('./kayit.js'));
  else kur(kok.Sistem, kok.Taklit, kok.Kayit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, T, K) {
  'use strict';

  var P = Sistem.prototype;

  /** Masayı oyuncu için açar. b: diyalogdan açıldıysa onun bağlamı (tetikleyicinin öznesi oradan gelir). */
  P.masaAc = function (p, id, b) {
    var m = (this.k.crafting || {})[id], self = this, o = this.baglam(p);
    if (!m) { if (b) this.not('Diyalogdaki üretim düğümünde masa seçilmemiş.'); return null; }
    p._.masa = { id: id, no: this.o.sayac++, b: b || null, k: K.kopya(m) };
    p._.masa.k.tarif = p._.masa.k.tarif.filter(function (t) { return self.kosulTutar(t.gorunur, o, true); });
    this.o.kirli = true;
    this.o.yay({ t: 'yapildi', ad: 'masa:acildi:' + id });
    return this.masaGoster(p, id);
  };
  P.masaKapat = function (p) { if (!p._.masa) return false; p._.masa = null; this.o.kirli = true; return true; };

  /** Her tarif satırı kendi eşyasını ister; aynı eşya iki satırda da geçiyorsa toplamı gerekir. */
  function yeter(p, t) {
    var y = p._.env._.y.map(function (e) { return e ? { e: e, n: e._.n } : null; });
    return t.girdi.every(function (g) {
      if (!g.id) return true;
      var ist = Sistem.esya(g), n = g.n || 1;
      y.forEach(function (s) { if (s && n > 0 && Sistem.benzer(ist, s.e, t.yoksay)) { var a = Math.min(n, s.n); s.n -= a; n -= a; } });
      return n <= 0;
    });
  }
  P.masaGoster = function (p) {
    var a = p._.masa, m = a && a.k;
    if (!m) return null;
    return {
      no: a.no, id: a.id, baslik: m.baslik, eylem: m.eylem, tarif: m.tarif.map(function (t, i) {
        return {
          no: i, baslik: t.baslik, aciklama: t.aciklama, kategori: t.kategori, tus: t.tus, yeter: yeter(p, t), cikti: t.cikti.filter(function (e) { return e.id; }).map(Sistem.gosterEsya),
          girdi: t.girdi.filter(function (e) { return e.id; }).map(function (e) { return Object.assign(Sistem.gosterEsya(e), { var_: Sistem.esyaSay(p, Sistem.esya(e), t.yoksay) }); })
        };
      })
    };
  };
  /** Üret düğmesi. Malzeme yetmiyorsa hiçbir şey olmaz. */
  P.uret = function (p, i) {
    var a = p._.masa, t = a && a.k.tarif[i];
    if (!t || !yeter(p, t)) return false;
    t.girdi.forEach(function (g) { if (g.id) Sistem.esyaAl(p, Sistem.esya(g), g.n || 1, t.yoksay); });
    t.cikti.forEach(function (e) { if (e.id) p.giveItem(Sistem.esya(e)); });
    this.o.yay({ t: 'ses', kim: p._.uuid, ad: 'entity.item.pickup', perde: 1 });
    this.o.yay({ t: 'yapildi', ad: 'uretildi:' + a.id + ':' + (t.baslik || i) });
    this.tetik(t.tetik, a.b ? this.baglam(a.b.ozne, a.b.nesne, a.b.deger) : this.baglam(p), 'crafting/' + a.id + '/' + i);
    if (p._.konusma && p._.konusma.masa) p._.konusma.masa = this.masaGoster(p);
    this.o.kirli = true;
    return true;
  };
  Sistem.IS.uret = function (i) { return this.uret(this.o.ben, i.no); };

  var bul = function (s, id, yanlis) {
    var m = (s.k.crafting || {})[id];
    if (!m) { yanlis('"' + id + '" kimlikli üretim masası bulunamadı!'); return null; }
    if (!m.tarif.length) { yanlis('"' + id + '" kimlikli üretim masası boş (0 tarifi var)!'); return null; }
    return m;
  };
  Sistem.KOMUT.crafting = {
    open: {
      en: 2, kullanim: '<hedef> <masa>', yap: function (a, kim, yanlis) {
        var h = this.hedefBul(a[0], kim);
        if (!h || !h.ozne || !h.ozne.isPlayer()) return yanlis('"' + a[0] + '" oyuncusu bulunamadı');
        if (!bul(this, a[1], yanlis)) return 0;
        this.masaAc(h.ozne, a[1]); return 1;
      }
    },
    drop: {
      en: 1, kullanim: '<masa> [sıra]', yap: function (a, kim, yanlis) {
        var m = bul(this, a[0], yanlis), t = m && m.tarif[Math.max(0, Math.min(m.tarif.length - 1, Number(a[1]) || 0))], b = kim ? kim._ : { x: 0.5, y: 64, z: 0.5 }, o = this.o;
        if (!t) return 0;
        t.cikti.forEach(function (e) { if (e.id) { var v = o.varlikEkle('item', b.x, b.y + 0.3, b.z + 1.8); v._.esya = Sistem.esya(e); v._.dusen = o.tick; } });
        return 1;
      }
    }
  };
  Sistem.TAMAMLA['<masa>'] = 'crafting';
  // Masanın yaptığı değişiklik açık masaya geçmez; panelde kayıt değişince masa kapanır.
  Sistem.KUR.push(function () { this.o.oyuncular.forEach(function (p) { p._.masa = null; }); });
  return Sistem;
});
