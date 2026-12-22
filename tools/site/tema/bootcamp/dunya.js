/* Mappet Bootcamp: açılış ekranının arkasında yaşayan küçük köy.
   Yalnızca görüntüdür; kurallar ve öğrencinin kodu burada çalışmaz. */
(function () {
  'use strict';

  var bloklar = [], yerler = {};
  function koy(id, x, y, z) {      // aynı yere konan son blok kalır
    var k = x + ',' + y + ',' + z;
    if (yerler[k]) yerler[k][0] = id; else bloklar.push(yerler[k] = [id, x, y, z]);
  }
  function dik(id, x, y, z, n) { for (var i = 0; i < n; i++) koy(id, x, y + i, z); }
  function alan(id, x1, y1, z1, x2, y2, z2) { for (var x = x1; x <= x2; x++) for (var y = y1; y <= y2; y++) for (var z = z1; z <= z2; z++) koy(id, x, y, z); }
  function agac(x, z, boy) {
    dik('log', x, 64, z, boy);
    var t = 64 + boy;
    for (var a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) {
      if (Math.abs(a) + Math.abs(b) < 4 && (a || b)) { koy('leaves', x + a, t - 2, z + b); koy('leaves', x + a, t - 1, z + b); }
      if (Math.abs(a) < 2 && Math.abs(b) < 2) koy('leaves', x + a, t, z + b);
      if (Math.abs(a) + Math.abs(b) < 2) koy('leaves', x + a, t + 1, z + b);
    }
  }

  function kur() {
    // Yol
    alan('gravel', -14, 63, 1, 16, 63, 2);
    alan('gravel', -5, 63, -3, -4, 63, 0);
    // Ev: taş taban, tahta duvar, kiremit çatı
    alan('cobblestone', -8, 64, -9, -1, 64, -4);
    alan('planks', -8, 65, -9, -1, 67, -4);
    [[-8, -9], [-1, -9], [-8, -4], [-1, -4]].forEach(function (k) { dik('log', k[0], 64, k[1], 4); });
    alan('hardened_clay', -9, 68, -10, 0, 68, -3);
    alan('hardened_clay', -9, 69, -9, 0, 69, -4);
    alan('hardened_clay', -9, 70, -8, 0, 70, -5);
    alan('hardened_clay', -9, 71, -7, 0, 71, -6);
    koy('coal_block', -5, 64, -4); koy('coal_block', -5, 65, -4); koy('coal_block', -4, 64, -4); koy('coal_block', -4, 65, -4);
    koy('glass', -7, 66, -4); koy('glass', -2, 66, -4); koy('glass', -1, 66, -7); koy('glass', -1, 66, -6);
    koy('chest', -2, 64, -3); koy('crafting_table', -7, 64, -3); koy('bookshelf', -8, 64, -3);
    // Script köşesi: komut bloğu ve ışığı
    alan('stonebrick', 5, 64, -5, 7, 64, -3);
    koy('command_block', 6, 65, -4); koy('beacon', 6, 66, -4);
    // Lambalar
    [[2, 0], [10, 0], [-11, 0]].forEach(function (k) { dik('log', k[0], 64, k[1], 2); koy('glowstone', k[0], 66, k[1]); });
    // Gölet, tarla, saman
    alan('sandstone', 8, 63, 5, 14, 63, 10); alan('water', 9, 63, 6, 13, 63, 9);
    alan('dirt', -10, 63, 5, -5, 63, 8); alan('pumpkin', -10, 64, 5, -10, 64, 7); koy('lit_pumpkin', -7, 64, 6); koy('melon_block', -6, 64, 8); koy('hay_block', -4, 64, 5); koy('hay_block', -4, 64, 6); koy('hay_block', -4, 65, 5);
    agac(-14, -4, 5); agac(11, -9, 5); agac(2, -13, 6); agac(-13, 11, 4); agac(17, 1, 4); agac(16, -14, 6); agac(-3, 14, 4); agac(-20, 3, 5); agac(8, 15, 5);
  }

  var SOZLER = {
    koylu: ['Hoş geldin!', 'Kod bilmiyor musun? Ben de bilmiyordum.', 'Önce bir yazı gönder, gerisi gelir.', 'Hata kırmızı yazar. Korkma, oku.'],
    usta: ['Bu sandığı bir script açıyor.', 'Üç saniye bekle, sonra patlat.', 'Şu komut bloğu benim eserim.']
  };

  function Dunya(kutu, ad) {
    kur();
    var tuval = document.createElement('canvas');
    kutu.appendChild(tuval);
    var ben = { uuid: 'ben', tur: 'player', ad: ad || 'Oyuncu', x: 3, y: 64, z: 3.5 };
    var canlilar = [
      { uuid: 'koylu', tur: 'villager', ad: '', x: -2, y: 64, z: 3.5, yol: [[-2, 3.5], [-6, 3], [-4, 0.5]] },
      { uuid: 'usta', tur: 'player', ad: 'Usta', x: 6.5, y: 64, z: -0.5, yol: [[6.5, -0.5], [9, -1.5], [4, -0.5]] },
      { uuid: 'domuz', tur: 'pig', ad: '', x: 2, y: 64, z: 9, yol: [[2, 9], [5, 11], [0, 7]] },
      { uuid: 'koyun', tur: 'sheep', ad: '', x: -9, y: 64, z: 11, yol: [[-9, 11], [-5, 12], [-8, 10]] },
      { uuid: 'tavuk', tur: 'chicken', ad: '', x: 6, y: 64, z: 5, yol: [[6, 5], [3, 6], [6.5, 3.5]] }
    ];
    ben.yol = [[3, 3.5], [0, 2], [5, 1.5], [3.5, 6]];
    var hepsi = [ben].concat(canlilar);
    hepsi.forEach(function (v, i) { v.adim = 0; v.bekle = 20 + i * 25; });
    var d = this.d = { ben: ben, varliklar: canlilar, bloklar: bloklar, cevrimici: true, zaman: 6000, yagmur: false };
    var s = this.sahne = new window.BootSahne(tuval, {
      sabit: { x: 0.5, y: 64, z: 0.5 },
      duzen: function (g, y) {
        return g > 960 ? { olcek: Math.max(1.35, Math.min(2.1, g / 860)), x: 0.7, y: 0.6 } : { olcek: Math.max(0.8, Math.min(1.4, g / 480)), x: 0.46, y: 142 / y };
      }
    });
    s.guncelle(d);
    var tik = 0, saat = 0, gorunur = true;

    function don() {
      tik++;
      hepsi.forEach(function (v) {
        if (v.bekle > 0) { v.bekle--; v.y = 64; return; }
        var h = v.yol[v.adim], a = h[0] - v.x, b = h[1] - v.z, u = Math.hypot(a, b), hiz = v.tur === 'player' ? 0.11 : 0.06;
        if (u < hiz) { v.x = h[0]; v.z = h[1]; v.y = 64; v.adim = (v.adim + 1) % v.yol.length; v.bekle = 50 + Math.random() * 90; return; }
        v.x += a / u * hiz; v.z += b / u * hiz; v.y = 64 + Math.abs(Math.sin(tik * 0.45)) * 0.09;
      });
      var aci = tik * 0.16;
      s.sac('endRod', 6.5 + Math.cos(aci) * 1.5, 65.2 + (tik % 40) / 22, -3.5 + Math.sin(aci) * 1.5, 1, 0, 0, 0);
      if (tik % 230 === 30) { var k = SOZLER.koylu; s.olay({ t: 'sohbet', kim: 'koylu', yazi: k[Math.floor(tik / 230) % k.length] }); }
      if (tik % 230 === 145) { var m = SOZLER.usta; s.olay({ t: 'sohbet', kim: 'usta', yazi: m[Math.floor(tik / 230) % m.length] }); }
      if (tik % 230 === 190) s.sac('happyVillager', -1.5, 65.3, -2.5, 14, 0.5, 0.5, 0.5);
      s.uyan();
    }
    function ayarla() {
      var calis = gorunur && !document.hidden && !s.az;
      if (calis && !saat) saat = setInterval(don, 50);
      if (!calis && saat) { clearInterval(saat); saat = 0; }
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (g) { gorunur = g[g.length - 1].isIntersecting; ayarla(); }).observe(kutu);
    document.addEventListener('visibilitychange', ayarla);
    ayarla();
  }
  Dunya.prototype = {
    adlandir: function (ad) { this.d.ben.ad = ad || 'Oyuncu'; this.sahne.uyan(); },
    /** Adını yazınca karakterin zıplar. */
    kutla: function () { var b = this.d.ben; this.sahne.sac('totem', b.x, b.y + 1.2, b.z, 40, 0.6, 0.9, 0.6, 0.1); this.sahne.uyan(); }
  };
  window.BootDunya = Dunya;
})();
