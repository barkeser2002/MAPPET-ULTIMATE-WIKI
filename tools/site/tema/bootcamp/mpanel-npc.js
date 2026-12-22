/* Mappet Bootcamp: panel kopyasının NPC bölümü, dünyadaki NPC'nin düzenleyicisi ve NPC aracının ekranı.
   Sekme ve alan adları Mappet'in Türkçe dil dosyasındadır. mpanel.js'i genişletir. */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit, A = P.arac, yap = A.yap, dugme = A.dugme, girdi = A.girdi, secmeli = A.secmeli;

  /** Sekmeler: [ad, alanlar]. Kart başlıkları 'kart' türündedir. */
  var SEKME = [
    ['Genel', [['morph', "NPC'nin morph'u", 'morph'], ['golge', 'Gölge boyutu', 'sayi'], ['fraksiyon', 'Fraksiyon', 'ad', 'factions'], ['dusen', "NPC'den düşenler", 'dusen'], ['xp', 'Düşen XP', 'sayi'], ['yercekimsiz', 'Yerçekimi yok', 'evet']]],
    ['Meta', [['benzersiz', 'Benzersiz', 'evet'], ['yol', 'Yol bulma mesafesi', 'sayi']]],
    ['Can', [['enCokCan', 'Maks. HP', 'sayi'], ['can', 'Başlangıç HP', 'sayi'], ['yenGecikme', 'HP yenilenme gecikmesi', 'sayi'], ['yenSiklik', 'HP yenilenme sıklığı', 'sayi']]],
    ['Hasar', [['hasar', 'Hasar', 'sayi'], ['hasarGecikme', 'Hasar gecikmesi', 'sayi'], ['yedek', 'Yedek mesafe', 'sayi'], ['dusme', 'Düşme hasarı', 'evet'], ['ates', 'Ateş hasarı', 'evet'], ['yenilmez', 'Yenilmez', 'evet'], ['oldurulur', 'Öldürülebilir', 'evet']]],
    ['Hareket', [['hiz', 'Hız', 'sayi'], ['ziplama', 'Zıplama gücü', 'sayi'], ['nobet', 'Nöbet noktası', 'evet'], ['nobetYeri', 'Nöbetin yeri', 'konum', '', function (v) { return v.nobet; }], ['nobetYaricap', 'Nöbet yarıçapı', 'sayi', '', function (v) { return v.nobet; }],
      ['takip', 'Hedefi takip et', 'yazi', 'oyuncu adı ya da @p'], ['devriye', 'Devriye noktaları', 'devriye'], ['dongu', 'Döngüsel devriye', 'evet'], ['yuzer', 'Yüzebilir', 'evet'], ['kipirdamaz', 'Hareket ettirilemez', 'evet']]],
    ['Davranış', [['bak', 'Oyuncuya bak', 'evet'], ['etraf', 'Etrafa bak', 'evet'], ['dolas', 'Dolaş', 'evet'], ['hepDolas', 'Her zaman dolaş', 'evet'], ['ucar', 'Uçabilir (deneysel)', 'evet'], ['ganimet', 'Ganimet toplayabilir', 'evet'], ['binilir', 'Yönlendirilebilir', 'evet'],
      ['baslatma', 'NPC başlatma tetikleyicisi', 'tetik'], ['etkilesim', 'NPC etkileşim tetikleyicisi', 'tetik'], ['hasarAldi', 'NPC hasar alma tetikleyicisi', 'tetik'], ['oldu', 'NPC ölüm tetikleyicisi', 'tetik'], ['tik', 'NPC tik tetikleyicisi', 'tetik'], ['hedefAldi', 'NPC hedef alma tetikleyicisi', 'tetik'], ['carpisma', 'NPC çarpışma tetikleyicisi', 'tetik']]],
    ['Yeniden doğma', [['dogar', 'Yeniden doğma', 'evet'], ['dogGecikme', 'Gecikme', 'sayi'], ['dogKoordinat', 'Koordinatlarda yeniden doğma', 'evet'], ['dogYeri', 'Doğacağı yer', 'konum', '', function (v) { return v.dogKoordinat; }], ['ayniUuid', 'Aynı UUID ile yeniden doğma', 'evet'], ['dogdu', 'NPC yeniden doğma tetikleyicisi', 'tetik']]]
  ];

  /** Bir halin sekmeli formu. Panelde de dünyadaki NPC'de de aynıdır. */
  P.prototype.halCiz = function (f, hal, id) {
    var self = this, no = this.npcSekme || 0, s = yap('div', 'mp-sekmeler'), ic = yap('div', 'mp-sekme');
    s.setAttribute('role', 'tablist');
    SEKME.forEach(function (x, i) {
      var d = dugme('', x[0], 'sekme/' + i, function () { self.npcSekme = i; self.ciz(); self.odak('sekme/' + i); }); d.setAttribute('role', 'tab'); d.setAttribute('aria-selected', i === no); s.append(d);
    });
    if (no === 1) { var a = yap('div', 'mp-alan'); a.append(yap('span', '', 'NPC kimliği'), yap('code', '', id || '(yok)')); ic.append(a); }
    this.formCiz(ic, SEKME[no][1], hal);
    f.append(s, ic);
    var su = s.querySelector('[aria-selected="true"]'); if (s.scrollWidth > s.clientWidth) s.scrollLeft = su.offsetLeft - s.clientWidth / 2 + su.offsetWidth / 2;
  };

  P.FORM.npcs = {
    ilk: K.npc,
    ciz: function (f, v, ad) {
      var self = this, secili = this.npcDurum = v.durumlar[this.npcDurum] ? this.npcDurum : v.durumlar['default'] ? 'default' : Object.keys(v.durumlar)[0], b = yap('div', 'mp-npcdurum'), l = Object.keys(v.durumlar);
      var d = dugme('mp-tetik', 'Durum: ' + (secili || 'yok'), 'durumlar', function () { self.durumAcik = !self.durumAcik; self.ciz(); self.odak('durumlar'); });
      d.setAttribute('aria-expanded', !!this.durumAcik); b.append(d);
      if (this.durumAcik) {
        var k = yap('div', 'mp-durumsec');
        k.append(yap('strong', '', 'NPC durumları'));
        l.forEach(function (x) { var e = dugme('', x, 'npcdurum/' + x, function () { self.npcDurum = x; self.durumAcik = false; self.ciz(); self.odak('durumlar'); }); e.setAttribute('aria-pressed', x === secili); k.append(e); });
        var alt = yap('div', 'mp-ekle');
        alt.append(dugme('mp-arti', 'Durum ekle...', 'durum/ekle', function () { sor('Yeni NPC durumu için bir ad yazın:', '', function (y) { v.durumlar[y] = K.kopya(K.HAL); }); }),
          dugme('', 'Bu durumu kopyala', 'durum/kopyala', function () { sor('Yapıştırılan NPC durumu için bir ad yazın:', '', function (y) { v.durumlar[y] = K.kopya(v.durumlar[secili]); }); }));
        if (secili !== 'default') alt.append(dugme('', 'Yeniden adlandır...', 'durum/adlandir', function () { sor('Bu NPC durumu için yeni bir ad yazın:', secili, function (y) { v.durumlar[y] = v.durumlar[secili]; delete v.durumlar[secili]; }); }), dugme('', 'Seçili durumu kaldır', 'durum/kaldir', function () { delete v.durumlar[secili]; self.npcDurum = 'default'; self.degisti(); self.ciz(); }));
        k.append(alt); b.append(k);
      }
      function sor(baslik, ilk, yapilacak) {
        var form = yap('form', 'mp-sor'), i = girdi('text', ilk, function () { }), e = yap('label', '', baslik), t = dugme('mp-tamam', 'Tamam', 'tamam'); i.maxLength = 30; i.dataset.p = 'ad'; t.type = 'submit'; e.append(i); form.append(e, t);
        form.addEventListener('submit', function (o) { o.preventDefault(); var y = i.value.trim(); if (!y || v.durumlar[y] && y !== ilk) return; if (y !== ilk) yapilacak(y); self.npcDurum = y; self.durumAcik = false; self.degisti(); self.ciz(); self.odak('durumlar'); });
        b.replaceChildren(form); i.focus();
      }
      f.append(b);
      if (secili) this.halCiz(f, v.durumlar[secili], ad); else f.append(yap('p', 'mp-bos', "Bu NPC'nin düzenlenecek durumu yok. Eklemek için yukarıdaki Durum düğmesini kullan."));
    }
  };

  // ---- Alan türleri: konum, devriye noktaları, düşen eşyalar ----

  function konumAl(self) { var d = self.s.oyun && self.s.oyun(), b = d && d.ben; return b ? [Math.floor(b.x), Math.floor(b.y + 0.01), Math.floor(b.z)] : [0, 64, 0]; }
  function konumKutusu(self, l, p, d) {
    var r = yap('div', 'mp-uclu');
    ['X', 'Y', 'Z'].forEach(function (e, i) { var g = girdi('number', l[i], function (y) { if (y !== '' && !isNaN(Number(y))) { l[i] = Number(y); d(); } }); g.step = 'any'; g.dataset.p = p + '/' + e.toLowerCase(); g.setAttribute('aria-label', e); r.append(g); });
    var y = dugme('mp-yapistir', 'Mevcut konumunu yapıştır', p + '/yapistir', function () { var k = konumAl(self); l[0] = k[0]; l[1] = k[1]; l[2] = k[2]; d(true); });
    return [r, y];
  }
  P.ALAN.konum = function (v, a, d, kap) { kap.append.apply(kap, konumKutusu(this, v[a[0]], 'alan/' + a[0], d)); return null; };
  P.ALAN.devriye = function (v, a, d, kap) {
    var self = this, l = v.devriye, k = yap('div', 'mp-sekiller');
    l.forEach(function (n, i) {
      var f = yap('fieldset', 'mp-sekil'), b = yap('div', 'mp-sira'); n[3] = n[3] || [];
      b.append(yap('strong', '', i + 1 + '. nokta'), dugme('', 'Kaldır', 'nokta/' + i + '/sil', function () { l.splice(i, 1); d(true); }));
      f.append(b); f.append.apply(f, konumKutusu(self, n, 'nokta/' + i, d));
      f.append(dugme('mp-tetik', 'Varınca: tetikleyicileri düzenle... (' + A.sayi(n[3].length) + ')', 'nokta/' + i + '/tetik', function () { self.kaplamaAc({ tur: 'tetik', liste: n[3], baslik: i + 1 + '. nokta', donus: 'nokta/' + i + '/tetik' }); }));
      k.append(f);
    });
    k.append(dugme('mp-arti', '+ Nokta ekle (bulunduğun yer)', 'nokta+', function () { l.push(konumAl(self).concat([[]])); d(true); }));
    kap.append(k); return null;
  };
  P.ALAN.dusen = function (v, a, d, kap) {
    var self = this, l = v.dusen, k = yap('div', 'mp-sekiller');
    l.forEach(function (x, i) {
      var f = yap('fieldset', 'mp-sekil'), e = P.ALAN.esya.call(self, x, ['esya', 'Düşen eşya'], d), s = girdi('number', x.sans === undefined ? 1 : x.sans, function (y) { if (y !== '' && !isNaN(Number(y))) { x.sans = Math.max(0, Math.min(1, Number(y))); d(); } }), r = yap('label', 'mp-sans', 'Şans (0 ile 1)');
      e.querySelectorAll('[data-p]').forEach(function (g) { g.dataset.p = 'dusen/' + i + '/' + g.dataset.p.split('/').pop(); });
      s.step = 0.05; s.min = 0; s.max = 1; s.dataset.p = 'dusen/' + i + '/sans'; r.append(s);
      f.append(e, r, dugme('', 'Düşen eşyayı kaldır', 'dusen/' + i + '/sil', function () { l.splice(i, 1); d(true); })); k.append(f);
    });
    k.append(dugme('mp-arti', '+ Eşya ekle', 'dusen+', function () { l.push({ esya: { id: '', n: 1 }, sans: 1 }); d(true); }));
    kap.append(k); return null;
  };

  // ---- Panelin dışında açılan iki ekran ----

  /** NPC aracıyla dünyadaki NPC'ye sağ tık: yalnız o NPC'nin hali. */
  P.EKRAN_CIZ.canli = function (f, no) {
    var c = this.v.canlilar[no];
    f.append(yap('p', 'mp-uyari', 'Yalnız dünyadaki bu NPC değişir. Paneldeki kayıt aynı kalır.'));
    this.halCiz(f, c.hal, c.npc);
    return 'NPC durumu';
  };
  /** NPC aracıyla havaya sağ tık: araç hangi NPC'yi, hangi durumuyla koyacak? */
  P.EKRAN_CIZ.arac = function (f) {
    var self = this, a = this.v.arac = this.v.arac || { npc: '', durum: 'default' }, l = this.v.npcs || {}, k = yap('div', 'mp-ikili');
    function liste(baslik, adlar, secili, p, sec) {
      var b = yap('div'), i = yap('div', 'mp-liste');
      adlar.forEach(function (x) { var d = dugme('', x, p + x, function () { sec(x); self.degisti(); self.ciz(); self.odak(p + x); }); d.setAttribute('aria-pressed', x === secili); i.append(d); });
      if (!adlar.length) i.append(yap('p', 'mp-bos', 'Boş'));
      b.append(yap('strong', '', baslik), i); k.append(b);
    }
    liste('NPC', Object.keys(l), a.npc, 'arac/npc/', function (x) { a.npc = x; a.durum = 'default'; });
    liste('Durum', l[a.npc] ? Object.keys(l[a.npc].durumlar) : [], a.durum, 'arac/durum/', function (x) { a.durum = x; });
    f.append(k);
    return 'NPC aracı yapılandırması';
  };
})();
