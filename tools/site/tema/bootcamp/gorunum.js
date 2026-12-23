/* Mappet Bootcamp: görünüşler. Morph, havada görüntü (displayMorph), HUD sahnesi, doku adresi, kamera sahnesi.

     ortam: { "gorus": 1,                                    adım arkadan görüşle açılır (Görüş düğmesi yine çalışır)
              "npcler": [{ "npc": "koylu", "x": 0.5, "z": 5.5, "morph": "{...}", "ad": "Köylü" }],      kod adımında NPC
              "bolgeler": [{ "yer": [0, 8], "r": 4, "giris": "giris", "cikis": "cikis" }],              kod adımında bölge: scriptin fonksiyonunu çağırır
              "huds": { "amblem": { "morphlar": [{ "morph": "{...}", "orto": true, "ox": 0, "oy": 1 }] } },
              "dokular": ["amblem"],
              "sahneler": { "kale_turu": { "sure": 120, "kare": [[0, x, y, z, yaw, pitch], ...] } } }   Aperture sahnesi

   Kurallar Metamorph, Blockbuster ve Mappet sınıflarındaki gibidir: bozuk metin null verir, giyilen morph canlı
   nesnedir, aynı türden yeni morph onun içine karışır, yanlış HUD adı false döner, yanlış sahne adı sessiz kalır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./uretim.js'), require('./denetim.js'), require('./poz.js'), require('./kap.js'));
  else kok.Gorunum = kur(kok.Taklit, kok.Sistem, kok.Denetim, kok.Poz);
})(typeof self !== 'undefined' ? self : this, function (T, Sistem, Denetim, Poz) {
  'use strict';

  var A = T.arac, sinif = A.sinif, yeni = A.yeni, sayi = A.sayi, hataAt = A.hataAt, O = T.Ortam.prototype, D = Denetim.Deneme.prototype;
  var Bilesik = Object.getPrototypeOf(new T.Ortam({}).mappet.createCompound());
  function tam(x, ad) { return Math.trunc(sayi(x, ad)); }

  // ---- NBT metni ----
  // Oyunun kendi okuyucusu gibi: tırnak, virgül ya da ayraç hatasında metnin tamamı reddedilir.
  // Listelerin türü saklanır (l.tip), çünkü poz yalnız ondalık (f) listeyi okur.

  function oku(s) {
    s = String(s); var i = 0;
    function bosluk() { while (/\s/.test(s[i] || '')) i++; }
    function dur() { throw 0; }
    function bekle(c) { bosluk(); if (s[i] !== c) dur(); i++; }
    function tirnakli() { var y = ''; i++; while (i < s.length) { var c = s[i++]; if (c === '\\') { if (s[i] !== '"' && s[i] !== '\\') dur(); y += s[i++]; } else if (c === '"') return y; else y += c; } dur(); }
    function ciplak() { var m = /^[\w.+\-]*/.exec(s.slice(i))[0]; i += m.length; return m; }
    function tur(v) { return v && v.d ? 'compound' : Array.isArray(v) ? 'list' : typeof v === 'string' ? 'string' : sonTur; }
    var sonTur = '';
    function deger() {
      bosluk();
      if (s[i] === '"') return tirnakli();
      if (s[i] === '{') return bilesik();
      if (s[i] === '[') return liste();
      var m = ciplak(), n;
      if (!m) dur();
      if (/^(true|false)$/i.test(m)) { sonTur = 'byte'; return /^true$/i.test(m) ? 1 : 0; }
      n = /^([-+]?(?:\d+\.?|\d*\.\d+)(?:e[-+]?\d+)?)([fd])$/i.exec(m); if (n) { sonTur = n[2].toLowerCase() === 'f' ? 'float' : 'double'; return Number(n[1]); }
      n = /^([-+]?(?:0|[1-9]\d*))([bslBSL]?)$/.exec(m); if (n) { sonTur = { b: 'byte', s: 'short', l: 'long' }[n[2].toLowerCase()] || 'int'; if (sonTur === 'int' && Number(n[1]) !== (n[1] | 0)) return m; return Number(n[1]); }      // int'e sığmayan sayı yazı olur
      if (/^[-+]?(?:\d+\.|\d*\.\d+)(?:e[-+]?\d+)?$/i.test(m)) { sonTur = 'double'; return Number(m); }
      return m;
    }
    function bilesik() {
      var y = { d: {} }; bekle('{'); bosluk();
      while (s[i] && s[i] !== '}') {
        var k = s[i] === '"' ? tirnakli() : ciplak(); if (!k) dur();
        bekle(':'); y.d[k] = deger(); bosluk();
        if (s[i] !== ',') break;
        i++; bosluk();
      }
      bekle('}'); return y;
    }
    function liste() {
      var y = [], t = null; bekle('['); bosluk();
      if (/^[BIL];/.test(s.slice(i, i + 2))) { t = s[i] + 'dizi'; i += 2; bosluk(); }
      while (s[i] && s[i] !== ']') {
        var v = deger(), u = tur(v); if (t === null) t = u; else if (!/dizi$/.test(t) && t !== u) dur();      // karışık türlü liste olmaz
        y.push(v); bosluk(); if (s[i] !== ',') break; i++; bosluk();
      }
      bekle(']'); y.tip = t; return y;
    }
    try { var son = bilesik(); bosluk(); return i < s.length ? null : son; } catch (e) { if (e !== 0) throw e; return null; }
  }
  function kopya(v) {
    if (Array.isArray(v)) { var l = v.map(kopya); l.tip = v.tip; return l; }
    if (!v || !v.d) return v;
    var y = { d: {} }; for (var k in v.d) y.d[k] = kopya(v.d[k]); return y;
  }
  function yaz(v, f) {
    if (v && v.d) return '{' + Object.keys(v.d).map(function (k) { return (/^[\w.+\-]+$/.test(k) ? k : JSON.stringify(k)) + ':' + yaz(v.d[k]); }).join(',') + '}';
    if (Array.isArray(v)) return '[' + v.map(function (x) { return yaz(x, v.tip === 'float'); }).join(',') + ']';
    if (typeof v === 'number') return f ? (v % 1 ? String(v) : v + '.0') + 'f' : String(v);
    return typeof v === 'string' ? '"' + v.replace(/(["\\])/g, '\\$1') + '"' : typeof v === 'boolean' ? (v ? '1b' : '0b') : String(v);
  }
  Bilesik.copy = function () { return yeni(Bilesik, kopya(this._)); };
  Bilesik.stringify = Bilesik.toString = function () { return yaz(this._); };
  A.Fabrika.createCompound = function (s) { return yeni(Bilesik, s === undefined || s === null ? { d: {} } : oku(s) || { d: {} }); };

  Bilesik.setInt = function (k, v) { this._.d[k] = sayi(v, 'setInt') | 0; };      // 0xffff0000 gibi büyük renk sayısı eksiye döner, renk aynıdır
  var Liste = Object.getPrototypeOf(yeni(Bilesik, { d: {} }).getList('x'));
  Liste.addFloat = function (v) { v = sayi(v, 'addFloat'); if (!this._.l.length) this._.l.tip = 'float'; this._.l.push(v); };
  Liste.getFloat = function (i) { return Number(this._.l[i]) || 0; };
  if (!A.Fabrika.createList) A.Fabrika.createList = function () { return yeni(Liste, { l: [] }); };

  // ---- Morph nesnesi ----

  // Metamorph'un morphs.json dosyasındaki ilk ayarlar: [can, hız]
  var AYAR = { chicken: [4], bat: [6], wolf: [8], ocelot: [10, 0.15], rabbit: [3, 0.13], spider: [16], polar_bear: [30], villager_golem: [100], enderman: [40], cow: [10], pig: [10], sheep: [8], horse: [30], silverfish: [8], witch: [26] };
  var CANSIZ = /^(tnt|fireball|small_fireball|arrow|snowball|egg|ender_pearl|item|lightning_bolt|xp_orb|boat|minecart)$/;
  var MODELLER = { fred: 1, steve: 1, alex: 1 };

  function dolu(n) { return !!n && !!n.d; }
  function ad(n) { return dolu(n) && typeof n.d.Name === 'string' ? n.d.Name : ''; }
  /** Bu NBT'den morph çıkar mı? Çıkmıyorsa createMorph null döner. */
  function olur(n) {
    var a = ad(n), m;
    if (!a) return false;
    if (/^blockbuster\./.test(a) || /^(label|block|item|structure|particle|snowstorm|sequencer|tracker|light)$/.test(a) || /^player$/i.test(a)) return true;
    m = /^(?:minecraft:)?([a-z_]+)$/.exec(a);
    return !!m && !CANSIZ.test(m[1]) && (T.VARLIK_ADI ? T.VARLIK_ADI(m[1]) : varlikMi(m[1]));
  }
  var deneyici = new T.Ortam({ rastgele: function () { return 0.5; } });
  function varlikMi(id) { var v = deneyici.dunya.spawnEntity(id, 0, 64, 0); if (v) deneyici.sil(v); return !!v; }
  function sinifi(n) { var a = ad(n); return a === 'blockbuster.image' ? 'resim' : a === 'blockbuster.structure' ? 'yapi' : /^blockbuster\./.test(a) ? 'model' : 'oteki'; }

  var Morph = sinif('AbstractMorph', { toString: function () { return 'morph:' + ad(this._.n); } });
  function morph(n) { var m = yeni(Morph, { n: kopya(n) }); Object.defineProperty(m, 'name', { enumerable: true, get: function () { return ad(m._.n); } }); return m; }
  function morphMu(m, nerede) {
    if (m === null || m === undefined) return null;
    if (m.__sinif === 'AbstractMorph') return m;
    if (m.__sinif === 'INBTCompound') return hataAt('java.lang.ClassCastException: ScriptNBTCompound cannot be cast to AbstractMorph', nerede + ' bir morph nesnesi ister, sen NBT verdin. Önce mappet.createMorph(...) ile morph yap.');
    hataAt('Can not invoke method ' + nerede + ' with the passed arguments; they do not match any of its method signatures.', nerede + ' bir morph nesnesi ister. Metinden morph yapmak için: mappet.createMorph(metin)');
  }

  A.Fabrika.createMorph = function (s) {
    var n = s === null || s === undefined ? null : s._ && s.__sinif === 'INBTCompound' ? s._ : oku(s);
    if (olur(n)) return morph(n);
    this._.o.yay({ t: 'uyari', yazi: 'createMorph null döndürdü: ' + (s === null || s === undefined ? 'metin yok' : !n ? 'metin bozuk (tırnak, virgül ya da ayraç)' : !ad(n) ? 'Name yok ya da boş' : '"' + ad(n) + '" adında bir morph yok') });
    return null;
  };
  /** Morph'un o anki halinin fotoğrafı: sonradan değişmez. */
  A.Fabrika.toNBT = function (m) { return !m ? null : m.__sinif === 'INBTCompound' ? m : m.__sinif === 'AbstractMorph' ? yeni(Bilesik, kopya(m._.n)) : null; };

  /** Doku adresi: mp.tex:<kimlik>.png. Olmaz adda mp.tex:invalid.png döner, null dönmez. */
  A.Fabrika.texture = function (s) {
    var y = s === null || s === undefined ? '' : String(s).trim().replace(/^mp\.tex:/, '').replace(/\\/g, '/').toLowerCase().replace(/\.(png|jpe?g|gif)$/, '');
    if (y && /^[a-z0-9_-][a-z0-9_.-]*(\/[a-z0-9_-][a-z0-9_.-]*)*$/.test(y) && y.length <= 92 && y !== 'invalid') return 'mp.tex:' + y + '.png';
    this._.o.yay({ t: 'kayit', duzey: 'warning', yazi: 'mappet.texture: "' + s + '" doku kimliği olamaz (a-z, 0-9, _ . - ve klasör için /)' });
    return 'mp.tex:invalid.png';
  };
  A.Fabrika.isTextureReady = function (s) { return this._.o.dokuVar(this.texture(s)); };
  O.dokuVar = function (adres) {
    var id = String(adres || '').replace(/^mp\.tex:/, ''), k = this.sistem && this.sistem.k.textures;
    return (this.ayar_.dokular || []).concat(k ? Object.keys(k).filter(function (x) { return !k[x].yerel; }) : []).some(function (x) { return x.replace(/\.png$/, '') + '.png' === id; });
  };

  // ---- Ekrana gidecek görünüş ----

  var eskiGorunus = T.gorunus;
  function rgb(c) { return [c >> 16 & 255, c >> 8 & 255, c & 255]; }
  function gorunus(m) {
    var n = m && m.d ? m : oku(m) || { d: {} }, d = n.d, a = ad(n), g, s = d.Skin, c;
    if (a === 'label') return { tur: 'yazi', yazi: String(d.Label === undefined ? '' : d.Label), renk: rgb(d.Color === undefined ? 0xffffff : d.Color), kart: !!d.Billboard, golge: !!d.Shadow, zemin: d.Background ? rgb(d.Background) : null, zeminAlfa: d.Background ? (d.Background >>> 24) / 255 : 0, ax: d.AnchorX === undefined ? 0.5 : d.AnchorX, ay: d.AnchorY === undefined ? 0.5 : d.AnchorY };
    if (a === 'blockbuster.image') return { tur: 'resim', doku: String(d.Texture || ''), kart: !!d.Billboard, olcek: d.Scale || 1, renk: rgb(d.Color === undefined ? 0xffffff : d.Color), alfa: d.Color === undefined ? 1 : (d.Color >>> 24) / 255 };
    if (a === 'item') return { tur: 'esya', el: d.Stack && d.Stack.d ? T.kisa(d.Stack.d.id || '') : 'stick' };
    if (/^player$/i.test(a)) return { tur: 'player' };
    if (Array.isArray(s)) { c = s[s.length - 1] || { d: {} }; d = Object.assign({}, d, { Skin: c.d ? c.d.Path || '' : String(c) }); c = c.d && c.d.Color; } else if (s && s.d) d = Object.assign({}, d, { Skin: '' });      // McLib yalnız yazıyı ve listeyi okur, tek kutuyu yok sayar
    g = eskiGorunus(yaz({ d: d })); if (!g) return null;
    if (/^blockbuster\./.test(a)) {
      if (!MODELLER[a.slice(12)] && !(T.EKMODEL || {})[a.slice(12)]) return { tur: 'yok' };       // modeli olmayan ad: morph vardır, görünen bir şey yoktur
      if (c !== undefined) g.boya = rgb(c);
      if (d.CustomPose || d.Pose && !/^kilic_/.test(d.Pose)) g.poz = Poz.coz({ d: d });
    }
    return g;
  }
  T.gorunus = gorunus; T.morphOku = oku; T.morphYaz = yaz;

  // ---- Giymek ----

  /** v bu morph'u giyer. Kural: ikisi de Blockbuster modeliyse (ya da ikisi de resimse) yeni morph eskisinin içine karışır. */
  O.giydir = function (v, m) {
    var h = v._, once = h.morf, b = null, a, t = this.tick;
    if (m) {
      var ayni = once && sinifi(once._.n) !== 'oteki' && sinifi(once._.n) === sinifi(m._.n), an = m._.n.d.Animation && m._.n.d.Animation.d || {};
      if (sinifi(m._.n) === 'model') {
        b = Poz.coz(m._.n);
        a = ayni && an.Animates && h.gecis ? Poz.simdi(h.gecis, t - h.gecis.bas) : null;
        h.gecis = { no: this.sayac++, a: a, b: b, bas: t, sure: a ? (an.Duration === undefined ? 10 : an.Duration) : 0, egri: an.Interp || 0 };
      } else h.gecis = null;
      if (ayni) once._.n = kopya(m._.n); else h.morf = morph(m._.n);
    } else { h.morf = null; h.gecis = null; }
    h.morfMetni = h.morf ? yaz(h.morf._.n) : '';
    this.kirli = true;
  };
  /** Metni dışarıdan değişmişse (panel, durum değişikliği) canlı nesneyi ona uydurur. */
  function morfu(v) {
    var h = v._, metin = (h.hal ? h.hal.morph : h.morph) || '', n;
    if (metin !== (h.morfMetni || '')) { n = oku(metin); v._.o.giydir(v, olur(n) ? morph(n) : null); h.morfMetni = metin; }
    return h.morf || null;
  }

  A.Varlik.getMorph = function () { return this._.hal ? morfu(this) : null; };
  A.Varlik.setMorph = function (m) {
    m = morphMu(m, 'setMorph');
    if (!this._.hal) return false;      // yalnız oyuncu, NPC ve Blockbuster aktörü morph taşır
    morfu(this); this._.o.giydir(this, m);
    this._.hal.morph = this._.morfMetni; this._.o.sistem.halDegisti(this);
    return true;
  };
  A.Oyuncu.getMorph = function () { return morfu(this); };
  A.Oyuncu.setMorph = function (m) { this._.o.oyuncuyaGiydir(this, morphMu(m, 'setMorph')); return true; };

  function ayari(v) {
    var m = morfu(v); if (!m) return null;
    var s = m._.n.d.Settings, a = AYAR[T.kisa(ad(m._.n))] || [];
    return s && s.d ? { can: s.d.HP === undefined ? 20 : s.d.HP, hiz: s.d.Speed === undefined ? 0.1 : s.d.Speed } : { can: a[0] || 20, hiz: a[1] || 0.1 };
  }
  O.oyuncuyaGiydir = function (p, m) {
    var h = p._, once = morfu(p), oran = h.can / h.enCok;
    if (!once && !m) return;
    if (!once) h.asilCan = h.enCok;
    this.giydir(p, m); h.morph = h.morfMetni;
    h.enCok = m ? ayari(p).can : h.asilCan || 20;
    h.can = Math.max(m || once ? 0.5 : 0, h.enCok * oran);      // can oranı korunur: 20/20 oyuncu 8/8 kurt olur
    this.yay({ t: 'morph', kim: h.uuid, ad: m ? ad(m._.n) : '' });
  };

  // ---- Hız ----

  A.Oyuncu.setWalkSpeed = function (n) { this._.yurume = sayi(n, 'setWalkSpeed'); };
  A.Oyuncu.getWalkSpeed = function () { return this._.yurume === undefined ? 0.1 : this._.yurume; };
  A.Oyuncu.resetWalkSpeed = function () { this._.yurume = 0.1; };
  var OZNITELIK = /^generic\.(movementSpeed|maxHealth|knockbackResistance|attackDamage|attackSpeed|armor|armorToughness|luck|followRange)$/;
  A.Varlik.setModifier = function (k, n) { if (OZNITELIK.test(String(k))) { this._.ek = this._.ek || {}; this._.ek[k] = sayi(n, 'setModifier'); } };
  A.Varlik.getModifier = function (k) { return (this._.ek || {})[k] || 0; };
  A.Varlik.removeModifier = function (k) { if (this._.ek) delete this._.ek[k]; };
  A.Varlik.removeAllModifiers = function () { this._.ek = {}; };
  /** Oyuncunun yürüme hızı (0.1 olağan). Morph giyiliyken setWalkSpeed'in yazdığı her tick ezilir. */
  O.yurumeHizi = function (p) { var h = p._, a = ayari(p); return Math.max(0, (a ? a.hiz : h.yurume === undefined ? 0.1 : h.yurume) + ((h.ek || {})['generic.movementSpeed'] || 0)); };
  var eskiYuru = O.yuru;
  O.yuru = function (g) {
    var h = this.ben._, x = h.vx, z = h.vz, k;
    if (this.cekim && this.cekim.p === this.ben) return;      // kamera sahnesinde oyuncu yürüyemez
    eskiYuru.call(this, g);
    k = this.yurumeHizi(this.ben) / 0.1;
    if (k !== 1 && h.y <= this.zemin(h.x, h.y, h.z) + 0.001) { if (h.vx) h.vx = x + (h.vx - x) * k; if (h.vz) h.vz = z + (h.vz - z) * k; }
  };

  // ---- Havada görüntü ----

  function goster(o, m, sure, y, kime, bagli, doner) {
    if (kime.length === 1 && kime[0].__sinif !== 'IScriptPlayer') hataAt('Can not invoke method displayMorph with the passed arguments; they do not match any of its method signatures.', 'displayMorph son sırada oyuncunun kendisini ister' + (typeof kime[0] === 'string' ? ', sen "' + kime[0] + '" yazısını verdin. Oyuncunun adını değil, oyuncu kutusunu yaz: p' : '. Herkes görsün istiyorsan null yaz') + '.');
    var g = gorunus(m._.n), i, l = o.goruntuler;
    if (!g) return;
    l.push({ no: o.sayac++, g: g, x: y[0], y: y[1], z: y[2], yaw: y[3], pitch: y[4], son: o.tick + tam(sure, 'displayMorph'), kime: kime.map(function (p) { return p._.uuid; }), bagli: bagli || null, doner: !!doner });
    o.yay({ t: 'goruntu', tur: g.tur, yazi: g.yazi || '', x: y[0], y: y[1], z: y[2], yaw: y[3], sure: sure, kime: kime.map(function (p) { return p._.uuid; }), kart: !!g.kart });
    o.kirli = true;
  }
  /** (morph, süre, x, y, z[, menzil]) ya da (morph, süre, x, y, z, yaw, pitch[, menzil[, oyuncu]]) */
  A.Dunya.displayMorph = function (m, sure, x, y, z) {
    var a = arguments, yon = a.length >= 7, r = a.length === 6 ? a[5] : a.length >= 8 ? a[7] : 64, p = a.length > 8 ? a[8] : null, o = this._.o;
    m = morphMu(m, 'displayMorph');
    if (!m) { o.yay({ t: 'uyari', yazi: 'displayMorph boş morph aldı; hiçbir şey görünmez' }); return; }
    x = sayi(x, 'displayMorph'); y = sayi(y, 'displayMorph'); z = sayi(z, 'displayMorph'); r = Math.max(1, Math.min(256, tam(r, 'displayMorph')));
    // Paket yalnız o an yakında olanlara gider: sonradan gelen görmez, uzaklaşanda kalır.
    goster(o, m, sure, [x, y, z, yon ? sayi(a[5], 'displayMorph') : 0, yon ? sayi(a[6], 'displayMorph') : 0], p ? [p] : o.oyuncular.filter(function (q) { return Math.hypot(q._.x - x, q._.y - y, q._.z - z) <= r; }));
  };
  /** (morph, süre, x, y, z[, dönsün mü]) ya da (..., yaw, pitch, dönsün mü[, oyuncu]): yer varlığa göredir ve onunla gider. */
  A.Varlik.displayMorph = function (m, sure, x, y, z) {
    var a = arguments, yon = a.length >= 8, p = a.length > 8 ? a[8] : null;
    m = morphMu(m, 'displayMorph'); if (!m) return;
    goster(this._.o, m, sure, [sayi(x, 'displayMorph'), sayi(y, 'displayMorph'), sayi(z, 'displayMorph'), yon ? a[5] : 0, yon ? a[6] : 0], p ? [p] : this._.o.oyuncular.slice(), this, a.length === 6 ? a[5] : a[7]);
  };

  // ---- HUD sahneleri ----

  O.hudlar = function () { return this.sistem && this.sistem.k.huds || this.ayar_.huds || {}; };
  function hudBul(o, id) { var l = o.hudlar(); return id && Object.prototype.hasOwnProperty.call(l, id) ? l[id] : null; }
  function hudHali(o, id, s) {
    return { id: id, no: o.sayac++, fov: s.fov === undefined ? 70 : s.fov, gizle: !!s.gizle, genel: !!s.genel, morflar: (s.morphlar || []).map(function (m) { return Object.assign({ orto: false, ox: 0, oy: 0, sure: 0, kay: [0, 0, 0], olcek: [1, 1, 1], don: [0, 0, 0] }, m, { n: oku(m.morph || '') || { d: {} } }); }) };
  }
  function dunyadakiler(o, p) { return o.oyuncular.filter(function (q) { return q._ !== p._; }); }
  O.hudKur = function (p, id) {
    var o = this, s = hudBul(o, id);
    if (!s) return false;
    [p].concat(s.genel ? dunyadakiler(o, p) : []).forEach(function (q) { q._.hud = q._.hud || {}; q._.hud[id] = hudHali(o, id, s); });      // yeniden açılan sahne baştan başlar
    p._.hudBenim = p._.hudBenim || {}; p._.hudBenim[id] = 1; o.kirli = true;
    return true;
  };
  O.hudKapat = function (p, id) {
    var s = hudBul(this, id);
    [p].concat(s && s.genel ? dunyadakiler(this, p) : []).forEach(function (q) { if (q._.hud) delete q._.hud[id]; });
    if (p._.hudBenim) delete p._.hudBenim[id];
    this.kirli = true;
  };
  O.hudMorph = function (p, id, i, n) {
    var s = hudBul(this, id), o = this;
    [p].concat(s && s.genel ? dunyadakiler(o, p) : []).forEach(function (q) { var h = (q._.hud || {})[id]; if (h && h.morflar[i]) { h.morflar[i].n = kopya(n); o.kirli = true; } });
  };
  A.Oyuncu.setupHUD = function (id) {
    var s = this._.o.hudKur(this, id === null || id === undefined ? '' : String(id));
    if (!s) this._.o.yay({ t: 'uyari', yazi: 'setupHUD false döndürdü: "' + id + '" adında bir HUD sahnesi yok' });
    return s;
  };
  A.Oyuncu.changeHUDMorph = function (id, i, m) {
    if (m === null || m === undefined) return;
    if (m.__sinif !== 'INBTCompound') m = morphMu(m, 'changeHUDMorph');
    this._.o.hudMorph(this, String(id), tam(i, 'changeHUDMorph'), m.__sinif === 'INBTCompound' ? m._ : m._.n);
  };
  A.Oyuncu.closeHUD = function (id) { if (id === null || id === undefined) this.closeAllHUD(); else this._.o.hudKapat(this, String(id)); };
  A.Oyuncu.closeAllHUD = function () { var p = this, o = this._.o; Object.keys(p._.hudBenim || {}).forEach(function (id) { o.hudKapat(p, id); }); p._.hud = {}; o.kirli = true; };
  function hudNbt(p, genel) {
    var y = { d: {} };
    for (var id in p._.hudBenim || {}) { var h = p._.hud[id]; if (h && (!genel || h.genel)) y.d[id] = [{ d: { Fov: h.fov, Hide: h.gizle, Global: h.genel, Morphs: h.morflar.map(function (m) { return { d: { Morph: kopya(m.n), Ortho: m.orto, OrthoX: m.ox, OrthoY: m.oy, Expire: m.sure } }; }) } }]; }
    return yeni(Bilesik, y);
  }
  A.Oyuncu.getDisplayedHUDs = function () { return hudNbt(this); };
  A.Oyuncu.getGlobalDisplayedHUDs = function () { return hudNbt(this, true); };

  Sistem.KOMUT.hud = {
    setup: { en: 2, kullanim: '<hedef> <hud>', yap: function (a, kim, yanlis) { var h = this.hedefBul(a[0], kim); if (!h || !h.ozne) return yanlis('"' + a[0] + '" oyuncusu bulunamadı'); if (!this.o.hudKur(h.ozne, a[1])) return yanlis('"' + a[1] + '" kimlikli HUD sahnesi yok.'); this.o.yay({ t: 'yapildi', ad: 'hud:' + a[1] }); return 1; } },
    close: { en: 1, kullanim: '<hedef> [hud]', yap: function (a, kim, yanlis) { var h = this.hedefBul(a[0], kim); if (!h || !h.ozne) return yanlis('"' + a[0] + '" oyuncusu bulunamadı'); if (a[1]) h.ozne.closeHUD(a[1]); else h.ozne.closeAllHUD(); return 1; } },
    morph: { en: 4, kullanim: '<hedef> <hud> <sıra> <nbt>', yap: function (a, kim, yanlis) { var h = this.hedefBul(a[0], kim), n = oku(a.slice(3).join(' ')); if (!h || !h.ozne) return yanlis('"' + a[0] + '" oyuncusu bulunamadı'); if (!n) return yanlis('NBT okunamadı: ' + a.slice(3).join(' ')); this.o.hudMorph(h.ozne, a[1], Number(a[2]) || 0, n); return 1; } }
  };
  Sistem.TAMAMLA['<hud>'] = 'huds';

  // ---- Morph tetikleyicisi ----

  /** Morph'suz blok insana döndürür. Ama tek başına duran boş blok "boş tetikleyici" sayılır; genel tetikleyiciler onu hiç çalıştırmaz. */
  Sistem.TETIK.morph = function (t, b) {
    var v = this.varlik(t.hedef || 'subject', b), n;
    if (!v || !v.setMorph) return;
    n = t.morph ? oku(t.morph) : null;
    v.setMorph(olur(n) ? morph(n) : null);
  };
  var eskiGenel = Sistem.prototype.genel;
  Sistem.prototype.genel = function (ad_, ozne, nesne, deger) {
    var l = (this.k.settings || {})[ad_] || [];
    if (l.length && l.every(function (t) { return t.tur === 'morph' && !t.morph; })) return this.baglam(ozne, nesne, deger);
    return eskiGenel.apply(this, arguments);
  };

  // ---- Kamera sahnesi (Aperture) ----
  // Sahne oynarken oyuncunun kendisi kameranın yerine gider ve bitince orada kalır; Aperture yerini geri vermez.

  function karede(l, t) {
    var i = 0; while (i < l.length - 1 && l[i + 1][0] <= t) i++;
    var a = l[i], b = l[i + 1] || a, k = b[0] > a[0] ? Math.min(1, (t - a[0]) / (b[0] - a[0])) : 0; k = k * k * (3 - 2 * k);
    return [1, 2, 3, 4, 5].map(function (j) { return a[j] + (b[j] - a[j]) * k; });
  }
  A.Oyuncu.playScene = function (ad_) {
    var o = this._.o, s = (o.ayar_.sahneler || {})[String(ad_)];
    if (!s) return;      // istemci sahneyi bulamaz, kimseye söylemez
    o.cekim = { p: this, ad: String(ad_), bas: o.tick, sure: s.sure, kare: s.kare, no: o.sayac++ };
    o.yay({ t: 'cekim', ad: String(ad_), kip: this._.kip });
    cekimTik(o); o.kirli = true;
  };
  A.Oyuncu.stopScene = function () { var o = this._.o; if (o.cekim && o.cekim.p._ === this._) { o.yay({ t: 'cekimBitti', ad: o.cekim.ad, yarida: true }); o.cekim = null; o.kirli = true; } };
  function cekimTik(o) {
    var c = o.cekim, t = c && o.tick - c.bas, k, h;
    if (!c) return;
    if (t > c.sure || o.oyuncular.indexOf(c.p) < 0) { o.yay({ t: 'cekimBitti', ad: c.ad }); o.cekim = null; o.kirli = true; return; }
    k = karede(c.kare, t); h = c.p._;
    h.x = k[0]; h.y = k[1] - 1.62; h.z = k[2]; h.yaw = k[3]; h.pitch = k[4]; h.vx = h.vy = h.vz = h.dusus = 0; o.kirli = true;
  }

  // ---- Bir tick ----

  var eskiTik = O.birTick, eskiHareket = O.hareket;
  O.birTick = function () {
    var o = this;
    eskiTik.call(o);
    if (o.goruntuler.length) { var n = o.goruntuler.length; o.goruntuler = o.goruntuler.filter(function (g) { return g.son > o.tick; }); if (n !== o.goruntuler.length) o.kirli = true; }
    cekimTik(o);
    o.oyuncular.forEach(function (p) {
      var l = p._.hud;
      for (var id in l || {}) {
        var s = l[id], degisti = false;
        s.morflar = s.morflar.filter(function (m) { if (!(m.sure > 0) || --m.sure > 0) return true; degisti = true; return false; });      // süresi biten morph gider, boş kalan sahne kapanır
        if (degisti) { o.kirli = true; if (!s.morflar.length) { delete l[id]; if (p._.hudBenim) delete p._.hudBenim[id]; } }
      }
    });
  };
  O.hareket = function (v) {
    if (this.cekim && this.cekim.p._ === v._ || v._.kip === 3 && !this.cekim) { v._.vx = v._.vy = v._.vz = v._.dusus = 0; return; }      // izleyici düşmez
    eskiHareket.call(this, v);
  };

  // ---- Kurulum: kod adımındaki NPC ve bölgeler ----

  // Yürüyüş bitince ortam.yerler satırının dördüncü sayısına dön: gösterilecek şey ekranda kalsın.
  var eskiRota = T.Ortam.prototype.rotaTik;
  T.Ortam.prototype.rotaTik = function () {
    var r = this.rota, y;
    eskiRota.call(this);
    if (this.rota) return;
    y = ((this.ayar_ || {}).yerler || []).filter(function (l) { return l[1] === r.x && l[2] === r.z && l[3] !== undefined; })[0];
    if (y) { this.ben._.yaw = y[3]; this.kirli = true; }
  };

  T.KUR.push(function (o, a) {
    o.goruntuler = [];
    if (a.morph) o.oyuncuyaGiydir(o.ben, morph(oku(a.morph)));      // oyuncu adıma bu morph'la başlar
    if (a.kurulum || !(a.npcler || a.bolgeler)) return;
    var k = { npcs: {}, blocks: [] }, s;
    (a.npcler || []).forEach(function (n) { k.npcs[n.npc] = { durumlar: { 'default': Object.assign({ morph: n.morph || '', yenilmez: n.can === undefined, enCokCan: n.can || 20, bak: n.bak !== false }, n.hal || {}) } }; });
    (a.bolgeler || []).forEach(function (b) {
      function t(f) { return f ? [{ tur: 'script', siklik: 1, ad: 'ilk', fonksiyon: f }] : []; }
      k.blocks.push({ id: 'region', x: b.yer[0], y: 64, z: b.yer[1], gecilir: true, sekiller: [{ tur: 'box', x: 0, y: 1, z: 0, bx: b.r + 0.5, by: 1.5, bz: b.r + 0.5 }], giris: t(b.giris), cikis: t(b.cikis), tik: t(b.tik) });
    });
    s = new Sistem(o, k);
    s.script = function (ad_) { if (ad_ !== 'ilk') return null;
      if (!o.script && a.bolgeler && !o.kodsuzUyari) { o.kodsuzUyari = true; o.yay({ t: 'uyari', yazi: 'Kodun henüz yüklenmedi, bölge onu çağıramadı. Çalıştır düğmesine bas, sonra yeniden gir.' }); }
      return o.script || { cagir: function () { return null; } };
    };
    s.hataYaz = function (ad_, f, h) { if (!o.zamanlanmisHata) o.zamanlanmisHata = h; o.yay({ t: 'hata', hata: h }); };
    s.not = function () { };
    (a.npcler || []).forEach(function (n) {
      var v = s.npcDogur({ npc: n.npc, x: n.x, y: 64, z: n.z, yaw: n.yaw === undefined ? 180 : n.yaw, isim: n.ad || '', hal: k.npcs[n.npc].durumlar['default'] }, true);
      if (n.elde) v._.elde = T.esya(n.elde, 1);
    });
  });
  // Panelde kurulum değişince ekranda açık sahneler kapanır, dokular ve sahneler yeniden okunur.
  Sistem.KUR.push(function () { var o = this.o; o.oyuncular.forEach(function (p) { p._.hud = {}; p._.hudBenim = {}; }); });

  // ---- Ekran ----

  function gorVer(v, h, t) {
    var m = morfu(v), g, c = h.gecis;
    if (!m) return undefined;
    g = gorunus(m._.n);
    if (g && c && g.tur === 'player') { g.poz = g.poz || (c.a ? c.b : undefined); if (c.a && t - c.bas < c.sure) { g.onceki = c.a; g.yas = t - c.bas; g.sure = c.sure; g.egri = c.egri; } g.no = c.no; }
    return g;
  }
  T.ANLIK.push(function (o, d) {
    var b = o.ben._, hepsi = {}, t = o.tick;
    o.hepsi().forEach(function (v) { hepsi[v._.uuid] = v; });
    [d.ben].concat(d.varliklar).forEach(function (y) {
      var v = hepsi[y.uuid]; if (!v || v._.tur !== 'player' && !v._.hal) return;
      y.gorunus = gorVer(v, v._, t); if (v._.hal) y.gorunmez = !!v._.gorunmez || !y.gorunus || y.gorunus.tur === 'yok';
    });
    if (b.kip === 3) d.ben.gorunmez = true;
    o.goruntuler.forEach(function (g) {
      if (g.kime.indexOf(b.uuid) < 0) return;
      var e = g.bagli && g.bagli._, a = e && g.doner ? e.yaw * Math.PI / 180 : 0, x = g.x, z = g.z;
      if (e) { x = e.x + g.x * Math.cos(a) - g.z * Math.sin(a); z = e.z + g.x * Math.sin(a) + g.z * Math.cos(a); }
      d.varliklar.push({ uuid: 'g' + g.no, tur: g.g.tur, gorunus: g.g, ad: '', x: x, y: g.y + (e ? e.y : 0), z: z, yaw: (g.yaw + (e && g.doner ? e.yaw : 0)) || 0.001, egim: g.pitch, can: 1, enCok: 1, cansiz: true, goruntu: true, gorunmez: g.g.tur === 'yok' });
    });
    var l = []; for (var id in b.hud || {}) { var s = b.hud[id]; l.push({ id: id, no: s.no, fov: s.fov, gizle: s.gizle, morflar: s.morflar.map(function (m) { return { g: gorunus(m.n), orto: m.orto, ox: m.ox, oy: m.oy, kay: m.kay, olcek: m.olcek, don: m.don }; }) }); }
    if (l.length) d.ben.hud = l;
    if (o.cekim && o.cekim.p === o.ben) d.ben.cekim = { no: o.cekim.no, yas: t - o.cekim.bas, sure: o.cekim.sure, kare: o.cekim.kare };
    d.ben.hiz = o.yurumeHizi(o.ben);
    if (o.ayar_.bolgeler) d.bolgeler = o.ayar_.bolgeler.map(function (z) { return { x: z.yer[0] + 0.5, z: z.yer[1] + 0.5, r: z.r + 0.5 }; });
  });

  /** Ekrandan gelen iş: kod adımında bir NPC'ye sağ tık, "Zombi vursun" ya da adı verilen bir fonksiyon. isci.js çağırır. */
  T.TETIK = T.TETIK || {};
  T.TETIK.npc = function (o, i) {
    var v = o.varliklar.filter(function (x) { return x._.hal && (!i.uuid || x._.uuid === i.uuid); })[0];
    return v ? o.tetikle(i.fonksiyon || 'main', v, { hand: 'main' }, o.ben) : { hata: null };
  };
  /** Zombi vurur: önce scriptin o fonksiyonu (Varlık: hasar aldı), iptal etmezse can iner. */
  T.TETIK.hasarAl = function (o, i) {
    var z = o.varliklar.filter(function (v) { return v._.tur === 'zombie'; })[0] || o.varlikEkle('zombie', o.ben._.x + 1.4, 64, o.ben._.z + 0.4), s;
    o.yay({ t: 'kol', kim: z._.uuid });
    s = o.tetikle(i.fonksiyon || 'vuruldu', o.ben, { damage: i.n || 3 }, z);
    if (!s.iptal) o.hasar(o.ben, i.n || 3, null);
    return s;
  };
  T.TETIK.cagir = function (o, i) { return o.tetikle(i.fonksiyon, o.ben); };

  // ---- Denetim yardımcıları ----

  /** Oyuncunun (ya da verilenin) görünüşü: morph'un NBT'si düz nesne olarak; insansa null. */
  function duzNesne(v) { if (Array.isArray(v)) return v.map(duzNesne); if (!v || !v.d) return v; var y = {}; for (var k in v.d) y[k] = duzNesne(v.d[k]); return y; }
  D.morf = function (v) { var m = morfu(v || this.oyuncu); return m ? duzNesne(m._.n) : null; };
  D.morfAdi = function (v) { var m = morfu(v || this.oyuncu); return m ? T.kisa(ad(m._.n)) : ''; };
  D.morfMetni = function (v) { var m = morfu(v || this.oyuncu); return m ? yaz(m._.n) : ''; };
  D.gor = function (v) { v = v || this.oyuncu; return gorVer(v, v._, this.ortam.tick) || null; };
  /** O tickte ekranda görünen poz: { right_arm: { P, R, S, F } ... }. Poz verilmemişse ayaktaki poz. */
  D.poz = function (v) { v = v || this.oyuncu; var m = morfu(v), c = v._.gecis; return c ? Poz.simdi(c, this.ortam.tick - c.bas) : Poz.coz({ d: {} }); };
  D.pozFark = Poz.fark;
  /** Kod adımındaki NPC'ye sağ tıklar: subject NPC, object oyuncu. */
  D.npcle = function (id, fonksiyon) { return this._bak(this.ortam.tetikle(fonksiyon || 'main', this._npc(id), { hand: 'main' }, this.oyuncu)); };
  D.hasarAl = function (n, fonksiyon) { return this._bak(T.TETIK.hasarAl(this.ortam, { n: n, fonksiyon: fonksiyon })); };
  /** Oyuncunun şu an gördüğü havada görüntüler: [{ tur, yazi, x, y, z, yaw, kart }] */
  D.goruntu = function (kim) { var u = (kim || this.oyuncu)._.uuid; return this.ortam.goruntuler.filter(function (g) { return g.kime.indexOf(u) >= 0; }).map(function (g) { return { tur: g.g.tur, yazi: g.g.yazi || '', kart: !!g.g.kart, x: g.x, y: g.y, z: g.z, yaw: g.yaw, kalan: g.son }; }); };
  /** Ekrandaki HUD sahnesi: { morflar: [görünüş] } ya da null. */
  D.hud = function (id, kim) { var h = ((kim || this.oyuncu)._.hud || {})[id]; return h ? { morflar: h.morflar.map(function (m) { return Object.assign({ orto: m.orto, ox: m.ox, oy: m.oy, kay: m.kay, olcekler: m.olcek }, gorunus(m.n)); }), genel: h.genel, no: h.no } : null; };
  D.cekimde = function () { return this.ortam.cekim ? this.ortam.cekim.ad : ''; };
  D.hiz = function () { return this.ortam.yurumeHizi(this.oyuncu); };

  return { oku: oku, yaz: yaz, gorunus: gorunus, olur: olur, MODELLER: MODELLER };
});
