/* Mappet Bootcamp: canlı dersin yüzeyi.

   Canlı derste ayrı bir oynatıcı yoktur; sayfanın kendisi dersi oynar. Sesi, zamanı, sanal fareyi
   ve öğrenciye verilen cevapları bootcamp/anlatim/yonetmen.js yönetir. Burası ona sayfanın gerçek
   editörünü, gerçek oyun ekranını ve denetimini açar. Yönetmen DOM'a değil yalnız bu yüze dokunur.
   Yüzün tamamı OKU.md'de "Canlı ders" başlığındadır. */
(function () {
  'use strict';

  function sec(s, e) { return (e || document).querySelector(s); }
  function hepsi(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function yap(e, s) { var n = document.createElement(e); n.className = s; return n; }
  function duz(y) { return String(y).replace(/§./g, ''); }

  /** Boşluk, yorum, tırnak türü ve noktalı virgül dışında kodun kendisi. yazisiz: tırnak içi ve sayılar da sayılmaz. */
  function ozu(kod, yazisiz) {
    var l = [];
    String(kod).replace(/\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|"((?:[^"\\\n]|\\.)*)"?|'((?:[^'\\\n]|\\.)*)'?|\d+(?:\.\d+)?|[\wçğıöşüÇĞİÖŞÜ$]+|[^\s\w]/g, function (m, cift, tek) {
      if (/^\/[\/*]/.test(m) || m === ';') return m;
      if (/^["']/.test(m)) l.push(yazisiz ? '""' : '"' + (cift === undefined ? tek || '' : cift) + '"');
      else l.push(yazisiz && /^\d/.test(m) ? '0' : m);
      return m;
    });
    return l.join(' ');
  }

  /** Hatanın cinsi: yönetmen doğru ipucunu bununla seçer. Sıra önemli, ilk uyan alınır. */
  var CINS = [
    ['egri-tirnak', /kıvrık tırnak/], ['yeni-js', /yeni JavaScript/], ['tirnak', /^Missing close quote/], ['yorum', /^Expected \*\//],
    ['parantez', /^Expected [)\]}] but found|^Expected , but found [;{}]/], ['fazla-parantez', /^Expected eof but found/], ['atama', /^Invalid left hand/],
    ['birlestirme', /^Expected , but found/], ['ayrilmis-kelime', /^Expected ident/], ['disarida-return', /^Invalid return/], ['yarim', /^Expected an operand/], ['beklenmeyen', /^Expected ; but found/],
    ['main-yok', /No such function/], ['bilinmeyen-ad', /is not defined/], ['bilinmeyen-emir', /has no such function|is not a function|adında bir emr?i? ?yok/], ['bos-deger', /null|undefined/], ['liste-disi', /IndexOutOfBounds/], ['ozyineleme', /StackOverflow/]
  ];
  function cins(h) {
    if (h.tur === 'sonsuz' || h.tur === 'taklit') return h.tur;
    for (var i = 0; i < CINS.length; i++) if (CINS[i][1].test(h.mesaj || '') || CINS[i][1].test(h.aciklama || '')) return CINS[i][0];
    return 'baska';
  }
  /** Panelin data-p değeri verilen parçası. Üste açılan düzenleyici varsa önce onun içinde aranır: alttaki ekranda aynı adlı alan olabilir. */
  function panelde(yol, k) { var s = '[data-p="' + yol + '"]'; return sec('.mp-kaplama ' + s, k) || sec(s, k); }
  function hataOzeti(h) {
    if (!h) return null;
    var c = cins(h), yanlis = (/^"([^"]+)"/.exec(h.aciklama || '') || [])[1] || null;
    if (/^bilinmeyen/.test(c) && h.oneri && yanlis && h.oneri.toLowerCase() === yanlis.toLowerCase()) c = 'buyuk-kucuk';
    return { tur: h.tur, cins: c, satir: h.satir || null, sutun: h.sutun === undefined ? null : h.sutun, mesaj: h.mesaj, aciklama: h.aciklama, yazilan: yanlis, oneri: h.oneri || null };
  }

  /** ic: arayuz.js canliAc içinde kurar { kutu, veri, tz(), git(n, odak, gosteri), simdiki(), kazan(n), bitti(n), cik(), hatirla(o), hatirlanan() } */
  function Yuzey(ic) {
    var self = this;
    this.ic = ic; this.kok = ic.kutu; this.demo = false; this.dinleyen = []; this.bekleyen = null; this.konusulan = [];
    this.tahta = yap('div', 'canli-tahta'); this.tahta.hidden = true;
    this.cubuk = yap('div', 'canli-cubuk');
    this.kok.append(this.tahta, this.cubuk); this.kok.dataset.duzen = 'esit';
    this.adimSayisi = ic.veri.adimlar.length;
    // Gösteri sürerken editör ve oyun kapalıdır (inert); basılan yer yine de bilinsin.
    this.kok.addEventListener('pointerdown', function (o) {
      if (!self.demo || self.cubuk.contains(o.target) || self.tahta.contains(o.target)) return;
      ['editor', 'calistir', 'oyun'].some(function (ne) {
        var r = self.yer(ne);
        if (!r || o.clientX < r.left || o.clientX > r.right || o.clientY < r.top || o.clientY > r.bottom) return false;
        self.yay({ t: 'dokundu', ne: ne }); return true;
      });
    });
    var ed = function () { return ic.tz().ed; };
    this.ed = {
      ayarla: function (kod) { ed().ayarla(kod); ed().yazImleci(null); },
      deger: function () { return ed().deger(); },
      odak: function () { ed().y.focus({ preventScroll: true }); },
      /** Yazı imlecini satırın sütununa koyar (satır 1'den, sütun 0'dan). Sütun bir metinse onun başına. */
      imlec: function (satir, sutun) { ed().yazImleci(satir, sutun); },
      yaz: function (metin) { ed().yazar(metin, 0); },
      sil: function (n) { ed().yazar('', n || 1); },
      yer: function (satir, metin) { return ed().yer(satir, metin); },
      isaretle: function (satirlar) { ed().isaretle(satirlar || []); }
    };
    // Panel dersleri. yol: yer({ panel: yol }) ile aynı ad, "bolum/scripts", "+", "kayit/merhaba", "alan/ses"...
    function parca(yol) { return panelde(yol, ic.tz().kutu); }
    this.panel = {
      ac: function (yol) { ic.tz().mp.ac(yol); },
      kapat: function () { ic.tz().mp.kapat(); },
      /** Düğmeye basar, kutuyu işaretler. Öyle bir parça yoksa false. */
      bas: function (yol) { var e = parca(yol); if (e) e.click(); return !!e; },
      /** Parçayı görünür yere getirir: düğüm grafiğinde grafik kayar, başka yerde sayfa. */
      goster: function (yol) { var e = parca(yol), n = e && e.closest('.mp-dugum'); if (n) n.dispatchEvent(new Event('mp-goster')); else if (e) e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return !!e; },
      /** Kutuya yazar: metin eklenir, sil verilirse önce o kadar harf silinir. */
      yaz: function (yol, metin, sil) { var e = parca(yol); if (!e) return false; e.value = e.value.slice(0, e.value.length - (sil || 0)) + metin; e.dispatchEvent(new Event('input', { bubbles: true })); return true; },
      sec: function (yol, deger) { var e = parca(yol); if (!e) return false; e.value = deger; e.dispatchEvent(new Event('change', { bubbles: true })); return true; },
      /** Paneldeki script editörü (ed ile aynı yöntemler) ya da null. */
      editor: function () { var m = ic.tz().mp; return m && m.ed; },
      kurulum: function () { return JSON.parse(JSON.stringify(ic.tz().kurulum || null)); }
    };
  }
  Yuzey.prototype = {
    dinle: function (f) { var l = this.dinleyen; l.push(f); return function () { var i = l.indexOf(f); if (i >= 0) l.splice(i, 1); }; },
    yay: function (o) { if (this.demo) o.gosteri = true; this.dinleyen.slice().forEach(function (f) { f(o); }); },

    simdiki: function () { return this.ic.simdiki(); },
    /** Gösteri: kod ve oyun gösterene kalır; öğrencinin taslağına, ilerlemesine dokunulmaz. Kapanınca adım eski haline döner. */
    gosteri: function (ac) {
      ac = !!ac;
      if (ac === this.demo) return;
      this.demo = ac; this.ic.tz().gosteri(ac); this.kok.classList.toggle('gosteri', ac);
      if (ac) { this.donulecek = this.ic.simdiki(); return; }
      this.kamera(null); this.ed.isaretle([]);
      this.ic.git(this.donulecek, true);
    },
    /** Adımı ekrana getirir. o: { kod, ortam } yalnız gösteride adımın yerine geçer. */
    adim: function (n, o) { this.ic.git(n, true, this.demo ? o || {} : null); },
    gec: function (n) { if (!this.demo) this.ic.kazan(n); },
    bilgi: function (n) {
      var v = this.ic.veri.adimlar[n], e = this.ic.kutu.querySelectorAll('.adim')[n], y = function (s) { return hepsi(s, e).map(function (x) { return x.textContent.trim(); }); };
      if (!v) return null;
      return {
        no: n, ad: v.ad, tur: v.tur === 'kod' ? 'gorev' : v.tur, baslangic: v.baslangic, cozum: v.cozum, bravo: v.bravo || '', bitti: this.ic.bitti(n),
        gorev: (y('.gorev > :not(h3)')).join(' '), denetim: y('.denetim li'), ipucu: hepsi('.yardim details', e).slice(0, -1).map(function (d) { return Array.prototype.slice.call(d.children, 1).map(function (x) { return x.textContent.trim(); }).join(' '); }),
        liste: v.tur === 'liste' ? y('.yapilacak label') : null, parca: v.parca ? v.parca.map(function (p, i) { return { yazi: y('.tasi-parca')[i], kutu: y('.tasi-kutu > button')[p.kutu], aciklama: p.aciklama }; }) : null,
        secenek: v.secenek ? v.secenek.map(function (s, i) { return { yazi: y('.soru button')[i], dogru: s.dogru, aciklama: s.aciklama }; }) : null
      };
    },

    /** Çalıştır düğmesiyle aynı yol. Sonuç gelince çözülür; araya başka çalıştırma girerse { iptal: true }. */
    calistir: function () {
      var self = this;
      return new Promise(function (coz) { self.iptal(); self.kendi = true; self.bekleyen = coz; self.ic.tz().calistir(); });
    },
    /** Tezgâh çağırır: kod çalışmaya başladı (düğmeyle, Ctrl+Enter ile ya da calistir() ile). */
    calisti: function () { this.konusulan = []; if (this.kendi) this.kendi = false; else { this.iptal(); this.yay({ t: 'calisti' }); } },
    iptal: function () { if (this.bekleyen) { var b = this.bekleyen; this.bekleyen = null; b({ iptal: true }); } },
    /** Tezgâh çağırır: bir çalıştırma bitti. */
    sonuclandi: function (m) {
      var v = this.ic.veri.adimlar[this.ic.simdiki()] || {}, kod = this.ed.deger(), l = m.denetim && m.denetim.sonuc, ayni = v.cozum !== undefined && ozu(kod) === ozu(v.cozum);
      var s = {
        t: 'sonuc', no: this.ic.simdiki(), gecti: !m.hata && (!l || l.every(function (x) { return x.gecti; })), hata: hataOzeti(m.hata),
        denetim: (l || []).map(function (x) { return { etiket: x.etiket, gecti: x.gecti, neden: x.neden || '' }; }),
        sohbet: this.konusulan.slice(), kod: kod, ayni: ayni,
        benzer: ayni ? 'ayni' : v.cozum !== undefined && ozu(kod, true) === ozu(v.cozum, true) ? 'yazi' : 'farkli',
        degismedi: v.baslangic !== undefined && ozu(kod) === ozu(v.baslangic)
      };
      if (this.bekleyen) { var b = this.bekleyen; this.bekleyen = null; b(s); }
      this.yay(s);
    },
    konusuldu: function (e) { if (e.t === 'sohbet' && !e.oyuncudan) this.konusulan.push(duz(e.yazi)); },
    /** Oyuncunun yapacağı bir iş: { tur: 'sohbet', yazi }, { tur: 'sagtik' }, { tur: 'giris' }... */
    olay: function (o) { this.ic.tz().olay(o); },

    /** Hangi parça büyük: esit, oyun, kod, tahta, soru. Yumuşak geçer, geçiş bitince çözülür. */
    duzen: function (ad) {
      var k = this.kok, vardi = k.dataset.duzen || 'esit';
      k.dataset.duzen = ad; this.tahta.hidden = ad !== 'tahta';
      return new Promise(function (coz) { setTimeout(coz, vardi === ad || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420); });
    },

    /** f(ms) -> { x, y, z, yon, egim, uzak }: göstermek istediğin yer. Vermediğin alan oyuncunun kendisidir. null: bırak. */
    kamera: function (f) { var s = this.ic.tz().oyun.sahne; if (s.yonet) s.yonet(f); },
    /** Ekranda bir şeyin yeri; görünmüyorsa null. */
    yer: function (ne) {
      var tz = this.ic.tz(), k = tz.kutu, e = null, r, o = sec('.oyun', k), adim = this.kok.querySelectorAll('.adim')[this.ic.simdiki()];
      if (ne && ne.varlik) return tz.oyun.sahne.varlikYeri ? tz.oyun.sahne.varlikYeri(ne.varlik) : null;
      if (ne && ne.panel) e = panelde(ne.panel, k);
      else if (ne && ne.yuva !== undefined) e = hepsi('.oy-cubuk li', o)[ne.yuva];
      else if (ne && ne.secenek !== undefined) e = hepsi('.soru button', adim)[ne.secenek];
      else e = {
        editor: function () { return sec('.ed', k); }, calistir: function () { return sec('.tz-calis', k); }, basaAl: function () { return sec('.tz-bas', k); }, oyun: function () { return o; },
        sohbet: function () { var l = hepsi('.oy-sohbet p', o); return l[l.length - 1] || sec('.oy-sohbet', o); }, sohbetKutusu: function () { return sec('.tz-sohbet input', k); },
        hotbar: function () { return sec('.oy-cubuk', o); }, defter: function () { return sec('.tz-defter', k); }, sonuc: function () { return tz.durum; }, tetik: function () { return sec('.tz-tetik', k); },
        gorev: function () { return adim && sec('.gorev', adim); }, denetim: function () { return adim && sec('.denetim', adim); }, metin: function () { return adim; }
      }[ne];
      if (typeof e === 'function') e = e();
      r = e && e.getBoundingClientRect();
      return r && r.width && r.height ? r : null;
    },

    /** Fare pencerede bu parçanın üstünde duruyormuş gibi: hoverOnly şekiller, ipucu ve hover canlandırması görünür. Boş verilirse fare çekilir. */
    ustunde: function (yol) {
      var k = this.ic.tz().kutu, e = yol ? panelde(yol, k) : null, r = e && e.getBoundingClientRect(), p = sec('.oy-panel:not([hidden])', k);
      hepsi('.fare-ustunde', k).forEach(function (x) { x.classList.remove('fare-ustunde'); });
      if (e) e.classList.add('fare-ustunde');
      if (p) p.dispatchEvent(new PointerEvent(e ? 'pointermove' : 'pointerleave', { pointerType: 'mouse', clientX: r ? r.left + r.width / 2 : 0, clientY: r ? r.top + r.height / 2 : 0 }));
      return !!e;
    },

    hatirla: function (o) { this.ic.hatirla(o); },
    hatirlanan: function () { return this.ic.hatirlanan(); },
    /** Canlı dersi kapatır, okuma görünümüne döner. */
    cik: function () { this.ic.cik(); },
    kaldir: function () { this.gosteri(false); this.iptal(); this.dinleyen = []; this.tahta.remove(); this.cubuk.remove(); }
  };

  Yuzey.ozu = ozu; Yuzey.hataOzeti = hataOzeti;
  window.BootYuzey = Yuzey;
})();
