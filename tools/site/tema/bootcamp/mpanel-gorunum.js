/* Mappet Bootcamp: panelin görünüş bölümleri. Morph seçici (yazı ve resim dahil), HUD sahneleri, Sesler, Dokular.
   mpanel.js'i genişletir. Etiketler Mappet'in Türkçe dil dosyasındandır; Translate, Scale ve Rotate McLib'den İngilizce gelir.

   kurulum.bilgisayar: { sesler: [{ ad: "Köy Müziği.mp3", mb: 4.2, sn: 96 }], resimler: [{ ad: "Amblem.png", w: 16, h: 16 }] }
     öğrencinin bilgisayarında varmış gibi duran dosyalar ("Dosya seç..." onları gösterir)
   kurulum.sounds:   { koy_muzigi: { dosya, mb, sn } }      sunucuya yüklenenler
   kurulum.textures: { "amblem.png": { dosya, w, h } } */
(function () {
  'use strict';

  var P = window.BootMPanel, K = window.Kayit, a = P.arac, yap = a.yap, dugme = a.dugme, girdi = a.girdi, secmeli = a.secmeli, G3 = window.Gorunum3b;

  // ---- Morph metninden küçük resim ----

  var KIYAFET = {
    demirci: { deri: '#c98d66', sac: '#2a2019', ust: '#5a5a5e', alt: '#4a3424' }, muhtar: { deri: '#e0a983', sac: '#c8c8c4', ust: '#6d2c7a', alt: '#3a3a44' }, koylu: { deri: '#e0a983', sac: '#8a5a2b', ust: '#7fae5a', alt: '#5a4630' },
    muhafiz: { deri: '#d9a27c', sac: '#8b8f98', ust: '#8b8f98', alt: '#5f636b' }, haydut: { deri: '#c98d66', sac: '#1d1a18', ust: '#3a1f1f', alt: '#2b2623' }, tuccar: { deri: '#f0c4a0', sac: '#6a3a1c', ust: '#c9a24a', alt: '#4a3a6a' }
  };
  function al(m, ad, yok) { var x = new RegExp('[{,]' + ad + ':(?:"((?:[^"\\\\]|\\\\.)*)"|(-?[\\d.]+))').exec(m || ''); return !x ? yok : x[1] !== undefined ? x[1].replace(/\\(.)/g, '$1') : Number(x[2]); }
  function ver(m, ad, deger) {
    var y = ad + ':' + (typeof deger === 'string' ? '"' + deger.replace(/(["\\])/g, '\\$1') + '"' : deger), r = new RegExp('([{,])' + ad + ':(?:"(?:[^"\\\\]|\\\\.)*"|-?[\\d.]+)');
    return r.test(m) ? m.replace(r, function (t, once) { return once + y; }) : m.replace(/\}$/, ',' + y + '}');
  }
  function rgb(n) { return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function gor(m) {
    var ad = al(m, 'Name', ''), c = al(m, 'Color', 0xffffff), s;
    if (!m) return null;
    if (ad === 'label') return { tur: 'yazi', yazi: String(al(m, 'Label', '')), renk: rgb(c), golge: /Shadow:1b/.test(m), ax: al(m, 'AnchorX', 0.5) };
    if (ad === 'blockbuster.image') return { tur: 'resim', doku: String(al(m, 'Texture', '')), olcek: al(m, 'Scale', 1), renk: [255, 255, 255], alfa: 1 };
    s = /skins\/(\w+)\.png/.exec(m); return { tur: ad.replace('minecraft:', '').replace('blockbuster.fred', 'player'), renk: s && KIYAFET[s[1]] || {} };
  }
  function kucuk(m) {
    var t = yap('canvas', 'mp-kucuk'), c = t.getContext('2d'), g = gor(m); t.width = 64; t.height = 72; t.setAttribute('aria-hidden', 'true');
    c.imageSmoothingEnabled = false; if (!g) return t;
    if (g.tur === 'resim') { var d = G3.doku(g.doku), b = 56 / d.uzun; c.drawImage(d.t, 32 - d.w * b / 2, 36 - d.h * b / 2, d.w * b, d.h * b); }
    else if (g.tur === 'yazi') { c.fillStyle = 'rgb(' + g.renk.join() + ')'; c.font = '20px "Jersey 10", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(g.yazi, 32, 36, 60); }
    else if (!(window.BootSahne3b && window.BootSahne3b.portre(t, { tur: g.tur, renk: g.renk, v: { uuid: 'kucuk', gorunus: g } }, { yaw: 25, uzak: 1.56, konum: [0, 1.03, 0] }))) G3.onden(c, g, 32, 70, 33);
    return t;
  }

  // ---- Morph seçici ----

  P.MORF.push(['{Name:"label",Label:"Yazı",Color:16777215,Shadow:1b}', 'Yazı (label)'], ['{Name:"blockbuster.image",Texture:"",Scale:1f}', 'Resim (blockbuster.image)']);
  P.ALAN.morph = function (v, al_, d, kap) {
    var m = v[al_[0]] || '', ad = al(m, 'Name', ''), ozel = ad === 'label' || ad === 'blockbuster.image', p = 'alan/' + al_[0];
    var l = P.MORF.map(function (x) { return ozel && al(x[0], 'Name') === ad ? [m, x[1]] : x; }); if (!l.some(function (x) { return x[0] === m; })) l.push([m, ad.replace('minecraft:', '') || m]);
    var s = secmeli(l, m, function (y) { v[al_[0]] = y; d(true); }), k = yap('div', 'mp-morph'), n = yap('code', 'mp-nbt', m), r = kucuk(m);
    s.dataset.p = p; s.setAttribute('aria-label', al_[1]); n.hidden = !m; k.append(r, s);
    function yaz(alan, deger) { m = v[al_[0]] = ver(m, alan, deger); n.textContent = m; s.selectedOptions[0].value = m; var y = kucuk(m); r.replaceWith(y); r = y; d(); }
    function alan(etiket, id, e) { var x = yap('label', 'mp-alan'); e.dataset.p = p + '/' + id; x.append(yap('span', '', etiket), e); kap.append(x); }
    kap.append(k, n);
    if (ad === 'label') {
      alan('Yazı', 'yazi', girdi('text', al(m, 'Label', ''), function (y) { yaz('Label', y); }));
      alan('Renk', 'renk', girdi('color', '#' + ('00000' + al(m, 'Color', 0xffffff).toString(16)).slice(-6), function (y) { yaz('Color', parseInt(y.slice(1), 16)); }));
    } else if (ad === 'blockbuster.image') {
      var i = girdi('text', al(m, 'Texture', ''), function (y) { yaz('Texture', y); }); i.placeholder = 'Dokunun adresi: mp.tex:...'; alan('Doku', 'doku', i);
    }
    return null;
  };
  P.TETIK.morph = ['Morph', { morph: '', hedef: 'subject' }, [['morph', 'Morph', 'morph'], ['hedef', 'Hedef', 'secim', { subject: 'Özne', object: 'Nesne', player: 'Oyuncu', npc: 'NPC' }]]];
  var eskiOzet = P.BLOK.tetik.ozet;
  P.BLOK.tetik.ozet = function (t, i) { return t.tur === 'morph' ? t.morph ? 'Morph uygula: ' + P.morphAdi(t.morph) : "Morph'u kaldır" : eskiOzet.call(this, t, i); };

  // ---- HUD sahneleri ----

  var HUDMORF = { morph: '', orto: false, ox: 0, oy: 0, sure: 0, kay: [0, 0, 0], olcek: [1, 1, 1], don: [0, 0, 0] }, SAHNE = { morphlar: [], fov: 70, gizle: false, genel: false };
  function doldur(h, ilk) { for (var x in ilk) if (h[x] === undefined) h[x] = JSON.parse(JSON.stringify(ilk[x])); return h; }
  (K.HAZIRLA = K.HAZIRLA || []).push(function (k) { for (var x in k.huds || {}) { doldur(k.huds[x], SAHNE); k.huds[x].morphlar.forEach(function (m) { doldur(m, HUDMORF); }); } });

  P.FORM.huds = {
    ilk: function () { return doldur({}, SAHNE); },
    ciz: function (f, v, ad) {
      var self = this, l = v.morphlar, i = this.hudMorf = Math.min(this.hudAd === ad ? this.hudMorf || 0 : 0, l.length - 1), m = l[i = Math.max(0, i)];
      this.hudAd = ad;
      function degis(yeniden) { self.degisti(); if (yeniden) self.ciz(); else resim(); }
      function kart(baslik) { var k = yap('section', 'mp-kart'); k.append(yap('h3', '', baslik)); f.append(k); return k; }
      function form(k, alanlar, n) { alanlar.forEach(function (x) { var e = yap(x[2] === 'sayi' ? 'label' : 'div', 'mp-alan ' + x[2]); if (x[2] !== 'evet') e.append(yap('span', '', x[1])); var g = P.ALAN[x[2]].call(self, n, x, degis, e); if (g) { g.dataset.p = 'alan/' + x[0]; e.append(g); } k.append(e); }); }

      // Önizleme: gerçek panelde sahne dünyanın üstünde canlı görünür.
      var t = yap('canvas', 'mp-hudresim'); t.setAttribute('role', 'img'); t.setAttribute('aria-label', 'Önizleme'); f.append(t);
      function resim() {
        var o = self.k.parentNode, W = o.clientWidth || 640, H = Math.max(240, Math.min(o.clientHeight || 400, W * 0.7)), y = 600 / W, c = t.getContext('2d'), k = Math.min(342, W * 0.96) / 182;
        t.width = 600; t.height = Math.round(H * y); c.fillStyle = '#86b0f0'; c.fillRect(0, 0, 600, t.height); c.fillStyle = '#6aa04a'; c.fillRect(0, t.height * 0.56, 600, t.height);
        c.save(); c.scale(y, y); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(W / 2 - 91 * k, H - 22 * k, 182 * k, 22 * k);
        G3.hudCiz(c, W, H, k, [{ fov: v.fov, morflar: v.morphlar.map(function (q) { return { g: gor(q.morph), orto: q.orto, ox: q.ox, oy: q.oy, kay: q.kay, olcek: q.olcek, don: q.don }; }) }]);
        c.restore();
      }

      var s = kart('Sahne'); form(s, [['fov', 'Görüş alanı', 'sayi'], ['gizle', "F1'de gizle", 'evet'], ['genel', 'Genel', 'evet']], v);
      var k = kart('Morph'), b = yap('div', 'mp-turler');
      k.append(yap('span', 'mp-altbaslik', "HUD morph'ları"));
      l.forEach(function (q, j) { var e = dugme('', j + ': ' + (q.morph ? P.morphAdi(q.morph).charAt(0) === '{' ? ({ yazi: 'Yazı', resim: 'Resim' }[gor(q.morph).tur] || gor(q.morph).tur) : P.morphAdi(q.morph) : 'boş'), 'hudmorf/' + j, function () { self.hudMorf = j; self.ciz(); self.odak('hudmorf/' + j); }); e.setAttribute('aria-pressed', j === i); b.append(e); });
      b.append(dugme('mp-arti', '+ HUD morph ekle', 'hudmorf+', function () { l.push(doldur({}, HUDMORF)); self.hudMorf = l.length - 1; self.degisti(); self.ciz(); self.odak('hudmorf/' + self.hudMorf); }));
      if (m) b.append(dugme('', "Bu HUD morph'unu kaldır", 'hudmorf-', function () { l.splice(i, 1); self.hudMorf = Math.max(0, i - 1); self.degisti(); self.ciz(); }));
      k.append(b);
      if (!m) k.append(yap('p', 'mp-bos', 'Seçili morph yok.'));
      else {
        form(k, [['morph', 'Morph', 'morph'], ['orto', 'Ortografik', 'evet']], m);
        uclu('Yer (X, Y)', m, ['ox', 'oy'], ['X', 'Y'], 0.05); form(k, [['sure', 'Sona erme', 'sayi']], m);
        [['kay', 'Translate'], ['olcek', 'Scale'], ['don', 'Rotate']].forEach(function (x) { uclu(x[1] + ' (X, Y, Z)', m[x[0]], [0, 1, 2], ['X', 'Y', 'Z'], x[0] === 'olcek' ? 1 : 0.5, x[0]); });
      }
      function uclu(baslik, n, alanlar, adlar, adim, on) {
        var r = yap('div', 'mp-uclu'), e = yap('div', 'mp-alan');
        alanlar.forEach(function (x, j) { var g = girdi('number', n[x], function (y) { if (y !== '' && !isNaN(Number(y))) { n[x] = Number(y); if (!on) n[x] = Math.max(0, Math.min(1, n[x])); degis(); } }); g.step = adim; g.dataset.p = 'alan/' + (on ? on + '/' : '') + (on ? 'xyz'[j] : x); g.setAttribute('aria-label', baslik.split(' ')[0] + ' ' + adlar[j]); r.append(g); });
        e.append(yap('span', '', baslik), r); k.append(e);
      }
      resim(); if (document.fonts) document.fonts.ready.then(resim);
    }
  };

  // ---- Sesler ve Dokular: yükleme ----

  function sade(s) { return s.toLowerCase().replace(/[^a-z0-9_.-]/g, '_').replace(/^\.+/, ''); }
  var TUR = {
    sounds: {
      dosyalar: 'sesler', yerel: 'Yükleme klasörü', uzanti: /\.(mp3|ogg|wav)$/i, cok: 50, kimlik: 'Ses kimliği (a-z, 0-9, _ . -)', dogru: /^[a-z0-9_-][a-z0-9_.-]{0,63}$/, is: 'ses',
      oneri: function (ad) { return sade(ad.replace(/\.[^.]*$/, '')).slice(0, 64) || 'sound'; },
      bilgi: 'Bilgisayarından bir dosya seç ya da mappet/sounds/upload klasörünü kullan. Dosya başına en çok 50 MB.', yerelBos: ".mp3, .ogg ya da .wav dosyası yok. \"Dosya seç...\" ile bilgisayarından seç.", bos: 'Henüz bir şey yüklenmedi.',
      yanlisTur: '"%s" bir .mp3, .ogg ya da .wav dosyası değil.', yanlisAd: 'Kimlikte yalnız a-z, 0-9, _ . ve - olabilir (en çok 64, nokta ile başlamaz).',
      donusum: 'Sunucu "%s" sesini dönüştürüyor...', bitti: '"%s" yüklendi. Script\'ler artık çalabilir.', kopya: 'Kimliği kopyala', kopyalandi: '"%s" kopyalandı. Script\'ler bu adla çalabilir.', adres: function (id) { return id; },
      varmi: 'Zaten "%s" adlı yüklenmiş bir ses var. Bu dosyayla değiştirilsin mi?', kayit: function (x) { return { dosya: x.ad, mb: x.mb, sn: x.sn }; }, boy: function (x) { return x.mb + ' MB, ' + Math.floor(x.sn / 60) + ':' + ('0' + x.sn % 60).slice(-2); }
    },
    textures: {
      dosyalar: 'resimler', yerel: 'Bu bilgisayardaki dosyalar', uzanti: /\.(png|jpe?g|gif)$/i, cok: 8, kimlik: 'Doku kimliği (a-z, 0-9, _ . - ve klasör için /)', dogru: /^[a-z0-9_-][a-z0-9_.-]*(\/[a-z0-9_-][a-z0-9_.-]*)*$/, is: 'doku',
      oneri: function (ad) { return (sade(ad.replace(/\.(png|jpe?g|gif)$/i, '')) || 'texture') + '.png'; },
      bilgi: 'Dosya başına en çok 8 MB, kenar başına 4096 px ve 8 megapiksel.', yerelBos: '.png, .jpg ya da .gif dosyası yok. "Dosya seç..." ile bilgisayarından seç ya da klasöre koyup Yenile\'ye bas.', bos: 'Henüz doku yok.',
      yanlisTur: '"%s" bir PNG, JPEG ya da GIF dosyası değil.', yanlisAd: '"%s" kimlik olamaz. a-z, 0-9, _ . - ve / kullanın (en çok 96 karakter, hiçbir parça nokta ile başlamaz).',
      donusum: 'Sunucu "%s" dokusunu dönüştürüyor...', bitti: '"%s" yüklendi. Oyunculara şimdi gidiyor.', kopya: 'Adresi kopyala', kopyalandi: '"%s" kopyalandı. Script\'ler, modeller ve arayüzler bu adresi kullanabilir.', adres: function (id) { return 'mp.tex:' + id; },
      varmi: 'Zaten "%s" adlı bir doku var. Bu dosyayla değiştirilsin mi?', kayit: function (x) { return { dosya: x.ad, w: x.w, h: x.h }; }, boy: function (x) { return (x.mb || 0.1) + ' MB, ' + x.w + ' x ' + x.h; }
    }
  };
  function yaz(s, ad) { return s.replace('%s', ad); }

  function yukleme(b) {
    return function (ic) {
      var self = this, T = TUR[b], v = this.v[b] = this.v[b] || {}, dosyalar = (this.v.bilgisayar || {})[T.dosyalar] || [], y = this.yuk;
      if (!y || y.kurulum !== this.v || y.b !== b) y = this.yuk = { kurulum: this.v, b: b, klasor: [], sekme: 'uploads' };
      var l = yap('div', 'mp-liste'), alt = yap('div', 'mp-ekle'), f = yap('div', 'mp-form');
      function yeni(p) { self.ciz(); if (p) self.odak(p); }
      function sec(kaynak, ad) { y.kaynak = kaynak; y.ad = ad; y.sor = y.pencere = false; if (kaynak === 'yerel') y.kimlik = T.oneri(ad); yeni((kaynak === 'yerel' ? 'dosya/' : 'kayit/') + ad); }
      function sira(baslik, adlar, kaynak, bos) {
        l.append(yap('span', 'mp-altbaslik', baslik)); if (!adlar.length) l.append(yap('p', 'mp-bos', bos));
        adlar.forEach(function (ad) { var d = dugme('', ad, (kaynak === 'yerel' ? 'dosya/' : 'kayit/') + ad, function () { sec(kaynak, ad); }); d.setAttribute('aria-pressed', y.kaynak === kaynak && y.ad === ad); l.append(d); });
      }
      if (b === 'sounds') {
        var sk = yap('div', 'mp-turler mp-sesekme');
        [['uploads', 'Yüklemeler'], ['files', 'Dosya sesleri'], ['urls', 'URL sesleri']].forEach(function (x) { var d = dugme('', x[1], 'sekme/' + x[0], function () { y.sekme = x[0]; yeni('sekme/' + x[0]); }); d.setAttribute('aria-pressed', y.sekme === x[0]); sk.append(d); });
        f.append(sk);
        if (y.sekme !== 'uploads') { l.append(yap('p', 'mp-bos', y.sekme === 'files' ? 'Dosya: 0' : 'Henüz URL sesi yok.')); f.append(yap('p', '', y.sekme === 'files' ? 'Dünyanın mappet/sounds klasörüne elle konan .ogg dosyaları. Klasöre erişemiyorsan Yüklemeler sekmesini kullan.' : 'İnternet adresinden indirilen sesler. Bu derste gerekmiyor.')); ic.append(l, alt, f); return; }
      }
      sira(T.yerel, y.klasor, 'yerel', T.yerelBos); sira('Sunucuda', Object.keys(v), 'sunucu', T.bos);
      alt.append(dugme('mp-arti', 'Dosya seç...', 'dosyaSec', function () { y.pencere = true; y.kaynak = null; yeni(); }));
      f.append(yap('p', '', T.bilgi));
      if (y.pencere) {      // bilgisayarın kendi dosya penceresi
        var w = yap('div', 'mp-dosyalar'); w.append(yap('h3', '', b === 'sounds' ? 'Yüklenecek sesi seç' : 'Yüklenecek resmi seç'));
        dosyalar.forEach(function (x) { w.append(dugme('', x.ad + ' (' + T.boy(x) + ')', 'bilgisayar/' + x.ad, function () { if (!T.uzanti.test(x.ad)) { self.bildir(yaz(T.yanlisTur, x.ad), true); return; } if (y.klasor.indexOf(x.ad) < 0) y.klasor.push(x.ad); sec('yerel', x.ad); })); });
        f.append(w);
      } else if (y.kaynak === 'yerel') {
        var x = dosyalar.filter(function (q) { return q.ad === y.ad; })[0], i = girdi('text', y.kimlik, function (q) { y.kimlik = q.trim(); }), e = yap('label', 'mp-alan'), dur = yap('p', 'mp-ilerleme');
        i.dataset.p = 'kimlik'; i.maxLength = 96; e.append(yap('span', '', T.kimlik), i);
        f.append(yap('h3', '', x.ad), yap('p', '', T.boy(x)), e);
        var yu = dugme('mp-kaydet', 'Yükle', 'yukle', function () {
          var id = b === 'textures' ? y.kimlik.toLowerCase().replace(/(\.(png|jpe?g|gif))?$/, '.png') : y.kimlik;
          if (!T.dogru.test(id) || id.length > 96) { self.bildir(yaz(T.yanlisAd, id), true); return; }
          if (x.mb > T.cok) { self.bildir('"' + id + '" için dosya sunucunun izin verdiğinden büyük.', true); return; }
          if (v[id] && !y.sor) { y.sor = true; yeni(); return; }
          gonder(id);
        });
        if (y.sor) { var so = yap('p', '', yaz(T.varmi, y.kimlik)); f.append(so); yu.textContent = 'Evet, değiştir'; }
        var du = yap('div', 'mp-turler'); du.append(yu); if (y.sor) du.append(dugme('', 'Vazgeç', 'vazgec', function () { y.sor = false; yeni('yukle'); })); f.append(du, dur);
        dur.setAttribute('role', 'status');
        var gonder = function (id) {
          var n = 0; yu.disabled = true; y.sor = false; clearInterval(self.yukSaat); adim();
          self.yukSaat = setInterval(adim, 260);
          function adim() {
            if (!dur.isConnected) { clearInterval(self.yukSaat); return; }
            n += 25; dur.style.setProperty('--yuzde', Math.min(100, n) + '%');
            dur.textContent = n <= 100 ? '"' + id + '" gönderiliyor: %' + n : yaz(T.donusum, id);
            if (n < 175) return;
            clearInterval(self.yukSaat); v[id] = T.kayit(x); y.kaynak = 'sunucu'; y.ad = id; self.kaydet(); self.s.is(null, T.is + ':yuklendi:' + id); yeni('kayit/' + id); self.bildir(yaz(T.bitti, id));
          }
        };
      } else if (y.kaynak === 'sunucu' && v[y.ad]) {
        var id = y.ad, g = yap('div', 'mp-turler'), ro = girdi('text', T.adres(id), function () { });
        ro.readOnly = true; ro.dataset.p = 'adres'; ro.setAttribute('aria-label', b === 'sounds' ? 'Ses kimliği' : 'Dokunun adresi');
        f.append(yap('h3', '', id), yap('p', '', 'Durum: hazır. Yüklenen dosya: ' + v[id].dosya));
        if (b === 'textures') { var d3 = G3.doku(id), c = yap('canvas', 'mp-dokuresim'); c.width = d3.w; c.height = d3.h; c.getContext('2d').drawImage(d3.t, 0, 0); f.append(c); }
        f.append(ro, g);
        if (b === 'sounds') {
          var not = yap('p', 'mp-ilerleme'); not.setAttribute('role', 'status');
          g.append(dugme('mp-calistir', 'Dinle', 'dinle', function () { not.textContent = '♪ ' + id + ' çalıyor' + (G3.dinle(id) ? '' : '. Sayfanın sesi kapalı; açmak için üstteki ses düğmesine bas.'); self.s.is(null, 'ses:dinle:' + id); }), dugme('', 'Durdur', 'durdur', function () { G3.dinle(null); not.textContent = ''; })); f.append(not);
        }
        g.append(dugme('', T.kopya, 'kopyala', function () { var m = T.adres(id); self.s.is(null, T.is + ':kopya:' + id); self.bildir(yaz(T.kopyalandi, m)); if (navigator.clipboard) navigator.clipboard.writeText(m).catch(function () { ro.select(); }); }),
          dugme('', 'Sil', 'sil', function () { delete v[id]; y.kaynak = null; self.kaydet(); yeni(); self.bildir('"' + id + '" silindi.'); }));
      } else f.append(yap('p', 'mp-bos', b === 'sounds' ? 'Yüklenecek bir dosya ya da yüklenmiş bir ses seçin.' : 'Yüklenecek bir dosya ya da kütüphaneden bir doku seçin.'));
      ic.append(l, alt, f);
    };
  }
  P.BOLUM_CIZ.sounds = yukleme('sounds'); P.BOLUM_CIZ.textures = yukleme('textures');
  var eskiKapat = P.prototype.kapat; P.prototype.kapat = function () { G3.dinle(null); return eskiKapat.apply(this, arguments); };
})();
