/* Mappet Bootcamp: panel kopyasının Görevler, Görev zincirleri, Fraksiyonlar ve Üretim masaları bölümleri.
   Alan adları Mappet'in Türkçe dil dosyasındadır. mpanel.js ile mgraf.js'i genişletir. */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit, S = window.BootSimge, A = P.arac, yap = A.yap, dugme = A.dugme, girdi = A.girdi, secmeli = A.secmeli;
  var TUTUM = { aggressive: 'Saldırgan', passive: 'Pasif', friendly: 'Dost' };

  function kart(f, baslik, aciklama) { var k = yap('section', 'mp-kart'); k.append(yap('h3', '', baslik)); if (aciklama) k.append(yap('p', 'mp-bos', aciklama)); f.append(k); return k; }
  /** Bir listenin satırındaki alanların data-p'si karışmasın: hedef/0/alan/n */
  function onek(k, ad) { k.querySelectorAll('[data-p]').forEach(function (e) { e.dataset.p = ad + '/' + e.dataset.p; }); }

  // ---- Eşya listesi: malzemeler, sonuçlar, ödüller ----

  P.ALAN.esyalar = function (v, a, d, kap) {
    var self = this, l = v[a[0]] = v[a[0]] || [], k = yap('div', 'mp-esyalar');
    l.forEach(function (e, i) {
      var s = yap('div', 'mp-esyasatir'), x = P.ALAN.esya.call(self, l, [i, a[1] + ' ' + (i + 1)], d);
      s.append(x, dugme('', 'Kaldır', a[0] + '/' + i + '/sil', function () { l.splice(i, 1); d(true); }));
      x.querySelectorAll('[data-p]').forEach(function (y) { y.dataset.p = a[0] + '/' + i + '/' + y.dataset.p.split('/').pop(); });
      k.append(s);
    });
    k.append(dugme('mp-arti', '+ ' + (a[3] || 'Eşya ekle'), a[0] + '+', function () { l.push({ id: '', n: 1 }); d(true); self.odak(a[0] + '/' + (l.length - 1) + '/id'); }));
    kap.append(k); return null;
  };

  // ---- Görev ----

  var VARLIK = ['minecraft:zombie', 'minecraft:skeleton', 'minecraft:spider', 'minecraft:creeper', 'minecraft:cow', 'minecraft:pig', 'minecraft:sheep', 'minecraft:chicken', 'mappet:npc'];
  P.ALAN.varlik = function (v, a, d) {
    var s = v[a[0]], l = [['', '(seçilmedi)']].concat(VARLIK.map(function (x) { return [x, x === 'mappet:npc' ? 'Mappet NPC' : S.varlikAdi(x.slice(10))]; }));
    if (s && VARLIK.indexOf(s) < 0) l.push([s, s]);
    return secmeli(l, s, function (y) { v[a[0]] = y; d(true); });
  };
  var HEDEF = {
    oldur: ['Öldürme hedefi', [['varlik', 'Varlık', 'varlik'], ['n', 'Sayı', 'sayi'], ['nbt', 'Eşleşen NBT', 'yazi', '{State:{Id:"haydut"}}', function (h) { return h.varlik === 'mappet:npc' || h.nbt; }], ['mesaj', 'Özel hedef mesajı', 'yazi', '${entity} (${count}/${total})']]],
    topla: ['Toplama hedefi', [['esya', 'Toplanacak eşya yığını', 'esya'], ['yoksay', "NBT'yi yoksay", 'evet'], ['mesaj', 'Özel hedef mesajı', 'yazi', '${name} (${count}/${total})']]],
    durum: ['Durum hedefi', [['kosul', 'İfade', 'kosul'], ['mesaj', 'Özel hedef mesajı', 'yazi', 'boş kalırsa satır boş görünür']]]
  };
  function hedefler(self, f, v) {
    var k = kart(f, 'Hedefler');
    function d(yeniden) { self.degisti(); if (yeniden) self.ciz(); }
    v.hedefler.forEach(function (h, i) {
      var s = yap('fieldset', 'mp-sekil'), b = yap('div', 'mp-sira');
      b.append(yap('strong', '', HEDEF[h.tur][0]), dugme('', 'Kaldır', 'sil', function () { v.hedefler.splice(i, 1); d(true); })); s.append(b);
      self.formCiz(s, HEDEF[h.tur][1], h); onek(s, 'hedef/' + i); k.append(s);
    });
    var e = yap('div', 'mp-turler');
    [['oldur', 'Öldürme hedefi ekle'], ['topla', 'Toplama hedefi ekle'], ['durum', 'Durum hedefi ekle'], ['konus', 'Diyalog okuma hedefi ekle']].forEach(function (x) {
      e.append(dugme('', '+ ' + x[1], 'hedef+/' + x[0], function () {
        var tur = x[0] === 'konus' ? 'durum' : x[0], h = Object.assign({ tur: tur }, K.kopya(K.HEDEF[tur]));
        if (x[0] === 'konus') { h.mesaj = '... ile konuş'; h.kosul = { kip: 'kosul', bloklar: [Object.assign({ tur: 'dialogue', degil: false, veya: false }, K.kopya(P.KOSUL.dialogue[1]))], ifade: 'dialogue_read("...", subject)' }; }
        v.hedefler.push(h); d(true); self.odak('hedef/' + (v.hedefler.length - 1) + '/alan/' + { oldur: 'varlik', topla: 'esya/id', durum: 'mesaj' }[tur]);
      }));
    });
    k.append(e);
  }
  P.FORM.quests = {
    ilk: K.gorev, calistir: ['Görevi kabul et', 'mp quest accept'],
    ciz: function (f, v) {
      this.formCiz(kart(f, 'Genel'), [['baslik', 'Başlık', 'yazi'], ['oyku', 'Görevin açıklaması', 'metin'], ['iptal', 'İptal edilebilir', 'evet'], ['aninda', 'Anında', 'evet'], ['gorunur', 'Görünür', 'evet']], v);
      hedefler(this, f, v);
      this.formCiz(kart(f, 'Ödüller'), [['oduller', 'Ödül eşyaları', 'esyalar', 'Eşya yığını ödülü ekle']], v);
      this.formCiz(kart(f, 'Tetikleyiciler'), [['kabul', 'Kabul edildiğinde', 'tetik'], ['red', 'Reddedildiğinde', 'tetik'], ['bitti', 'Tamamlandığında', 'tetik']], v);
    }
  };

  // ---- Görev zinciri: her kutu bir görev ----

  P.DUGUM.halka = ['Görev', '#d8b93c', [['gorev', 'Görev', 'ad', 'quests'], ['veren', 'Görev sağlayıcı', 'yazi', 'kim veriyor?'], ['alan', 'Görev alıcı', 'yazi', 'kim teslim alıyor?'], ['kendi', 'Otomatik kabul', 'evet'], ['tekrar', 'Yeniden almaya izin ver', 'evet'], ['kosul', 'Koşul', 'kosul']],
    function (g) { return g.gorev && g.gorev + ': ' + (g.veren || '?') + ' > ' + (g.alan || '?'); }];
  P.FORM.chains = { ilk: K.zincir, ciz: function (f, v) { this.grafCiz(f, v, ['halka']); } };

  // ---- Fraksiyon ----

  P.ALAN.iliskiler = function (v, a, d, kap) {
    var self = this, k = yap('div', 'mp-esyalar'), ben = this.secili.factions, bos = Object.keys(this.v.factions || {}).filter(function (x) { return x !== ben && !v.iliski[x]; });
    Object.keys(v.iliski).forEach(function (x) {
      var s = yap('div', 'mp-iliski'), e = secmeli(Object.keys(TUTUM).map(function (t) { return [t, TUTUM[t]]; }), v.iliski[x], function (y) { v.iliski[x] = y; d(); });
      e.dataset.p = 'iliski/' + x; e.setAttribute('aria-label', x + ' fraksiyonuna tutum');
      s.append(yap('strong', '', x), e, dugme('', 'Kaldır', 'iliski/' + x + '/sil', function () { delete v.iliski[x]; d(true); })); k.append(s);
    });
    if (!Object.keys(v.iliski).length) k.append(yap('p', 'mp-bos', 'Henüz ilişki yok.'));
    if (bos.length) {
      var ekle = secmeli([['', '+ Fraksiyon seç...']].concat(bos.map(function (x) { return [x, x]; })), '', function (y) { if (y) { v.iliski[y] = 'passive'; d(true); self.odak('iliski/' + y); } });
      ekle.dataset.p = 'iliski+'; ekle.setAttribute('aria-label', 'İlişki eklenecek fraksiyon'); ekle.className = 'mp-artisec'; k.append(ekle);
    } else k.append(yap('p', 'mp-bos', Object.keys(this.v.factions || {}).length < 2 ? 'İlişki kurmak için ikinci bir fraksiyon oluştur.' : 'Bütün fraksiyonlarla ilişki kuruldu.'));
    kap.append(k); return null;
  };
  P.FORM.factions = {
    ilk: K.fraksiyon,
    ciz: function (f, v) {
      var self = this, k;
      this.formCiz(kart(f, 'Genel'), [['baslik', 'Fraksiyonun başlığı', 'yazi'], ['renk', 'Görünen renk', 'renk'], ['gorunur', 'Görünür', 'kosul']], v);
      this.formCiz(kart(f, 'Puan ve tutumlar'), [['puan', 'Varsayılan puan', 'sayi'], ['oteki', 'Varsayılan tutum', 'secim', TUTUM], ['oyuncu', 'Oyunculara karşı varsayılan tutum', 'secim', TUTUM]], v);
      this.formCiz(kart(f, 'İlişkiler'), [['iliski', 'Öteki fraksiyonlara tutumu', 'iliskiler']], v);
      k = kart(f, 'Puan eşikleri', 'Oyuncunun bu fraksiyondaki puanının anlamı: her aralık için bir başlık, renk ve tutum.');
      var b = dugme('mp-tetik', this.esikAcik ? 'Eşikleri kapat' : 'Kendi ilişkisini yapılandır...', 'esikler', function () { self.esikAcik = !self.esikAcik; self.ciz(); self.odak('esikler'); });
      b.setAttribute('aria-expanded', !!this.esikAcik); k.append(b);
      if (!this.esikAcik) return;
      v.esik.sort(function (x, y) { return x.puan - y.puan; });
      var aralar = [];
      function araYaz() { v.esik.forEach(function (e, i) { aralar[i].textContent = (i ? v.esik[i - 1].puan + ' ile ' : '') + (e.puan - 1) + (i ? ' arası' : ' ve altı') + (i === v.esik.length - 1 ? ', üstü de' : ''); }); }
      v.esik.forEach(function (e, i) {
        var s = yap('fieldset', 'mp-sekil'), u = yap('div', 'mp-sira');
        aralar[i] = yap('strong'); u.append(aralar[i]);
        if (v.esik.length > 1) u.append(dugme('', 'Kaldır', 'sil', function () { v.esik.splice(i, 1); self.degisti(); self.ciz(); }));
        s.append(u); self.formCiz(s, [['baslik', 'Eşik başlığı', 'yazi'], ['renk', 'Eşik rengi', 'renk'], ['puan', 'Eşik puanı', 'sayi'], ['tutum', 'Eşik tutumu', 'secim', TUTUM]], e, null, araYaz); onek(s, 'esik/' + i); k.append(s);
      });
      araYaz();
      k.append(dugme('mp-arti', '+ Eşik ekle', 'esik+', function () { v.esik.push({ puan: v.esik[v.esik.length - 1].puan + 100, tutum: 'passive', baslik: '', renk: '#ffffff' }); self.degisti(); self.ciz(); }));
    }
  };

  // ---- Üretim masası ----

  P.ALAN.tus = function (v, a, d) {
    var i = girdi('text', v[a[0]], function () { }); i.readOnly = true; i.placeholder = 'tıkla, sonra tuşa bas (Esc: kaldır)';
    i.addEventListener('keydown', function (o) { if (o.key === 'Tab') return; o.preventDefault(); o.stopPropagation(); v[a[0]] = o.key === 'Escape' || o.key === 'Backspace' ? '' : o.key.length === 1 ? o.key.toUpperCase() : o.key; i.value = v[a[0]]; d(); });
    return i;
  };
  P.FORM.crafting = {
    ilk: K.masa, calistir: ['Üretim masasını aç', 'mp crafting open'],
    ciz: function (f, v) {
      var self = this, no = this.tarifNo = Math.max(0, Math.min(v.tarif.length - 1, this.tarifNo || 0)), t = v.tarif[no], k, l, ad;
      this.formCiz(kart(f, 'Üretim masası'), [['baslik', 'Üretim masasının başlığı', 'yazi'], ['eylem', '"Üret" düğmesinin başlığı', 'yazi', 'boşsa: Üret']], v);
      k = kart(f, 'Tarifler'); l = yap('div', 'mp-tarifler');
      v.tarif.forEach(function (x, i) {
        var b = dugme('', x.baslik.replace(/§./g, '') || (i + 1) + '. tarif', 'tarif/' + i, function () { self.tarifNo = i; self.ciz(); self.odak('tarif/' + i); }); b.setAttribute('aria-pressed', i === no); l.append(b); if (i === no) ad = b;
      });
      l.append(dugme('mp-arti', '+ Üretim tarifi ekle', 'tarif+', function () { v.tarif.push(K.kopya(K.TARIF)); self.tarifNo = v.tarif.length - 1; self.degisti(); self.ciz(); self.odak('alan/baslik2'); }));
      if (t) l.append(dugme('', 'Geçerli tarifi kaldır', 'tarif-sil', function () { v.tarif.splice(no, 1); self.degisti(); self.ciz(); }));
      k.append(l);
      if (!t) return;
      k = kart(f, 'Tarif');
      this.formCiz(k, [['baslik', 'Tarifin başlığı', 'yazi'], ['aciklama', 'Tarifin açıklaması', 'metin'], ['kategori', 'Kategori', 'yazi', 'boş bırakılabilir']], t, null, function () { ad.textContent = t.baslik.replace(/§./g, '') || (no + 1) + '. tarif'; });
      onek(k, 'tarif');
      this.formCiz(kart(f, 'Eşyalar'), [['girdi', 'Malzemeler', 'esyalar', 'Malzeme ekle'], ['yoksay', "NBT'yi yoksay", 'evet'], ['cikti', 'Sonuç', 'esyalar', 'Sonuç ekle']], t);
      this.formCiz(kart(f, 'Kullanılabilirlik'), [['gorunur', 'Görünür', 'kosul'], ['tus', 'Üretim kısayol tuşu', 'tus'], ['tetik', 'Üretim tetikleyicisi', 'tetik']], t);
    }
  };
  if (P.FORM.dialogues) P.FORM.dialogues.calistir = ['Diyaloğu aç', 'mp dialogue open'];
})();
