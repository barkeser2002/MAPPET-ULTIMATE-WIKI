/* Mappet Bootcamp: panel kopyasının dünyayla ilgili parçaları.
   Koşul düzenleyicisi, bölge, yayıcı, koşullu model, morph seçimi ve durumlar. mpanel.js'i genişletir. */
(function () {
  'use strict';

  var P = window.BootMPanel, S = window.BootSimge, A = P.arac, yap = A.yap, dugme = A.dugme, girdi = A.girdi, secmeli = A.secmeli;

  // ---- Koşul alanı: blok listesi ya da ifade ----

  /** Koşulun insan için okunuşu: "ve değil: Meşale tutuyor" */
  function kiyasOzeti(b, ad) {
    var k = b.kiyas || '==';
    return (ad || 'boş') + ({ dogru: ' doğru', yanlis: ' yanlış', metin: ' = "' + (b.metin || '') + '"', icerir: ' içerir "' + (b.metin || '') + '"' }[k] || ' ' + k + ' ' + (b.deger || 0));
  }
  var OZET = {
    state: function (b) { return kiyasOzeti(b, b.id); },
    item: function (b) { var e = b.esya && b.esya.id ? S.ad(b.esya.id) : 'eşya seçilmedi'; return b.yer === 'inventory' ? e + ' x' + (b.esya.n || 1) + ' var' : e + (b.yer === 'equipment' ? ' giyiyor' : ' tutuyor'); },
    world_time: function (b) { return b.zaman === 'night' ? 'Gece mi?' : b.zaman === 'range' ? 'Saat ' + (b.en || 0) + '-' + (b.cok || 0) : 'Gündüz mü?'; },
    entity: function (b) { return kiyasOzeti(b, OZELLIK[b.id]); },
    quest: function (b) { return (b.id || 'görev seçilmedi') + { absent: ' yok', present: ' mevcut', completed: ' tamamlandı' }[b.durum]; },
    dialogue: function (b) { return (b.id || 'diyalog seçilmedi') + ' okundu'; },
    faction: function (b) { return b.durum === 'score' ? kiyasOzeti(b, b.id) : (b.id || 'fraksiyon seçilmedi') + { aggressive: ' saldırgan', passive: ' pasif', friendly: ' dost' }[b.durum]; },
    morph: function (b) { return b.morph ? morphAdi(b.morph) + " morph'u" : "Morph'u yok"; },
    condition: function (b) { return 'İç içe ' + (b.bloklar || []).length + ' blok'; },
    expression: function (b) { return b.ifade || 'ifade boş'; }
  };
  var OZELLIK = { hp: 'Can', hunger: 'Açlık', xp_level: 'Seviye', xp: 'Deneyim', armor: 'Zırh', sneaking: 'Eğiliyor', sprinting: 'Koşuyor', on_ground: 'Yerde', yaw: 'Yön (yaw)', pitch: 'Eğim (pitch)', ticks: 'Yaş (tik)' };
  var KIYAS = { '<': '<', '<=': '<=', '==': '==', '>=': '>=', '>': '>', dogru: 'Doğru mu', yanlis: 'Yanlış mı', metin: '"" (yazı eşit)', icerir: 'İçerir ""' };
  var kiyasAlani = [['kiyas', 'Karşılaştırma', 'secim', KIYAS], ['deger', 'Değer', 'sayi', '', function (b) { return !/^(dogru|yanlis|metin|icerir)$/.test(b.kiyas) && (b.durum === undefined || b.durum === 'score'); }], ['metin', 'Yazı', 'yazi', '', function (b) { return b.kiyas === 'metin' || b.kiyas === 'icerir'; }]];
  function hedef(ilk) { return ['hedef', 'Hedef', 'secim', ilk]; }
  var KISI = { subject: 'Özne', object: 'Nesne', player: 'Oyuncu' };

  P.KOSUL = {
    state: ['Durum', { id: '', kiyas: '==', deger: 0, metin: '', hedef: 'global' }, [['id', 'Durum anahtarı', 'yazi']].concat(kiyasAlani, [hedef(A.HEDEF)])],
    item: ['Eşya', { esya: { id: '', n: 1 }, yer: 'held', hedef: 'subject' }, [['esya', 'Eşya', 'esya'], ['yer', 'Nerede', 'secim', { held: 'Elde (eller)', equipment: 'Ekipman (zırh)', inventory: 'Envanter' }], hedef(KISI)]],
    world_time: ['Dünya zamanı', { zaman: 'day', en: 0, cok: 24000 }, [['zaman', 'Zaman koşulu', 'secim', { day: 'Gündüz mü?', night: 'Gece mi?', range: 'Arasında' }], ['en', 'En az', 'sayi', '', function (b) { return b.zaman === 'range'; }], ['cok', 'En çok', 'sayi', '', function (b) { return b.zaman === 'range'; }]]],
    entity: ['Varlık', { id: 'hp', kiyas: '>=', deger: 10, hedef: 'subject' }, [['id', 'Özellik', 'secim', OZELLIK]].concat(kiyasAlani.slice(0, 2), [hedef(Object.assign({ npc: 'NPC' }, KISI))])],
    quest: ['Görev', { id: '', durum: 'completed', hedef: 'subject' }, [['id', 'Görev kimliği', 'ad', 'quests'], ['durum', 'Tamamlanma', 'secim', { absent: 'Yok', present: 'Mevcut', completed: 'Tamamlandı' }], hedef(KISI)]],
    dialogue: ['Diyalog', { id: '', isaret: '', hedef: 'subject' }, [['id', 'Diyalog kimliği', 'ad', 'dialogues'], ['isaret', 'İşaretçi kimliği', 'yazi', 'boş bırakılabilir'], hedef(KISI)]],
    faction: ['Fraksiyon', { id: '', durum: 'score', kiyas: '>=', deger: 0, hedef: 'subject' }, [['id', 'Fraksiyon kimliği', 'ad', 'factions'], ['durum', 'Fraksiyon karşılaştırması', 'secim', { score: 'Puan', aggressive: 'Saldırgan', passive: 'Pasif', friendly: 'Dost' }], ['kiyas', 'Karşılaştırma', 'secim', { '<': '<', '<=': '<=', '==': '==', '>=': '>=', '>': '>' }, function (b) { return b.durum === 'score'; }], kiyasAlani[1], hedef(KISI)]],
    morph: ['Morph', { morph: '', yalnizAd: false, hedef: 'player' }, [['morph', 'Morph', 'morph'], ['yalnizAd', 'Yalnızca kimlik', 'evet'], hedef(KISI)]],
    condition: ['Koşul', { bloklar: [] }, [['bloklar', 'İç içe koşul', 'kosulListe']]],
    expression: ['İfade', { ifade: '' }, [['ifade', 'İfade', 'ifade']]]
  };
  P.BLOK.kosul = {
    baslik: 'Koşul düzenleyicisi', ekle: 'Hangi koşul?', turler: P.KOSUL, ilk: { degil: false, veya: false }, ortak: [['degil', 'Değil: sonucu tersine çevir', 'evet'], ['veya', 'Önceki bloğa VEYA ile bağla (kapalıysa VE)', 'evet']],
    ozet: function (b, i) { return (i ? (b.veya ? 'veya ' : 've ') : '') + (b.degil ? 'değil: ' : '') + OZET[b.tur](b); }
  };

  /** İfade kutusu. Bozuk yazılınca neden altta görünür; gerçek Mappet bunu yalnız sunucu konsoluna yazar. */
  P.ALAN.ifade = function (v, a, d, kap) {
    var i = girdi('text', v[a[0]], function (y) { v[a[0]] = y; bak(); d(); }), n = yap('small', 'mp-neden'), oyun = this.s.oyun && this.s.oyun();
    i.classList.add('mp-ifade'); i.placeholder = 'world_is_day() && !inv_holds("minecraft:torch")'; i.dataset.p = 'alan/' + a[0];
    function bak() {
      var s = { o: { zaman: 0, tick: 0, rastgele: Math.random, defter: { _: { d: oyun ? oyun.sunucuDefteri : {} } } }, hedefBul: function () { return null; } }, y = i.value.trim() ? window.Kosul.ifade(i.value, { s: s, deger: {} }) : {};
      n.textContent = y.neden ? 'Bu ifade okunamıyor, 0 (yanlış) sayılır: ' + y.neden : ''; n.hidden = !y.neden;
    }
    bak(); kap.append(i, n); return null;
  };
  P.ALAN.kosulListe = function (v, a) {
    var self = this;
    return dugme('mp-tetik', 'Koşulu düzenle... (' + A.sayi((v[a[0]] || []).length) + ')', null, function () { v[a[0]] = v[a[0]] || []; self.kaplamaAc({ tur: 'kosul', liste: v[a[0]], baslik: a[1], donus: 'alan/' + a[0] }); });
  };
  /** Mappet'in koşul alanı: soldaki düğme koşul bloklarını açar, sağdaki ok ifadeye çevirir. */
  P.ALAN.kosul = function (v, a, d, kap) {
    var k = v[a[0]] = v[a[0]] || { kip: 'kosul', bloklar: [], ifade: '' }, self = this, sat = yap('div', 'mp-kosul'), cev;
    k.bloklar = k.bloklar || [];
    if (k.kip === 'ifade') { var ic = yap('div'); P.ALAN.ifade.call(this, k, ['ifade'], d, ic); sec('input', ic).dataset.p = 'alan/' + a[0]; sat.append(ic); }
    else {
      var b = dugme('mp-tetik', 'Koşulu düzenle... (' + A.sayi(k.bloklar.length) + ')', 'alan/' + a[0], function () { self.kaplamaAc({ tur: 'kosul', liste: k.bloklar, baslik: a[1], donus: 'alan/' + a[0] }); });
      sat.append(b);
    }
    cev = dugme('mp-cevir', k.kip === 'ifade' ? 'Bloklara geç' : 'İfadeye geç', 'cevir/' + a[0], function () { k.kip = k.kip === 'ifade' ? 'kosul' : 'ifade'; d(true); });
    cev.title = 'Koşul blokları ile tek satırlık ifade arasında geçiş yapar';
    sat.append(cev); kap.append(sat);
    if (k.kip !== 'ifade' && k.bloklar.length) kap.append(yap('small', '', k.bloklar.map(function (b, i) { return P.BLOK.kosul.ozet(b, i); }).join(' ')));
    return null;
  };
  function sec(s, k) { return k.querySelector(s); }

  // ---- Morph seçimi: gerçek oyunda Metamorph'un menüsü açılır ----

  var MORF = [
    ['', '(morph yok)'], ['{Name:"minecraft:wolf"}', 'Kurt'], ['{Name:"minecraft:zombie"}', 'Zombi'], ['{Name:"minecraft:skeleton"}', 'İskelet'], ['{Name:"minecraft:villager"}', 'Köylü (yaratık)'], ['{Name:"minecraft:chicken"}', 'Tavuk'], ['{Name:"minecraft:villager_golem"}', 'Demir golem'],
    ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/demirci.png"}', 'Demirci'], ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}', 'Muhtar'], ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/koylu.png"}', 'Köylü'], ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/tuccar.png"}', 'Tüccar'],
    ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/haydut.png"}', 'Haydut'], ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png"}', 'Muhafız'],
    ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png",Pose:"kilic_havada"}', 'Muhafız, kılıcı havada'], ['{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png",Pose:"kilic_inik"}', 'Muhafız, kılıcı inik']
  ];
  function morphAdi(m) { var b = MORF.filter(function (x) { return x[0] === (m || ''); })[0]; return b ? b[1] : m; }
  P.morphAdi = morphAdi; P.MORF = MORF;
  P.ALAN.morph = function (v, a, d, kap) {
    var s = v[a[0]] || '', l = MORF.some(function (x) { return x[0] === s; }) ? MORF : MORF.concat([[s, s]]), e = secmeli(l, s, function (y) { v[a[0]] = y; n.textContent = y; n.hidden = !y; d(); }), n = yap('code', 'mp-nbt', s);
    e.dataset.p = 'alan/' + a[0]; n.hidden = !s; kap.append(e, n); return null;
  };

  // ---- Şekiller ----

  P.ALAN.sekiller = function (v, a, d, kap) {
    var l = v.sekiller = v.sekiller || [], k = yap('div', 'mp-sekiller');
    l.forEach(function (s, i) {
      var f = yap('fieldset', 'mp-sekil'), kure = s.tur !== 'box';
      function n(alan, etiket) { var e = girdi('number', s[alan] || 0, function (y) { if (y !== '' && !isNaN(Number(y))) { s[alan] = Number(y); d(); } }); e.step = 'any'; e.dataset.p = 'sekil/' + i + '/' + alan; e.setAttribute('aria-label', etiket); return e; }
      function satir(baslik, ic) { var r = yap('div', 'mp-uclu'); r.append.apply(r, ic); f.append(yap('span', '', baslik), r); }
      var t = secmeli([['box', 'Kutu'], ['sphere', 'Küre'], ['cylinder', 'Silindir']], s.tur, function (y) { s.tur = y; d(true); }); t.dataset.p = 'sekil/' + i + '/tur'; t.setAttribute('aria-label', 'Şekil'); f.append(t);
      satir('Kaydırma (X, Y, Z)', [n('x', 'Kaydırma X'), n('y', 'Kaydırma Y'), n('z', 'Kaydırma Z')]);
      satir(kure ? 'Yarıçap ve yarım yükseklik' : 'Yarım boyut (X, Y, Z)', kure ? [n('bx', 'Yarıçap'), n('by', 'Yarım yükseklik')] : [n('bx', 'Yarım boyut X'), n('by', 'Yarım boyut Y'), n('bz', 'Yarım boyut Z')]);
      if (l.length > 1) f.append(dugme('', 'Bu şekli kaldır', 'sekil/' + i + '/sil', function () { l.splice(i, 1); d(true); }));
      k.append(f);
    });
    k.append(dugme('mp-arti', '+ Şekil ekle', 'sekil+', function () { l.push({ tur: 'box', x: 0, y: 0, z: 0, bx: 1, by: 1, bz: 1 }); d(true); }));
    kap.append(k); return null;
  };

  // ---- Bölgeler bölümü: dünyadaki bölge blokları listelenir, arkada çerçeveleri görünür ----

  function yaz(b) { return b.durumYaz; }
  var BOLGE = [
    ['gecilir', 'Oyuncular için geçilebilir', 'evet'], ['varlik', 'Varlıkları kontrol et', 'evet'], ['etkin', 'Etkin', 'kosul'], ['gecikme', 'Tetikleme gecikmesi', 'sayi'], ['siklik', 'Güncelleme sıklığı', 'sayi'],
    ['giris', 'Oyuncu/varlık giriş tetikleyicisi', 'tetik'], ['cikis', 'Oyuncu/varlık çıkış tetikleyicisi', 'tetik'], ['tik', 'Oyuncu/varlık tik tetikleyicisi', 'tetik'],
    ['durumYaz', 'Durum yaz', 'evet'], ['durum', 'Durum anahtarı', 'yazi', '', yaz], ['hedef', 'Hedef', 'secim', { global: 'Genel', subject: 'Özne' }, yaz], ['eklemeli', 'Eklemeli', 'evet', yaz], ['birKez', 'Bir kez', 'evet', yaz],
    ['sekiller', 'Şekiller', 'sekiller']
  ];
  var SEKIL = { box: 'Kutu', sphere: 'Küre', cylinder: 'Silindir' };
  function dunyaBolumu(id, ozet, alanlar) {
    return function (ic) {
      var self = this, l = (this.v.blocks || []).map(function (b, i) { return [String(i), b]; }).filter(function (x) { return x[1].id === id; }), s = this.secili[this.bolum], f = yap('div', 'mp-form');
      if (l.length === 1 || !l.some(function (x) { return x[0] === String(s); })) s = this.secili[this.bolum] = l.length === 1 ? l[0][0] : null; else s = String(s);
      this.secili[this.bolum] = s;
      this.listeCiz(ic, l.map(function (x) { return x[0]; }), function (i) { return ozet(self.v.blocks[i]); }, function (i) { self.kaydet(); self.secili[self.bolum] = i; self.ciz(); self.odak('kayit/' + i); });
      ic.append(f);
      if (s === null) { f.append(yap('p', 'mp-bos', l.length ? 'Listeden bir blok seç ya da dünyadakine sağ tıkla.' : 'Bu türden bir blok bulunamadı. Blok dünyaya konunca burada görünür.')); return; }
      this.formCiz(f, alanlar, this.v.blocks[s], null);
    };
  }
  P.BLOK_BOLUMU.region = 'regions'; P.BLOK_BOLUMU.condition_model = 'condition_models';
  P.BOLUM_CIZ.regions = dunyaBolumu('region', function (b) { return (b.ad ? b.ad + ': ' : '') + SEKIL[(b.sekiller[0] || {}).tur || 'box'] + ' (' + [b.x, b.y, b.z].join(', ') + ')'; }, BOLGE);
  P.BOLUM_CIZ.condition_models = dunyaBolumu('condition_model', function (b) { return (b.ad ? b.ad + ' ' : '') + '(' + [b.x, b.y, b.z].join(', ') + ')'; }, [['modeller', 'Model listesi', 'modeller'], ['siklik', 'Sıklık', 'sayi']]);

  /** Koşullu modelin listesi: aşağıdakiler yukarıdakilerin üstüne yazar. */
  P.ALAN.modeller = function (v, a, d, kap) {
    var self = this, l = v.modeller = v.modeller || [], k = yap('div', 'mp-sekiller');
    l.forEach(function (m, i) {
      var f = yap('fieldset', 'mp-sekil'), b = yap('div', 'mp-sira');
      b.append(yap('strong', '', (i + 1) + '. model'), dugme('', 'Yukarı', 'model/' + i + '/yukari', function () { if (i) { l.splice(i - 1, 0, l.splice(i, 1)[0]); d(true); } }), dugme('', 'Aşağı', 'model/' + i + '/asagi', function () { if (i < l.length - 1) { l.splice(i + 1, 0, l.splice(i, 1)[0]); d(true); } }), dugme('', 'Kaldır', 'model/' + i + '/sil', function () { l.splice(i, 1); d(true); }));
      f.append(b);
      self.formCiz(f, [['morph', 'Görünüm (morph)', 'morph'], ['kosul', 'Koşul', 'kosul']], m);
      f.querySelectorAll('[data-p^="alan/"], [data-p^="cevir/"]').forEach(function (e) { e.dataset.p = 'model/' + i + '/' + e.dataset.p; });
      k.append(f);
    });
    k.append(dugme('mp-arti', '+ Model ekle', 'model+', function () { l.push({ morph: '', kosul: { kip: 'kosul', bloklar: [], ifade: '' } }); d(true); }));
    kap.append(k); return null;
  };

  // ---- Yayıcı: kendi ekranı ----

  P.EKRAN.emitter = ['Yayıcı', [['kosul', 'Sinyal koşulu', 'kosul'], ['yaricap', 'Yarıçap (0: sınırsız)', 'sayi'], ['siklik', 'Güncelleme sıklığı', 'sayi'], ['kapat', 'Oyuncu uzaklaşınca kapat', 'evet']]];

  // ---- Durumlar: sunucu ayarlarının sol yarısı. Defterler oyunda yaşar, kurulumda değil. ----

  P.prototype.durumCiz = function (f) {
    var self = this, kim = this.durumKimin || 'sunucu', d = this.s.oyun && this.s.oyun() || {}, l = kim === 'oyuncu' ? d.defter || {} : d.sunucuDefteri || {}, t = yap('div', 'mp-durumlar'), s = secmeli([['sunucu', 'Sunucu durumları'], ['oyuncu', 'Oyuncunun durumları']], kim, function (y) { self.durumKimin = y; self.ciz(); });
    s.dataset.p = 'durum/kimin'; s.setAttribute('aria-label', 'Durum hedefi');
    function yolla(anahtar, deger, sil) { self.s.is({ tur: 'durum', hedef: kim, anahtar: anahtar, deger: deger, sil: sil }, 'durum:' + (kim === 'oyuncu' ? '' : '~') + anahtar + (sil ? ' sil' : '=' + deger)); setTimeout(function () { if (self.bolum === 'settings' && self.secili.settings === 'durumlar' && !self.k.contains(document.activeElement)) self.ciz(); }, 150); }
    Object.keys(l).forEach(function (k) {
      var r = yap('div', 'mp-durumu'), m = typeof l[k] === 'string', i = girdi(m ? 'text' : 'number', l[k], function (y) { if (m) yolla(k, y); else if (y !== '' && !isNaN(Number(y))) yolla(k, Number(y)); });
      i.step = 'any'; i.dataset.p = 'durum/' + k; i.setAttribute('aria-label', k + ' değeri');
      r.append(yap('code', '', k), yap('small', '', m ? 'Metin' : 'Sayı'), i, dugme('', 'Sil', 'durum/' + k + '/sil', function () { yolla(k, 0, true); setTimeout(function () { self.ciz(); }, 120); }));
      t.append(r);
    });
    f.append(yap('h3', '', 'Durumlar'), s, t);
    if (!Object.keys(l).length) t.append(yap('p', 'mp-bos', 'Düzenlenecek durum yok. Aşağıdan bir tane ekle.'));
    var y = yap('form', 'mp-yenidurum'), ad = girdi('text', '', function () { }), v = girdi('text', '0', function () { }), e = dugme('mp-arti', '+ Ekle', 'durum+');
    ad.placeholder = 'Anahtar'; ad.dataset.p = 'durum/ad'; ad.setAttribute('aria-label', 'Yeni durumun anahtarı'); v.placeholder = 'Değer'; v.dataset.p = 'durum/deger'; v.setAttribute('aria-label', 'Yeni durumun değeri'); e.type = 'submit';
    y.append(ad, v, e);
    y.addEventListener('submit', function (o) { o.preventDefault(); var k = ad.value.trim(); if (!k) return; yolla(k, v.value.trim() !== '' && !isNaN(Number(v.value)) ? Number(v.value) : v.value); setTimeout(function () { self.ciz(); }, 120); });
    f.append(y);
  };
})();
