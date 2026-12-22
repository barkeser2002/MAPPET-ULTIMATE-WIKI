/* Mappet Bootcamp: görevler ve görev zincirleri.

   quests: { koruyucu: { baslik, oyku, iptal, aninda, gorunur, hedefler: [...], oduller: [eşya...], kabul, red, bitti } }
     hedef: { tur: "oldur", varlik, n, nbt, mesaj } | { tur: "topla", esya, yoksay, mesaj } | { tur: "durum", kosul, mesaj }
   chains: { koy: { dugum: [{ no, tur: "halka", gorev, veren, alan, kendi, tekrar, kosul }], bag: [[1, 2]] } }
   gorevler: ["koruyucu"]     derse başlarken oyuncuda olan görevler

   Kurallar Mappet'in Quest, Quests, QuestChainManager ve EventHandler sınıflarındaki gibidir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./diyalog.js'), require('./taklit.js'), require('./kayit.js'));
  else kur(kok.Sistem, kok.Taklit, kok.Kayit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, T, K) {
  'use strict';

  var P = Sistem.prototype, A = T.arac;

  // ---- Eşya: panelde seçilen { id, n, ad, lore } gerçek eşyaya döner ----

  Sistem.esya = function (e) {
    var y = T.esya(e && e.id || '', e && e.n || 1);
    if (e && (e.ad || (e.lore || []).length)) {
      y._.tag = { d: {} };
      if (e.ad) y.setDisplayName(e.ad); (e.lore || []).forEach(function (s) { y.addLore(s); });
    }
    return y;
  };
  /** yoksay (ignoreNBT): yalnız eşyanın türüne bakılır; değilse adı ve açıklaması da aynı olmalıdır. */
  Sistem.benzer = function (a, b, yoksay) { return !!a && !!b && (yoksay ? a._.id === b._.id : a.equals(b)); };
  Sistem.esyaSay = function (p, e, yoksay) { return p._.env._.y.reduce(function (n, y) { return Sistem.benzer(e, y, yoksay) ? n + y._.n : n; }, 0); };
  Sistem.esyaAl = function (p, e, n, yoksay) {
    var y = p._.env._.y;
    for (var i = 0; i < y.length && n > 0; i++) if (Sistem.benzer(e, y[i], yoksay)) { var a = Math.min(n, y[i]._.n); y[i]._.n -= a; n -= a; if (!y[i]._.n) y[i] = null; }
    p._.o.kirli = true;
  };
  /** Ekranda gösterilecek eşya. */
  Sistem.gosterEsya = function (e) { var y = Sistem.esya(e); return { id: y._.id, n: y._.n, ad: e.ad || '' }; };

  // ---- Oyuncunun görevleri ----

  function gorevler(p) { return p._.gorevler = p._.gorevler || {}; }
  function elde(p, id) { return Object.prototype.hasOwnProperty.call(gorevler(p), id) ? p._.gorevler[id] : null; }

  P.gorevKaydi = function (id) { return (this.k.quests || {})[id] || null; };
  P.gorevVar = function (p, id) { return !!elde(p, id); };
  /** Kaç kez bitirilmiş? Defterdeki satır: quests.<kimlik> */
  P.gorevSayisi = function (p, id) { return p._.defter.getNumber('quests.' + id); };
  P.gorevBitti = function (p, id) { return this.gorevSayisi(p, id) > 0; };

  /** Görevi verir. Oyuncu görevin o anki kopyasını taşır: panelde sonradan yapılan değişiklik ona geçmez. */
  P.gorevAl = function (p, id) {
    var q = this.gorevKaydi(id), self = this, g;
    if (!q || elde(p, id)) return false;
    g = gorevler(p)[id] = { id: id, q: K.kopya(q) };
    // Durum hedefinin sonucu burada hesaplanmaz: ilk state değişikliğini bekler. Mappet de böyledir.
    g.is = g.q.hedefler.map(function (h) { return { n: 0, oldu: false, yazi: h.tur === 'durum' && /\$\{/.test(h.mesaj) ? self.doldur(h.mesaj, self.baglam(p)) : null }; });
    this.o.kirli = true;
    this.o.yay({ t: 'gorev', kim: p._.uuid, ne: 'alindi', id: id });
    this.o.yay({ t: 'yapildi', ad: 'gorev:alindi:' + id });
    this.tetik(g.q.kabul, this.baglam(p), 'quests/' + id + '/kabul');
    return true;
  };
  function hedefTamam(p, h, d) { return h.tur === 'oldur' ? d.n >= h.n : h.tur === 'topla' ? Sistem.esyaSay(p, Sistem.esya(h.esya), h.yoksay) >= h.esya.n : d.oldu; }
  function gorevTamam(p, g) { return g.q.hedefler.every(function (h, i) { return hedefTamam(p, h, g.is[i]); }); }
  P.gorevTamam = function (p, id) { var g = elde(p, id); return !!g && gorevTamam(p, g); };

  /** Görevi bitirir ve ödülü verir. Hedeflere bakmaz: bakmak çağıranın işidir (diyalog bakar, komut ile script bakmaz). */
  P.gorevVer = function (p, id) {
    var g = elde(p, id);
    if (!g) return false;
    delete p._.gorevler[id];
    g.q.hedefler.forEach(function (h) { if (h.tur === 'topla') Sistem.esyaAl(p, Sistem.esya(h.esya), h.esya.n, h.yoksay); });
    g.q.oduller.forEach(function (e) { if (e.id) p.giveItem(Sistem.esya(e)); });
    this.o.kirli = true;
    this.o.yay({ t: 'gorev', kim: p._.uuid, ne: 'bitti', id: id });
    this.o.yay({ t: 'yapildi', ad: 'gorev:bitti:' + id });
    this.tetik(g.q.bitti, this.baglam(p), 'quests/' + id + '/bitti');
    p._.defter.add('quests.' + id, 1); this.o.defter.add('quests.' + id, 1);
    return true;
  };
  P.gorevBirak = function (p, id) {
    var g = elde(p, id);
    if (!g) return false;
    delete p._.gorevler[id]; this.o.kirli = true;
    this.o.yay({ t: 'gorev', kim: p._.uuid, ne: 'birakildi', id: id });
    this.o.yay({ t: 'yapildi', ad: 'gorev:birakildi:' + id });
    this.tetik(g.q.red, this.baglam(p), 'quests/' + id + '/red');
    return true;
  };

  // ---- İlerleme ----

  /** Panelde yazılan NBT parçası varlıkta aynen var mı? NPC kimliği {State:{Id:"haydut"}} içindedir. */
  function nbtUyar(v, yazi) {
    if (!String(yazi || '').trim()) return true;
    var b = { State: { Id: v._.npc || '' }, CustomName: v._.hal ? v._.isim || '' : v._.ad || '' };
    function ic(x, y) { return x && x.d ? !!y && Object.keys(x.d).every(function (k) { return ic(x.d[k], y[k]); }) : x === y; }
    return ic(T.nbtOku(yazi), b);
  }
  function kisa(id) { return String(id || '').replace(/^minecraft:/, ''); }
  P.gorevOldurdu = function (p, v) {
    var gs = gorevler(p), tur = v.isPlayer() ? 'player' : kisa(v.getEntityId()), self = this;
    Object.keys(gs).forEach(function (id) {
      gs[id].q.hedefler.forEach(function (h, i) { if (h.tur === 'oldur' && kisa(h.varlik) === tur && nbtUyar(v, h.nbt)) { gs[id].is[i].n++; self.o.kirli = true; self.o.yay({ t: 'yapildi', ad: 'gorev:sayildi:' + id }); } });
    });
    this.gorevBak(p);
  };
  /** Bir sonraki tickte "Anında" görevlere bakılır. */
  P.gorevBak = function (p) { (this.bakilacak = this.bakilacak || []); if (this.bakilacak.indexOf(p) < 0) this.bakilacak.push(p); };
  P.stateHaber = function (defter) {
    var self = this;
    this.o.oyuncular.forEach(function (p) {
      if (defter !== self.o.defter && defter !== p._.defter) return;
      var gs = gorevler(p), degisti = false;
      Object.keys(gs).forEach(function (id) {
        gs[id].q.hedefler.forEach(function (h, i) {
          if (h.tur !== 'durum') return;
          var d = gs[id].is[i], b = self.baglam(p), s = self.kosulTutar(h.kosul, b, false);
          if (/\$\{/.test(h.mesaj)) { d.yazi = self.doldur(h.mesaj, b); degisti = true; }
          if (s !== d.oldu) { d.oldu = s; degisti = true; }
        });
      });
      if (degisti) { self.o.kirli = true; self.gorevBak(p); }
    });
  };
  var eskiOlum = P.olum;
  P.olum = function (v, vuran) {
    var o = this.o;
    if (o.canavarlar && vuran && !v.isPlayer()) {      // canavarlı derslerde iskelet kemik düşürür
      var d = { skeleton: 'bone' }[v._.tur], e;
      if (d) { e = o.varlikEkle('item', v._.x, v._.y + 0.3, v._.z); e._.esya = T.esya(d, 2); e._.dusen = o.tick; }
    }
    eskiOlum.call(this, v, vuran);
    if (vuran && vuran.isPlayer()) this.gorevOldurdu(vuran, v);
  };
  /** Yerden eşya alındı (npc.js çağırır). Script ya da komutla verilen eşya buraya uğramaz. */
  P.yerdenAldi = function (p, e) { this.genel('player_item_pickup', p); this.gorevBak(p); };

  Sistem.TIK.push(function () {
    var l = this.bakilacak || [], self = this;
    this.bakilacak = [];
    l.forEach(function (p) { Object.keys(gorevler(p)).forEach(function (id) { var g = elde(p, id); if (g && g.q.aninda && gorevTamam(p, g)) self.gorevVer(p, id); }); });
  });

  // ---- Ekranda görünen hali ----

  /** Hedefin satırı: { kalip, id, n, cok }. kalip içindeki ${ad} yerine sayfa eşyanın ya da varlığın Türkçe adını koyar. */
  P.hedefYazisi = function (p, h, d) {
    var cok = h.tur === 'oldur' ? h.n : h.esya && h.esya.n, n;
    if (h.tur === 'durum') return { kalip: d && d.yazi !== null ? d.yazi : h.mesaj };
    n = Math.min(cok, h.tur === 'oldur' ? d ? d.n : 0 : Sistem.esyaSay(p, Sistem.esya(h.esya), h.yoksay));
    return {
      kalip: h.mesaj ? h.mesaj.replace(h.tur === 'oldur' ? '${entity}' : '${name}', '${ad}').replace('${count}', n).replace('${total}', cok) : '${ad} ' + (h.tur === 'oldur' ? 'öldür' : 'topla') + ' (' + n + '/' + cok + ')',
      tur: h.tur, id: h.tur === 'oldur' ? kisa(h.varlik) : h.esya.id, ad: h.tur === 'topla' ? h.esya.ad || '' : '', n: n, cok: cok
    };
  };
  /** Bir görevin kartı. Oyuncuda varsa onun kopyası ve ilerlemesi gösterilir. */
  P.gorevKarti = function (p, id) {
    var g = elde(p, id), q = g ? g.q : this.gorevKaydi(id), self = this, b = this.baglam(p);
    if (!q) return null;
    return {
      id: id, baslik: this.doldur(q.baslik, b), oyku: q.oyku, iptal: q.iptal, gorunur: g && g.gorunur !== undefined ? g.gorunur : q.gorunur, tamam: !!g && gorevTamam(p, g),
      hedefler: q.hedefler.map(function (h, i) { return Object.assign(self.hedefYazisi(p, h, g && g.is[i]), { tamam: !!g && hedefTamam(p, h, g.is[i]) }); }),
      oduller: q.oduller.filter(function (e) { return e.id; }).map(Sistem.gosterEsya)
    };
  };
  P.gorevKartlari = function (p) { var self = this; return Object.keys(gorevler(p)).map(function (id) { return self.gorevKarti(p, id); }); };

  // ---- Zincir: hangi görev şimdi sunulur? ----

  /** kisi: diyalog düğümündeki "Özne". Dönen: [{ id, durum: "sunulur" | "suruyor" | "bitti" }] */
  P.zincirBak = function (id, p, kisi) {
    var z = (this.k.chains || {})[id], self = this, c = { liste: [], iptal: false, derin: 0, biten: 0, once: 0 }, b = this.baglam(p);
    if (!z) return c.liste;
    function alt(no) { return z.bag.filter(function (x) { return x[0] === no; }).map(function (x) { return z.dugum.filter(function (g) { return g.no === x[1]; })[0]; }).filter(Boolean); }
    function alir(g, kez) {
      if (kisi !== g.veren || !self.kosulTutar(g.kosul, b, true)) return false;
      if (g.tekrar) return c.derin === 0 ? kez === 0 : kez < c.once;
      return kez === 0 && c.derin === c.biten;
    }
    function ver(g) {
      if (!g.kendi) return { id: g.gorev, durum: 'sunulur' };
      self.gorevAl(p, g.gorev);
      return { id: g.gorev, durum: 'suruyor' };
    }
    function in_(g) {
      var kez = self.gorevSayisi(p, g.gorev), bilgi = null, derin, biten;
      if (elde(p, g.gorev)) {
        if (self.gorevTamam(p, g.gorev)) { if (kisi !== g.alan) { c.iptal = true; return; } bilgi = { id: g.gorev, durum: 'bitti' }; }
        else if (kisi === g.veren) bilgi = { id: g.gorev, durum: 'suruyor' };
      }
      if (!bilgi && self.gorevKaydi(g.gorev) && alir(g, kez)) bilgi = ver(g);
      if (bilgi) { c.liste.push(bilgi); c.iptal = true; return; }
      derin = c.derin; biten = c.biten; c.iptal = false;
      alt(g.no).forEach(function (x) { c.derin = derin + 1; c.biten = biten + (kez > 0 ? 1 : 0); c.once = kez; in_(x); });
    }
    z.dugum.filter(function (g) { return !z.bag.some(function (x) { return x[1] === g.no; }); }).forEach(function (g) {
      var n = c.liste.length;
      in_(g);
      if (g.tekrar && !c.iptal && c.derin > 0 && c.derin === c.biten && n === c.liste.length && self.kosulTutar(g.kosul, b, true) && self.gorevKaydi(g.gorev)) c.liste.push(ver(g));
      c.derin = c.biten = c.once = 0;
    });
    return c.liste;
  };

  /** Diyalogdaki görev ya da zincir düğümünün ekranı (diyalog.js çağırır). */
  P.gorevSun = function (p, c) {
    var self = this, l;
    if (c.zincir) {
      l = this.zincirBak(c.zincir.zincir, p, this.doldur(c.zincir.kisi, c.b));
      if (!(this.k.chains || {})[c.zincir.zincir]) this.not('Diyalogdaki zincir düğümünde görev zinciri seçilmemiş.');
    } else l = this.gorevKaydi(c.gorev.gorev) ? [{ id: c.gorev.gorev, durum: elde(p, c.gorev.gorev) ? this.gorevTamam(p, c.gorev.gorev) ? 'bitti' : 'suruyor' : 'sunulur' }] : [];
    c.sunulan = l;
    return { tek: !c.zincir, liste: l.map(function (x) { return Object.assign({ durum: x.durum }, self.gorevKarti(p, x.id)); }) };
  };
  /** Kabul et / Tamamla düğmeleri ve günlükteki "Görevi bırak". */
  Sistem.IS.gorev = function (i) {
    var p = this.o.ben, c = p._.konusan, g = p._.konusma, s = c && (c.sunulan || []).filter(function (x) { return x.id === i.id; })[0], e = elde(p, i.id);
    if (i.is === 'birak') return e && e.q.iptal ? this.gorevBirak(p, i.id) : false;
    if (i.is === 'gorunur') { if (e) { e.gorunur = !!i.deger; this.o.kirli = true; } return !!e; }
    if (!s) return false;
    if (s.durum === 'sunulur') { this.gorevAl(p, i.id); s.durum = 'suruyor'; }
    else if (s.durum === 'bitti' && this.gorevTamam(p, i.id)) {
      this.gorevVer(p, i.id);
      if (p._.konusan !== c) return true;
      if (c.gorev) return this.yanitSec(p, -1);       // tek görev düğümü: ekran "Geri"ye basılmış gibi ilerler
      g.gorevler = this.gorevSun(p, c);
      this.o.kirli = true; return true;
    }
    g.gorevler.liste.forEach(function (x) { if (x.id === i.id) Object.assign(x, this.gorevKarti(p, i.id), { durum: s.durum }); }, this);
    this.o.kirli = true;
    return true;
  };
  Sistem.IS.gunluk = function () { var b = this.genel('player_journal', this.o.ben); if (!b.iptal) this.o.yay({ t: 'gunluk' }); return b; };

  // ---- Komut ve script ----

  function gorevKomutu(is, ileti) {
    return {
      en: 2, kullanim: '<hedef> <görev>', yap: function (a, kim, yanlis) {
        var h = this.hedefBul(a[0], kim);
        if (!h || !h.ozne || !h.ozne.isPlayer()) return yanlis('"' + a[0] + '" oyuncusu bulunamadı');
        if (!this.gorevKaydi(a[1])) return yanlis('Görev veritabanında "' + a[1] + '" kimlikli görev bulunamadı!');
        if (is === 'gorevAl' && this.gorevVar(h.ozne, a[1])) { this.not('"' + a[1] + '" görevi zaten sende. Panelde sonradan yaptığın değişiklik sendeki kopyaya geçmez: önce /mp quest decline @p ' + a[1] + ' ile bırak, sonra yeniden al.'); return 0; }
        if (!this[is](h.ozne, a[1])) return 0;
        this.bildir('§7' + a[1] + '§f kimlikli görev, §7' + h.ozne._.ad + '§f ' + ileti); return 1;
      }
    };
  }
  Sistem.KOMUT.quest = { accept: gorevKomutu('gorevAl', 'oyuncusuna verildi.'), complete: gorevKomutu('gorevVer', 'oyuncusu tarafından zorla tamamlandı.'), decline: gorevKomutu('gorevBirak', 'oyuncusundan kaldırıldı.') };
  Sistem.TAMAMLA['<görev>'] = 'quests';

  var Gorevler = A.sinif('IMappetQuests', {
    has: function (id) { return this._.s.gorevVar(this._.p, String(id)); },
    add: function (id) { return this._.s.gorevAl(this._.p, String(id)); },
    isComplete: function (id) { return this._.s.gorevTamam(this._.p, String(id)); },
    complete: function (id) { return this._.s.gorevVer(this._.p, String(id)); },
    decline: function (id) { return this._.s.gorevBirak(this._.p, String(id)); },
    getIds: function () { return new A.JavaListe(Object.keys(gorevler(this._.p))); }
  });
  A.Oyuncu.getQuests = function () { return A.yeni(Gorevler, { s: this._.o.sistem || bosSistem(this._.o), p: this }); };
  function bosSistem(o) { return new Sistem(o, {}); }

  Sistem.KUR.push(function () {
    var self = this;
    if (this.gorevHazir) return;
    this.gorevHazir = true;
    (this.k.gorevler || []).forEach(function (id) { self.gorevAl(self.o.ben, id); });
  });

  // ---- Ekrana giden ekler (taklit.js, anlik) ----

  P.ekler = function (p) { return { gorevler: this.gorevKartlari(p), taraflar: this.tarafKartlari ? this.tarafKartlari(p) : [], masa: p._.masa && this.masaGoster ? this.masaGoster(p, p._.masa.id) : null }; };
  return Sistem;
});
