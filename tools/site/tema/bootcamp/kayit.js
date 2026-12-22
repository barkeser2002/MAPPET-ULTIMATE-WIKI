/* Mappet Bootcamp: panelde kurulan kayıtların ilk hali.

   Yeni bir NPC, diyalog ya da düğüm eklenince hangi alanın hangi değerle geldiğini tek yerde tutar.
   Değerler Mappet'in NpcState, Dialogue ve düğüm sınıflarındaki varsayılanlardır.
   Hem sayfada (mpanel) hem Web Worker'da (npc.js, diyalog.js) hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur();
  else kok.Kayit = kur();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function kopya(x) { return x === undefined ? x : JSON.parse(JSON.stringify(x)); }
  /** Eksik alanları varsayılanla doldurur; var olanlara dokunmaz. */
  function doldur(v, ilk) { for (var a in ilk) if (v[a] === undefined) v[a] = kopya(ilk[a]); return v; }

  var K = { kopya: kopya, doldur: doldur };

  /** NPC'nin bir durumu (NpcState). */
  K.HAL = {
    morph: '', golge: 0.6, fraksiyon: '', dusen: [], xp: 0, yercekimsiz: false,
    benzersiz: false, yol: 32,
    enCokCan: 20, can: 20, yenGecikme: 80, yenSiklik: 20,
    hasar: 2, hasarGecikme: 10, yedek: 15, dusme: true, ates: true, yenilmez: false, oldurulur: true,
    hiz: 3, ziplama: 0.6, yuzer: true, kipirdamaz: false, nobet: false, nobetYeri: [0, 64, 0], nobetYaricap: 1, takip: '', devriye: [], dongu: false,
    bak: false, etraf: false, dolas: false, hepDolas: false, ucar: false, ganimet: false, binilir: false,
    baslatma: [], etkilesim: [], hasarAldi: [], oldu: [], tik: [], hedefAldi: [], carpisma: [],
    dogar: false, dogGecikme: 0, dogKoordinat: false, dogYeri: [0, 64, 0], ayniUuid: false, dogdu: []
  };
  K.npc = function () { return { durumlar: { 'default': kopya(K.HAL) } }; };

  /** Diyalog düğümleri. Her düğümün no, x, y ve isteğe bağlı baslik alanı vardır. */
  K.DUGUM = {
    tepki: { metin: '', morph: '', ses: '', okundu: false, isaret: '' },
    yanit: { metin: '', renk: '#ffffff' },
    masa: { masa: '' }, gorev: { gorev: '', atla: false }, zincir: { zincir: '', kisi: '' },
    kosul: { kosul: { kip: 'kosul', bloklar: [], ifade: '' }, ikili: false },
    komut: { komut: '', ikili: false }, tetik: { tetik: [], ikili: false }, yorum: { yazi: '' }
  };
  K.diyalog = function () { return { kapanir: true, kapanis: [], ana: null, dugum: [], bag: [] }; };

  /** Kurulumu tamamlar: eksik alanlar dolar, dünyadaki NPC'ler kendi hallerinin kopyasını taşır.
      Mappet'te de böyledir: NPC dünyaya konunca paneldeki kayıttan ayrılır. */
  K.hazirla = function (k) {
    var a, d;
    for (a in k.npcs || {}) for (d in k.npcs[a].durumlar) doldur(k.npcs[a].durumlar[d], K.HAL);
    (k.canlilar || []).forEach(function (c, i) {
      var n = (k.npcs || {})[c.npc];
      if (c.no === undefined) c.no = i + 1;
      c.durum = c.durum || 'default';
      if (!c.hal && n) c.hal = kopya(n.durumlar[c.durum] || n.durumlar['default']);
      doldur(c.hal = c.hal || {}, K.HAL);
    });
    for (a in k.dialogues || {}) {
      doldur(k.dialogues[a], K.diyalog());
      k.dialogues[a].dugum.forEach(function (g) { doldur(g, K.DUGUM[g.tur]); });
    }
    return k;
  };
  /** "Yeniden koy": dünyadaki id NPC'lerini kaldırır, paneldeki kaydın bugünkü halinden yenisini koyar. */
  K.cagir = function (k, id, yer) {
    var no = 0, y = yer || [0.5, 5.5];
    k.canlilar = (k.canlilar || []).filter(function (c) { no = Math.max(no, c.no || 0); return c.npc !== id; });
    k.canlilar.push({ no: no + 1, npc: id, durum: 'default', x: y[0], y: 64, z: y[1], yaw: 180, hal: kopya(k.npcs[id].durumlar['default']) });
  };
  /** Hazır çözümün yap() işlevi: işi listeye yazar, dünyaya NPC koyanları yapar. */
  K.yap = function (k, yer) {
    return function (is) { k.yapilan.push(is); if (/^cagir:/.test(is)) K.cagir(k, is.slice(6), yer); };
  };
  return K;
});
