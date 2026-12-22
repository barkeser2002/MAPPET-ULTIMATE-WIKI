/* Mappet Bootcamp: Olaylar ve Fonksiyonlar bölümleri, bir de çalışan düğümleri gösteren küçük harita.
   Düğümlerin ne yaptığı olay.js'tedir; burada yalnız panelin alanları ve görüntü var. */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit, A = P.arac, yap = A.yap, NS = 'http://www.w3.org/2000/svg', EN = 150, BOY = 54;

  function kisalt(s, n) { s = String(s === undefined ? '' : s).replace(/§./g, '').replace(/\s+/g, ' '); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  var IKILI = ['ikili', 'İkili', 'evet'];
  function secenek(l) { var y = {}; l.split(' ').forEach(function (x) { y[x] = x; }); return y; }
  var HESAP = { add: '+', subtract: '-', multiply: '*', divide: '/', mod: '%' };
  function cikti(g, yazi) { return g.cikti ? g.cikti + ' = ' + yazi : yazi; }

  P.DUGUM.tetik = ['Tetikleyici', '#a55be0', [['tetik', 'Tetikleyiciler', 'tetik'], ['ozel', 'Özel veri', 'yazi', '{seviye:5} gibi, boş kalabilir'], ['iptal', 'İptal', 'evet'], IKILI], function (g) { var t = g.tetik[0]; return t ? kisalt(P.BLOK.tetik.ozet(t, 0), 40) + (g.tetik.length > 1 ? ' +' + (g.tetik.length - 1) : '') : A.sayi(0); }];
  Object.assign(P.DUGUM, {
    secim: ['Seçim (switch)', '#c9873a', [['ifade', 'İfade', 'ifade']], function (g) { return kisalt(g.ifade, 40); }],
    zaman: ['Zamanlayıcı', '#2fb0a8', [['tik', 'Zamanlayıcı (tik)', 'sayi']], function (g) { return g.tik + ' tik'; }],
    iptal: ['İptal', '#c0392b', [], function () { return 'olayı iptal eder'; }],
    fonksiyon: ['Fonksiyon', '#4f9d3a', [['fonksiyon', 'Fonksiyon', 'ad', 'functions'], ['ozel', 'Özel veri', 'yazi', '{seviye:5}'], ['cikti', 'Çıktı anahtarı', 'yazi'], ['iptal', 'İptal', 'evet'], IKILI], function (g) { return cikti(g, (g.fonksiyon || '?') + '()'); }],
    ata: ['Değişken ata', '#2f8cff', [['degisken', 'Değişken', 'yazi'], ['deger', 'Değer', 'yazi'], ['ifade', 'Değeri ifade olarak işle', 'evet']], function (g) { return g.degisken ? kisalt(g.degisken + ' = ' + g.deger, 40) : ''; }],
    al: ['Değişken al', '#2f8cff', [['degisken', 'Değişken', 'yazi'], ['cikti', 'Çıktı anahtarı', 'yazi'], IKILI], function (g) { return cikti(g, g.degisken); }],
    dondur: ['Döndür', '#26b36a', [['deger', 'Dönüş değeri', 'yazi'], ['ifade', 'Değeri ifade olarak işle', 'evet']], function (g) { return kisalt(g.deger, 40); }],
    yazi: ['Metin', '#d8b93c', [['islem', 'İşlem', 'secim', secenek('lower upper trim replace contains split join length')], ['a', 'Değer', 'yazi'], ['b', 'Değer 2', 'yazi'], ['c', 'Değer 3', 'yazi'], ['aIfade', 'İfade 1', 'evet'], ['bIfade', 'İfade 2', 'evet'], ['cIfade', 'İfade 3', 'evet'], ['cikti', 'Çıktı anahtarı', 'yazi'], IKILI], function (g) { return kisalt(cikti(g, g.islem + '(' + g.a + ')'), 44); }],
    hesap: ['Matematik', '#d8b93c', [['islem', 'İşlem', 'secim', secenek('add subtract multiply divide mod min max clamp random round floor ceil abs lerp')], ['a', 'A', 'yazi'], ['b', 'B', 'yazi'], ['c', 'C', 'yazi', 'yalnız clamp ve lerp kullanır'], ['aIfade', 'A bir ifade', 'evet'], ['bIfade', 'B bir ifade', 'evet'], ['cIfade', 'C bir ifade', 'evet'], ['cikti', 'Çıktı anahtarı', 'yazi'], IKILI], function (g) { return kisalt(cikti(g, HESAP[g.islem] ? g.a + ' ' + HESAP[g.islem] + ' ' + g.b : g.islem + '(' + [g.a, g.b, g.c].filter(Boolean).join(', ') + ')'), 44); }],
    liste: ['Liste', '#d8b93c', [['islem', 'İşlem', 'secim', secenek('create add remove_value remove_at get size clear contains index_of')], ['liste', 'Liste anahtarı', 'yazi'], ['deger', 'Değer', 'yazi'], ['degerIfade', 'Değer bir ifade', 'evet'], ['ek', 'Ek değer', 'yazi'], ['ekIfade', 'Ek değer bir ifade', 'evet'], ['cikti', 'Çıktı anahtarı', 'yazi'], IKILI], function (g) { return kisalt(cikti(g, g.liste + '.' + g.islem + (g.deger ? ' ' + g.deger : '')), 44); }],
    nbt: ['NBT', '#d8b93c', [['islem', 'İşlem', 'secim', secenek('parse get set merge remove stringify has')], ['bilesik', 'Compound anahtarı', 'yazi'], ['yol', 'Yol', 'yazi', 'can.enCok gibi'], ['veri', 'Veri', 'yazi'], ['ifade', 'Veri bir ifade', 'evet'], ['cikti', 'Çıktı anahtarı', 'yazi'], IKILI], function (g) { return kisalt(cikti(g, g.islem + ' ' + g.bilesik + (g.yol ? '.' + g.yol : '')), 44); }],
    herbiri: ['Her biri için', '#c9873a', [['liste', 'Liste anahtarı', 'yazi'], ['oge', 'Öğe anahtarı', 'yazi'], ['sira', 'Sıra numarası anahtarı', 'yazi']], function (g) { return g.liste ? g.oge + ' : ' + g.liste : ''; }],
    tekrar: ['Tekrarla', '#c9873a', [['kez', 'Tekrar sayısı', 'yazi'], ['ifade', 'Tekrar sayısı bir ifade', 'evet'], ['sira', 'Sıra numarası anahtarı', 'yazi']], function (g) { return g.kez + ' kez'; }],
    surdukce: ['Sürdükçe (while)', '#c9873a', [['kosul', 'Koşul', 'ifade'], ['enCok', 'En çok yineleme', 'yazi'], ['sira', 'Sıra numarası anahtarı', 'yazi']], function (g) { return kisalt(g.kosul, 40); }],
    cik: ['Çık (break)', '#8f8f86', [], function () { return 'döngüden çıkar'; }], devam: ['Devam (continue)', '#8f8f86', [], function () { return 'sonraki tura geçer'; }]
  });

  P.TETIK.event = ['Olay', { ad: '', ozel: '' }, [['ad', 'Olay', 'ad', 'events'], ['ozel', 'Özel veri', 'yazi', '{seviye:5} gibi, boş kalabilir']]];

  P.FORM.events = {
    ilk: K.olay, calistir: ['Olayı tetikle', 'mp event trigger'],
    ciz: function (f, v) { this.grafCiz(f, v, ['komut', 'yorum', 'kosul', 'secim', 'zaman', 'tetik', 'iptal']); }
  };
  P.FORM.functions = {
    ilk: K.fonksiyon, calistir: ['Fonksiyonu tetikle', 'mp function debug'],
    ciz: function (f, v, ad) {
      this.grafCiz(f, v, ['komut', 'yorum', 'kosul', 'fonksiyon', 'ata', 'al', 'dondur', 'yazi', 'hesap', 'liste', 'nbt', 'herbiri', 'tekrar', 'surdukce', 'cik', 'devam', 'secim', 'zaman', 'tetik', 'iptal'], function (form) {
        var imza = yap('code', 'mp-imza');
        function yaz() { imza.textContent = ad + '(' + v.girdiler + ')' + (v.ciktilar.trim() ? '  Döndürür: ' + v.ciktilar.trim() : ''); }
        yaz();
        form.append(yap('h3', '', 'Genel'), yap('p', 'mp-bos', 'İmza'), imza);
        this.formCiz(form, [['aciklama', 'Açıklama', 'yazi']], v);
        form.append(yap('h3', '', 'Arayüz'));
        this.formCiz(form, [['girdiler', 'Girdiler', 'yazi', 'seviye'], ['ciktilar', 'Çıktılar', 'yazi', 'altın sayısı']], v, null, yaz);
        form.append(yap('h3', '', 'Çalışma zamanı'));
        this.formCiz(form, [['test', 'Test verisi', 'yazi', '{seviye:5}'], ['saf', 'Saf fonksiyon', 'evet'], ['eylem', 'Eylem fonksiyonu', 'evet']], v);
      });
    }
  };

  // Düğümün ifadesi x, damage gibi tetikleyiciden gelen adlar kullanabilir; panel bunların adını bilmediği için uyarmaz.
  var eskiIfade = P.ALAN.ifade;
  P.ALAN.ifade = function (v, a, d, kap) {
    eskiIfade.call(this, v, a, d, kap);
    var n = kap.querySelector('.mp-neden'), i = kap.querySelector('input');
    function bak() { if (/bilinmiyor/.test(n.textContent)) n.hidden = true; }
    if (/^(events|functions)$/.test(this.bolum)) { bak(); i.addEventListener('input', bak); }
    return null;
  };

  // ---- Küçük harita: çalışan düğümler sırayla yanar ----

  function Harita(tz) {
    this.tz = tz; this.k = yap('figure', 'gz'); this.k.hidden = true; this.k.setAttribute('role', 'img'); this.kuyruk = []; this.yanan = {};
    tz.kutu.querySelector('.oyun').appendChild(this.k);
  }
  Harita.prototype = {
    kapat: function () { clearTimeout(this.saat); clearTimeout(this.son); this.saat = null; this.kuyruk = []; this.k.hidden = true; this.kim = null; },
    /** Bir olay ya da fonksiyon başladı: haritası çizilir. Zamanlayıcıdan sonra süren kol aynı haritada devam eder. */
    basla: function (e) {
      var d = (this.tz.kurulum[e.bolum] || {})[e.id], ad = e.bolum + '/' + e.id;
      if (!d || !d.dugum.length) return;
      if (this.kim === ad && e.surer) return;
      this.kim = ad; this.yanan = {};
      var x1 = Math.min.apply(null, d.dugum.map(function (g) { return g.x; })), y1 = Math.min.apply(null, d.dugum.map(function (g) { return g.y; })), x2 = Math.max.apply(null, d.dugum.map(function (g) { return g.x; })) + EN, y2 = Math.max.apply(null, d.dugum.map(function (g) { return g.y; })) + BOY;
      var s = document.createElementNS(NS, 'svg'), self = this, yer = {};
      s.setAttribute('viewBox', (x1 - 8) + ' ' + (y1 - 8) + ' ' + (x2 - x1 + 16) + ' ' + (y2 - y1 + 16)); s.setAttribute('aria-hidden', 'true');
      d.dugum.forEach(function (g) { yer[g.no] = g; });
      d.bag.forEach(function (b) {
        var a = yer[b[0]], c = yer[b[1]], p = document.createElementNS(NS, 'path'), u; if (!a || !c) return;
        u = Math.max(14, Math.abs(c.y - a.y - BOY) / 2);
        p.setAttribute('d', 'M' + (a.x + EN / 2) + ' ' + (a.y + BOY) + 'C' + (a.x + EN / 2) + ' ' + (a.y + BOY + u) + ' ' + (c.x + EN / 2) + ' ' + (c.y - u) + ' ' + (c.x + EN / 2) + ' ' + c.y); s.append(p);
      });
      this.kutu = {};
      d.dugum.forEach(function (g) {
        var k = document.createElementNS(NS, 'g'), r = document.createElementNS(NS, 'rect'), t = document.createElementNS(NS, 'text');
        r.setAttribute('x', g.x); r.setAttribute('y', g.y); r.setAttribute('width', EN); r.setAttribute('height', BOY); r.setAttribute('rx', 8);
        t.setAttribute('x', g.x + EN / 2); t.setAttribute('y', g.y + BOY / 2 + 8); t.textContent = P.DUGUM[g.tur][0].replace(/ \(.*/, '');
        k.style.setProperty('--r', P.DUGUM[g.tur][1]); k.append(r, t); s.append(k); self.kutu[g.no] = k;
      });
      this.k.replaceChildren(s, yap('figcaption', '', e.id)); this.k.hidden = false; this.k.setAttribute('aria-label', e.id + ' çalışıyor');
      clearTimeout(this.son);
    },
    olay: function (e) { this.kuyruk.push(e); if (this.kuyruk.length > 60) this.kuyruk.splice(0, this.kuyruk.length - 60); if (!this.saat) this.ilerle(); },
    ilerle: function () {
      var self = this, e = this.kuyruk.shift();
      this.saat = null;
      if (!e) { this.son = setTimeout(function () { self.k.hidden = true; self.kim = null; }, 6000); return; }
      if (e.t === 'grafik') { this.basla(e); this.ilerle(); return; }
      if (this.kim === e.bolum + '/' + e.id && this.kutu[e.no]) {
        var k = this.kutu[e.no]; Array.prototype.forEach.call(this.k.querySelectorAll('.simdi'), function (x) { x.classList.remove('simdi'); });
        k.classList.add('yandi', 'simdi'); k.classList.toggle('durdu', e.sonuc < 0 && !/^(zaman|dondur|iptal|tekrar|herbiri|surdukce)$/.test(e.tur));
      }
      this.saat = setTimeout(function () { self.ilerle(); }, this.kuyruk.length > 14 ? 90 : 340);
    }
  };
  (window.BootEk = window.BootEk || []).push({
    kur: function (tz) { if (tz.grafHarita) tz.grafHarita.kapat(); },
    olay: function (tz, e) { if (tz.panelli && (e.t === 'grafik' || e.t === 'dugum')) { tz.grafHarita = tz.grafHarita || new Harita(tz); tz.grafHarita.olay(e); } }
  });
})();
