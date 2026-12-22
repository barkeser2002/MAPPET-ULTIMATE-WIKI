/* Mappet Bootcamp: bölge, yayıcı ve koşullu model blokları; state değişince çalışan tetikleyici.

   mappet.js'teki Sistem'i genişletir. Kurulumdaki kayıtlar:

       { id: "region", x, y, z, gecilir: true, varlik: false, etkin: koşul, gecikme: 0, siklik: 3,
         giris: [], cikis: [], tik: [], durumYaz: false, durum: "", hedef: "global", eklemeli: true, birKez: false,
         sekiller: [{ tur: "box", x: 0, y: 0, z: 0, bx: 1, by: 1, bz: 1 }] }
       { id: "emitter", x, y, z, kosul: koşul, yaricap: 0, siklik: 5, kapat: false }
       { id: "condition_model", x, y, z, siklik: 1, modeller: [{ kosul: koşul, morph: "{...}" }] }

   Sıra ve varsayılanlar Mappet'in TileRegion, Region, TileEmitter ve TileConditionModel dosyalarındaki gibidir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./mappet.js'), require('./kosul.js'), require('./taklit.js'));
  else kur(kok.Sistem, kok.Kosul, kok.Taklit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, K, T) {
  'use strict';

  var P = Sistem.prototype;

  P.kosulTutar = function (k, b, bos) { return K.tutar(k, { s: this, ozne: b.ozne, nesne: b.nesne, deger: b.deger }, bos); };

  /** Komut ve metinlerdeki ${...}: subject_name gibi bir değer ya da bir ifade. */
  P.doldur = function (yazi, b) {
    var self = this;
    return String(yazi).replace(/\$\{([^}]+)\}/g, function (_, ic) {
      var v = b.deger && b.deger[ic], a = { subject_name: b.ozne, object_name: b.nesne, player_name: self.varlik('player', b), npc_name: self.varlik('npc', b) };
      if (v === undefined && ic in a) v = a[ic] ? a[ic]._.ad : '';
      if (v === undefined) v = K.ifade(ic, { s: self, ozne: b.ozne, nesne: b.nesne, deger: b.deger }).deger;
      return typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : v;
    });
  };

  // ---- Şekiller ----

  /** Nokta bölgenin içinde mi? Şekil bloğun ortasından ölçülür, boyutlar yarımdır: 5 yazınca 10 blok eder. */
  function icinde(b, x, y, z) {
    return (b.sekiller || []).some(function (s) {
      var dx = x - b.x - 0.5 - (s.x || 0), dy = y - b.y - 0.5 - (s.y || 0), dz = z - b.z - 0.5 - (s.z || 0), bx = s.bx || 0, by = s.by || 0, bz = s.bz || 0;
      if (s.tur === 'sphere') return dx * dx / (bx * bx) + dy * dy / (by * by) + dz * dz / (bx * bx) <= 1;
      if (s.tur === 'cylinder') return dx * dx + dz * dz <= bx * bx && Math.abs(dy) < by;
      return Math.abs(dx) < bx && Math.abs(dy) < by && Math.abs(dz) < bz;
    });
  }
  function boy(v) { var g = v._.gorunusu; return v.isPlayer() || !g ? 1.8 : g.boy || 1.8; }
  Sistem.icinde = icinde;

  // ---- Bölge ----

  P.bolgeTik = function (b, i) {
    var o = this.o, self = this, d = this.bolgeler[i] = this.bolgeler[i] || { icerde: {}, bekle: {}, tick: 0 }, gorulen = {};
    function bag(v) { return self.baglam(v, null, { x: b.x, y: b.y, z: b.z }); }
    function defter(v) { return b.hedef === 'subject' ? v._.defter : o.defter; }
    function gir(v) {
      if (b.durumYaz && b.durum) { if (b.eklemeli === false) defter(v).setNumber(b.durum, 1); else defter(v).add(b.durum, 1); }
      if (v._ === o.ben._) o.yay({ t: 'yapildi', ad: 'bolge:gir:' + i });
      self.tetik(b.giris, bag(v), 'blocks/' + i + '/giris');
    }
    function cik(v) {
      var u = v._.uuid, bekliyordu = d.bekle[u] !== undefined;
      if (!d.icerde[u]) return;
      delete d.icerde[u]; delete d.bekle[u];
      if (bekliyordu) return;           // Girişi daha çalışmadıysa çıkışı da çalışmaz.
      if (b.durumYaz && b.durum && b.eklemeli === false) defter(v).reset(b.durum);
      if (v._ === o.ben._) o.yay({ t: 'yapildi', ad: 'bolge:cik:' + i });
      self.tetik(b.cikis, bag(v), 'blocks/' + i + '/cikis');
    }
    o.hepsi().forEach(function (v) { var u = v._.uuid; if (d.bekle[u] !== undefined && --d.bekle[u] <= 0) { delete d.bekle[u]; gir(v); } });
    if (d.tick++ % Math.max(b.siklik || 1, 1) === 0) {
      (b.varlik ? o.hepsi() : o.oyuncular.slice()).forEach(function (v) {
        var h = v._, u = h.uuid;
        gorulen[u] = 1;
        if (h.kip === 3) return;
        if (!icinde(b, h.x, h.y + boy(v) / 2, h.z)) { h.disarda = h.disarda || {}; h.disarda[i] = [h.x, h.y, h.z]; cik(v); return; }
        var acik = !(b.birKez && b.durum && defter(v).has(b.durum)) && self.kosulTutar(b.etkin, bag(v), true);
        if (!acik) { if (b.gecilir === false && v.isPlayer()) self.geriIt(b, i, v); return; }
        if ((b.tik || []).length) self.tetik(b.tik, bag(v), 'blocks/' + i + '/tik');
        if (d.icerde[u]) return;
        d.icerde[u] = 1;
        if (b.gecikme > 0) d.bekle[u] = b.gecikme; else gir(v);
      });
      for (var u in d.icerde) if (!gorulen[u]) { delete d.icerde[u]; delete d.bekle[u]; }
    }
  };
  /** Geçilemeyen bölge: oyuncu son dışarıda olduğu yere döner, hafifçe geri sekmiş olur. */
  P.geriIt = function (b, i, v) {
    var h = v._, y = (h.disarda || {})[i];
    if (!y) { var a = h.x - b.x - 0.5, c = h.z - b.z - 0.5, u = Math.hypot(a, c) || 1, n = 0; while (n++ < 200 && icinde(b, h.x, h.y + 0.9, h.z)) { h.x += a / u * 0.5 || 0.5; h.z += c / u * 0.5; } y = [h.x, h.y, h.z]; }
    var dx = y[0] - h.x, dz = y[2] - h.z, m = Math.hypot(dx, dz) || 1;
    h.x = y[0]; h.y = y[1]; h.z = y[2]; h.vx = dx / m * 0.25; h.vz = dz / m * 0.25; h.vy = 0.2; this.o.kirli = true;
    if (v._ === this.o.ben._ && this.o.tick - (this.sonItme || -99) > 20) { this.sonItme = this.o.tick; this.o.yay({ t: 'yapildi', ad: 'bolge:itti:' + i }); this.o.yay({ t: 'itildi', x: h.x, y: h.y, z: h.z }); }
  };

  // ---- Yayıcı ----

  P.yayiciTik = function (b, i) {
    var o = this.o, self = this, r = Number(b.yaricap) || 0, yakin = null, d = this.yayicilar;
    if (o.tick % Math.max(b.siklik || 5, 1) || K.bosMu(b.kosul)) return;
    if (r > 0) {
      yakin = o.oyuncular.filter(function (p) { return Math.hypot(p._.x - b.x - 0.5, p._.y - b.y, p._.z - b.z - 0.5) <= r; })[0];
      if (!yakin) { if (b.kapat) bas(false); return; }
    }
    // Önce kimseye bağlı olmadan sorar; yarıçap verilmişse sonra yakındaki oyuncuyla.
    bas(this.kosulTutar(b.kosul, this.baglam(null), false) || !!yakin && this.kosulTutar(b.kosul, this.baglam(yakin), false));
    function bas(v) {
      if (!!d[i] === v) return;
      d[i] = v; o.bloklar[[b.x, b.y, b.z]] = T.hamBlok('mappet:emitter', v ? 1 : 0); o.blokSurum++; o.kirli = true;
      self.sinyal(b.x, b.y, b.z, v);
      o.yay({ t: 'sinyal', x: b.x, y: b.y, z: b.z, acik: v });
    }
  };
  /** Kızıltaş: yayıcının yanındaki lambayı ve demir kapıyı, tozla taşıyarak açar kapatır. */
  P.sinyal = function (x, y, z, acik) {
    var o = this.o, kuyruk = [[x, y, z, 0]], gorulen = {};
    while (kuyruk.length) {
      var k = kuyruk.shift();
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function (d) {
        var a = [k[0] + d[0], k[1] + d[1], k[2] + d[2]], id = o.blokAl(a[0], a[1], a[2])._.id;
        if (gorulen[a]) return;
        gorulen[a] = 1;
        if (id === 'redstone_wire') { if (k[3] < 15) kuyruk.push(a.concat(k[3] + 1)); }
        else if (/^(lit_)?redstone_lamp$/.test(id)) koy(a, acik ? 'lit_redstone_lamp' : 'redstone_lamp', 0);
        else if (id === 'iron_door') [a, [a[0], a[1] + 1, a[2]], [a[0], a[1] - 1, a[2]]].forEach(function (p) { if (o.blokAl(p[0], p[1], p[2])._.id === 'iron_door') { gorulen[p] = 1; koy(p, 'iron_door', acik ? 4 : 0); } });
      });
    }
    function koy(a, id, meta) { o.bloklar[a] = T.hamBlok(id, meta); o.blokSurum++; o.kirli = true; if (id === 'iron_door') o.yay({ t: 'ses', kim: null, ad: acik ? 'block.iron_door.open' : 'block.iron_door.close', perde: 1 }); }
  };

  // ---- Koşullu model: listede tutan son görünüm kazanır ----

  P.modelTik = function (b, i) {
    if (this.o.tick % Math.max(b.siklik || 1, 1)) return;
    var self = this, m = null;
    (b.modeller || []).forEach(function (x) { if (self.kosulTutar(x.kosul, self.baglam(self.o.ben), false)) m = x.morph; });
    if (this.modeller[i] !== m) { this.modeller[i] = m; this.o.kirli = true; }
  };
  /** Koşullu model bloklarının oyuncuya görünen hali (ekrana yollanır). */
  P.gorunenModeller = function () {
    var self = this;
    return (this.k.blocks || []).map(function (b, i) {
      var m = b.id === 'condition_model' && self.modeller[i], g = m && T.gorunus(m);
      return g ? { uuid: 'm' + i, tur: g.tur, gorunus: g, ad: '', x: b.x + 0.5, y: b.y, z: b.z + 0.5, yaw: b.yaw === undefined ? 180 : b.yaw, can: 1, enCok: 1, cansiz: true, elde: g.elde } : null;
    }).filter(Boolean);
  };

  // ---- State değişince ----

  P.stateDegisti = function (defter, k, onceki, simdi) {
    var o = this.o, l = (this.k.settings || {}).state_changed, sahip = null;
    if (this.stateHaber) this.stateHaber(defter, k);
    if (!l || !l.length || this.stateDerin > 8) return;
    if (defter !== o.defter) { sahip = o.hepsi().filter(function (v) { return v._.defter === defter; })[0]; if (!sahip) return; }
    this.stateDerin = (this.stateDerin || 0) + 1;
    this.tetik(l, this.baglam(sahip, null, { key: k, current: simdi === undefined ? null : simdi, previous: onceki === undefined ? null : onceki }), 'settings/state_changed');
    this.stateDerin--;
  };

  // ---- Bir tick ----

  Sistem.TIK = Sistem.TIK || [];
  Sistem.TIK.push(function () {
    var self = this;
    (this.k.blocks || []).forEach(function (b, i) {
      if (b.id === 'region') self.bolgeTik(b, i);
      else if (b.id === 'emitter') self.yayiciTik(b, i);
      else if (b.id === 'condition_model') self.modelTik(b, i);
    });
  });
  Sistem.KUR = Sistem.KUR || [];
  Sistem.KUR.push(function () { this.bolgeler = {}; this.yayicilar = {}; this.modeller = {}; });

  // Tetikleyicideki komutlarda ${...} çalışır.
  Sistem.TETIK.command = function (t, b) { if (t.komut) this.komut(this.doldur(t.komut, b), b.ozne, true); };
  // Panelden state yazma
  Sistem.IS = Sistem.IS || {};
  Sistem.IS.durum = function (i) {
    var d = i.hedef === 'oyuncu' ? this.o.ben._.defter : this.o.defter;
    if (i.sil) d.reset(i.anahtar); else if (typeof i.deger === 'number') d.setNumber(i.anahtar, i.deger); else d.setString(i.anahtar, i.deger);
  };
  return Sistem;
});
