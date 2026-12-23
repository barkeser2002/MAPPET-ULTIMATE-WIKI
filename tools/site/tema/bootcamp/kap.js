/* Mappet Bootcamp: tile entity'ler ve kaplar (sandık, fırın, levha...).

   Dünyadaki bir bloğun yanında veri taşıyan parçası burada durur. Kurallar Mappet'in ve Minecraft 1.12.2'nin
   kurallarıdır: kap olmayan yerde getInventory null, sandıkta olmayan göz hata, setStack kopya almaz.

     ortam: { "kaplar": [{ "id": "chest", "yer": [2, 64, 3], "meta": 3, "ic": { "0": ["apple", 3] }, "ad": "Ganimet", "veri": { "ganimet": true } },
                         { "id": "standing_sign", "yer": [1, 64, 3], "yazi": ["Birinci satır", "İkinci"] }] }

   Bu dosya aynı zamanda öteki eklerin (toplu.js, isin.js...) takıldığı yerdir: T.KUR dünya kurulunca,
   T.EK ekrandan iş gelince, T.ANLIK ekrana gönderilecek resim hazırlanınca çağrılır.
   Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./denetim.js'), require('./mappet.js'));
  else kok.Kap = kur(kok.Taklit, kok.Denetim, kok.Sistem);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim, Sistem) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, hataAt = A.hataAt;
  function tam(x, ad) { return Math.trunc(sayi(x, ad)) + 0; }

  // ---- Eklerin takıldığı yer ----

  var Eski = T.Ortam;
  T.KUR = []; T.EK = {}; T.ANLIK = [];
  T.Ortam = function (ayar) { var self = this; Eski.call(this, ayar); T.KUR.forEach(function (f) { f(self, ayar || {}); }); };
  T.Ortam.prototype = Eski.prototype;
  var O = Eski.prototype, eskiAnlik = O.anlik, eskiKoy = O.blokKoy;
  O.anlik = function (bilinen) { var d = eskiAnlik.call(this, bilinen), self = this; T.ANLIK.forEach(function (f) { f(self, d); }); return d; };
  O.ekIs = function (i) { if (T.EK[i.ad]) T.EK[i.ad](this, i); };

  // ---- Hangi blok ne taşır: [tile entity kimliği, göz sayısı (0: kap değil), adı, ekrandaki adı] ----

  var TUR = {
    chest: ['chest', 27, 'container.chest', 'Sandık'], trapped_chest: ['chest', 27, 'container.chest', 'Sandık'], white_shulker_box: ['shulker_box', 27, 'container.shulkerBox', 'Shulker Kutusu'],
    dispenser: ['dispenser', 9, 'container.dispenser', 'Fırlatıcı'], dropper: ['dropper', 9, 'container.dropper', 'Bırakıcı'], hopper: ['hopper', 5, 'container.hopper', 'Huni'],
    furnace: ['furnace', 3, 'container.furnace', 'Fırın'], lit_furnace: ['furnace', 3, 'container.furnace', 'Fırın'], beacon: ['beacon', 1, 'container.beacon', 'Fener'],
    ender_chest: ['ender_chest', 0], standing_sign: ['sign', 0], wall_sign: ['sign', 0], noteblock: ['noteblock', 0], jukebox: ['jukebox', 0], mob_spawner: ['mob_spawner', 0],
    command_block: ['command_block', 0], enchanting_table: ['enchanting_table', 0], skull: ['skull', 0], daylight_detector: ['daylight_detector', 0], bed: ['bed', 0], flower_pot: ['flower_pot', 0]
  };

  function anahtar(x, y, z) { return x + ',' + y + ',' + z; }
  /** Bloğun tile entity kaydı; o blokta yoksa null. Blok kırılınca kayıt da gider. */
  O.kapAl = function (x, y, z) {
    var k = anahtar(x, y, z), id = this.blokAl(x, y, z)._.id, t = TUR[id], r = this.kaplar[k];
    if (r && (!t || r.tur !== t[0])) { r.gecersiz = true; delete this.kaplar[k]; r = null; }
    if (r || !t) return r || null;
    r = this.kaplar[k] = { tur: t[0], ic: t[1] ? new Array(t[1]).fill(null) : null, adi: t[2] || '', baslik: t[3] || '', ozelAd: '', yazi: t[0] === 'sign' ? ['', '', '', ''] : null, forge: { d: {} }, gecersiz: false, x: x, y: y, z: z };
    return r;
  };
  O.blokKoy = function (b, x, y, z) {
    var k = anahtar(Math.floor(x), Math.floor(y), Math.floor(z)), r = this.kaplar && this.kaplar[k], self = this;
    eskiKoy.call(this, b, x, y, z);
    if (!r || (TUR[b._.id] || [])[0] === r.tur) return;
    r.gecersiz = true; delete this.kaplar[k];
    // Kap kırılınca içindekiler yere saçılır.
    (r.ic || []).forEach(function (e) { if (e) { var v = self.varlikEkle('item', r.x + 0.5, r.y + 0.3, r.z + 0.5); v._.esya = e; v._.dusen = self.tick; } });
  };

  // ---- IScriptInventory: sandığın içi ----

  var Oz = Object.getPrototypeOf(new Eski({}).ben.getInventory()), Bilesik = null;
  function esyaBos() { return T.esya('air', 0); }
  var KapIci = sinif('IScriptInventory', {
    size: function () { return this._.r.ic.length; },
    isEmpty: function () { return this._.r.ic.every(function (e) { return !e || e.isEmpty(); }); },
    // Oyuncunun envanterinden farkı: olmayan göz boş eşya değil, Java hatasıdır.
    getStack: function (i) {
      i = tam(i, 'getStack');
      if (i < 0 || i >= this._.r.ic.length) hataAt('java.lang.ArrayIndexOutOfBoundsException: ' + i, 'Bu kapta ' + this._.r.ic.length + ' göz var ve numaralar 0\'dan başlar: son göz ' + (this._.r.ic.length - 1) + '. Göz numarasını size() ile sınırla.');
      var e = this._.r.ic[i]; return e && !e.isEmpty() ? e : esyaBos();
    },
    setStack: function (i, e) {
      i = tam(i, 'setStack');
      if (i >= 0 && i < this._.r.ic.length) { this._.r.ic[i] = e && !e.isEmpty() ? e : null; this._.o.kirli = true; }
    },
    removeStack: function (i) { i = tam(i, 'removeStack'); var l = this._.r.ic, e = l[i] || esyaBos(); if (i >= 0 && i < l.length) l[i] = null; this._.o.kirli = true; return e; },
    clear: function () { for (var i = 0; i < this._.r.ic.length; i++) this._.r.ic[i] = null; this._.o.kirli = true; },
    getName: function () { return this._.r.ozelAd || this._.r.adi; },
    hasCustomName: function () { return !!this._.r.ozelAd; },
    setName: function (a) { this._.r.ozelAd = a === null || a === undefined ? '' : String(a); this._.o.kirli = true; }
  }, Oz);

  // ---- IScriptTileEntity ----

  function nbt(o, js) { return o.mappet.createCompoundFromJS(js); }
  var Tile = sinif('IScriptTileEntity', {
    getId: function () { return 'minecraft:' + this._.r.tur; },
    isInvalid: function () { return this._.r.gecersiz; },
    // Kopyadır: üzerinde yazılan, setData ile geri konmadıkça dünyaya geçmez.
    getData: function () {
      var r = this._.r, js = { id: 'minecraft:' + r.tur, x: r.x, y: r.y, z: r.z }, c;
      if (r.yazi) r.yazi.forEach(function (s, i) { js['Text' + (i + 1)] = JSON.stringify({ text: s }); });
      if (r.ozelAd) js.CustomName = r.ozelAd;
      c = nbt(this._.o, js);
      if (r.ic) c._.d.Items = r.ic.map(function (e, i) {
        var h = e && !e.isEmpty() ? { d: { Slot: i, id: 'minecraft:' + e._.id, Count: e._.n, Damage: e._.meta || 0 } } : null;
        if (h && e._.tag) h.d.tag = e._.tag;
        return h;
      }).filter(Boolean);
      if (Object.keys(r.forge.d).length) c._.d.ForgeData = r.forge;
      return c.copy();
    },
    setData: function (n) {
      if (!n || !n._) hataAt('java.lang.NullPointerException', 'setData bir NBT bileşiği ister. Önce tile.getData() ile al, değiştir, sonra geri koy.');
      var r = this._.r, d = n._.d;
      if (r.yazi) for (var i = 0; i < 4; i++) { var s = String(d['Text' + (i + 1)] || ''); try { var j = JSON.parse(s); r.yazi[i] = typeof j === 'string' ? j : String((j && j.text) || ''); } catch (e) { r.yazi[i] = s; } }
      r.ozelAd = typeof d.CustomName === 'string' ? d.CustomName : '';
      if (r.ic) {
        for (i = 0; i < r.ic.length; i++) r.ic[i] = null;
        (d.Items || []).forEach(function (x) { var h = x.d, e = T.esya(h.id, h.Count, h.Damage); if (h.tag) e._.tag = h.tag; if (h.Slot >= 0 && h.Slot < r.ic.length) r.ic[h.Slot] = e; });
      }
      this._.o.kirli = true;
    },
    // Canlıdır: yazdığın anda bloğun içinde kalır ve dünya kaydıyla saklanır.
    getTileData: function () { var c = nbt(this._.o, {}); return yeni(Object.getPrototypeOf(c), this._.r.forge); }
  });

  function yer(x, y, z, ad) { return [tam(x, ad), tam(y, ad), tam(z, ad)]; }
  A.Dunya.hasTileEntity = function (x, y, z) { var p = yer(x, y, z, 'hasTileEntity'); return !!this._.o.kapAl(p[0], p[1], p[2]); };
  A.Dunya.getTileEntity = function (x, y, z) { var p = yer(x, y, z, 'getTileEntity'), r = this._.o.kapAl(p[0], p[1], p[2]); return r ? yeni(Tile, { o: this._.o, r: r }) : null; };
  A.Dunya.hasInventory = function (x, y, z) { var p = yer(x, y, z, 'hasInventory'), r = this._.o.kapAl(p[0], p[1], p[2]); return !!r && !!r.ic; };
  A.Dunya.getInventory = function (x, y, z) { var p = yer(x, y, z, 'getInventory'), r = this._.o.kapAl(p[0], p[1], p[2]); return r && r.ic ? yeni(KapIci, { o: this._.o, r: r, y: r.ic }) : null; };

  // ---- INBTList: Items gibi listeleri okumak için ----

  Bilesik = Object.getPrototypeOf(new Eski({}).mappet.createCompound());
  var Liste = sinif('INBTList', {
    isCompound: function () { return false; }, isList: function () { return true; }, isEmpty: function () { return !this._.l.length; }, size: function () { return this._.l.length; },
    has: function (i) { return i >= 0 && i < this._.l.length; }, remove: function (i) { this._.l.splice(i, 1); },
    getString: function (i) { var v = this._.l[i]; return typeof v === 'string' ? v : ''; }, getInt: function (i) { return Math.trunc(Number(this._.l[i]) || 0); }, getDouble: function (i) { return Number(this._.l[i]) || 0; },
    getCompound: function (i) { var v = this._.l[i]; return yeni(Bilesik, v && v.d ? v : { d: {} }); },
    addString: function (v) { this._.l.push(String(v)); }, addInt: function (v) { this._.l.push(tam(v, 'addInt')); }, addDouble: function (v) { this._.l.push(sayi(v, 'addDouble')); }, addCompound: function (v) { this._.l.push(v._); }
  });
  if (!Bilesik.getList) Bilesik.getList = function (k) { var v = this._.d[k]; return yeni(Liste, { l: Array.isArray(v) ? v : [] }); };
  if (!Bilesik.setList) Bilesik.setList = function (k, v) {
    if (!v || v.__sinif !== 'INBTList') hataAt('Can not invoke method setList with the passed arguments; they do not match any of its method signatures.', 'setList ikinci sırada bir liste ister, sen ' + (typeof v === 'string' ? '"' + v + '" yazısını' : v && v.__sinif === 'INBTCompound' ? 'tek bir kutu (compound)' : 'başka bir şey') + ' verdin. Listeyi mappet.createList() ile yap, adını tırnaksız yaz.');
    this._.d[k] = v._.l;
  };

  // ---- Sağ tık ve sandık ekranı ----

  /** Kabın ekranını açar. Kap olmayan blokta bir şey olmaz. */
  O.kapAc = function (x, y, z) { var r = this.kapAl(x, y, z); if (!r || !r.ic) return false; this.acikKap = { r: r, no: this.sayac++ }; this.kirli = true; return true; };
  /** Bir bloğa sağ tıklama (block_interact): önce script çalışır; olayı iptal etmediyse blok açılır. */
  O.blokTikla = function (i) {
    var y = i.x === undefined ? (this.ayar_.tik || [['', 0, 64, 0]])[0].slice(1) : [i.x, i.y, i.z], b = this.blokAl(y[0], y[1], y[2]);
    this.acikKap = null;
    var s = this.tetikle('main', this.ben, { x: y[0], y: y[1], z: y[2], block: b.getBlockId(), meta: b.getMeta(), hand: 'main' });
    s.acildi = !s.iptal && this.kapAc(y[0], y[1], y[2]);
    return s;
  };
  // Panel dersi: bloğa sağ tık önce Sunucu ayarları'ndaki tetikleyicileri çalıştırır, iptal edilmezse kap açılır.
  var eskiIs = Sistem.prototype.is;
  Sistem.prototype.is = function (i) {
    var s = eskiIs.call(this, i), o = this.o;
    if (i.tur !== 'blok' || i.el === 'sol' || !o.kaplar || !o.kaplar[anahtar(i.x, i.y, i.z)]) return s;
    o.acikKap = null; s.acildi = !s.iptal && o.kapAc(i.x, i.y, i.z);
    return s;
  };
  T.EK.kap = function (o, i) {
    var a = o.acikKap, p = o.ben, y = p._.env._.y, e, l, n;
    if (!a) return;
    if (i.kapat) { o.acikKap = null; o.kirli = true; return; }
    if (i.al !== undefined && (e = a.r.ic[i.al])) { a.r.ic[i.al] = null; p.giveItem(e); }
    else if (i.koy !== undefined && (e = y[i.koy])) {
      l = a.r.ic; n = 0;
      while (n < l.length && l[n]) n++;
      if (n < l.length) { l[n] = e; y[i.koy] = null; }
    }
    o.kirli = true;
  };
  function gozler(l) { return l.map(function (e) { return e && !e.isEmpty() ? { id: e._.id, n: e._.n, ad: e._.tag ? e.getDisplayName() : '', lore: e._.tag ? e.getLoreList()._d.slice() : null } : null; }); }

  T.KUR.push(function (o, ayar) {
    o.kaplar = {}; o.acikKap = null;
    (ayar.kaplar || []).forEach(function (k) {
      var y = k.yer, r;
      o.bloklar[[y[0], y[1], y[2]]] = T.hamBlok(k.id || 'chest', k.meta || 0);
      r = o.kapAl(y[0], y[1], y[2]);
      if (!r) return;
      if (k.ad) r.ozelAd = k.ad;
      for (var v in k.veri || {}) r.forge.d[v] = k.veri[v];          // getTileData'nın içi
      if (k.yazi && r.yazi) k.yazi.forEach(function (s, i) { r.yazi[i] = s; });
      for (var i in k.ic || {}) { var e = k.ic[i]; r.ic[i] = Array.isArray(e) ? T.esya(e[0], e[1], e[2]) : typeof e === 'string' ? T.esya(e, 1) : T.esya(e.id, e.n || 1); if (e.ad) r.ic[i].setDisplayName(e.ad); }
    });
  });
  T.ANLIK.push(function (o, d) {
    var a = o.acikKap, b = o.ben._, l = [];
    if (a && (a.r.gecersiz || Math.hypot(a.r.x + 0.5 - b.x, a.r.y + 0.5 - b.y, a.r.z + 0.5 - b.z) > 8)) a = o.acikKap = null;
    d.kap = a ? { no: a.no, ad: a.r.ozelAd || a.r.baslik, goz: gozler(a.r.ic), canta: gozler(b.env._.y.slice(0, 9)) } : null;
    for (var k in o.kaplar) { var r = o.kaplar[k]; if (r.yazi && r.yazi.join('')) l.push({ x: r.x + 0.5, y: r.y + 0.8, z: r.z + 0.5, satir: r.yazi }); }
    d.levhalar = l;
  });

  // ---- Denetim: d.kap(x, y, z), d.kapta(id, x, y, z), d.blokTikla(x, y, z) ----

  var De = Denetim.Deneme.prototype;
  /** Kabın içi: [{ goz, id, n }] */
  De.kap = function (x, y, z) { var r = this.ortam.kapAl(x, y, z); if (!r || !r.ic) throw new Denetim.Kaldi(x + ', ' + y + ', ' + z + ' noktasında bir kap yok.'); return r.ic.map(function (e, i) { return e && !e.isEmpty() ? { goz: i, id: e._.id, n: e._.n, e: e } : null; }).filter(Boolean); };
  De.kapta = function (id, x, y, z) { return this.kap(x, y, z).reduce(function (n, e) { return n + (e.id === id ? e.n : 0); }, 0); };
  De.kapBosalt = function (x, y, z) { var r = this.ortam.kapAl(x, y, z); r.ic.forEach(function (e, i) { r.ic[i] = null; }); };
  /** Bloğa sağ tıklar: { acildi: kabın ekranı açıldı mı, iptal } */
  De.blokTikla = function (x, y, z, kim) {
    var eski = this.ortam.ben;
    if (kim) this.ortam.ben = kim;
    try { return this._bak(this.ortam.blokTikla({ x: x, y: y, z: z })); } finally { this.ortam.ben = eski; }
  };

  return { TUR: TUR, tam: tam };
});
