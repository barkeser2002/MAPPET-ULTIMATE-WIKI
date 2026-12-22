/* Mappet Bootcamp: Java sınıfları ve oyunun ham nesneleri.

   Java.type: Mappet'in sınıf süzgeci izin listesiyle çalışır; listede olmayan sınıf ClassNotFoundException verir ve konsola
   [Mappet-Guard] satırı düşer. Yanlış yazılan ad da aynı hatayı verir. Taklit oyun izinli sınıfların yalnız birkaçını
   tanır (SINIF); ötekiler için "oyunda var, burada yok" der. İçinde yasak ifade geçen script hiç çalışmaz (yukle).

   Ham nesne: getMinecraftEntity ve getMinecraftPlayer. Oyunda alan ve yöntem adları karışıktır (field_70172_ad). Olmayan
   alan undefined okunur, olmayan alana yazmak sessizce kaybolur, olmayan yöntem hata verir.
     ortam: { "java": { "adlar": "okunur" } }      // geliştirme ortamı: karışık adlar yok, okunur adlar var

   kap.js'e takılır. Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) { require('./kap.js'); module.exports = kur(require('./taklit.js'), require('./derleyici.js')); }
  else kok.JavaTaklit = kur(kok.Taklit, kok.Derleyici);
})(typeof self !== 'undefined' ? self : this, function (T, D) {
  'use strict';

  var A = T.arac, O = T.Ortam.prototype, hataAt = A.hataAt;
  function kume(s) { var k = Object.create(null); s.split(' ').forEach(function (x) { k[x] = 1; }); return k; }

  // ---- Süzgeç ----

  var DIL = kume('String Object Math Integer Long Double Float Boolean Character Byte Short Number StringBuilder CharSequence Comparable Iterable Thread Runnable ' +
    'Exception RuntimeException Error Throwable IllegalArgumentException IllegalStateException ClassCastException ClassNotFoundException NullPointerException ' +
    'IndexOutOfBoundsException NumberFormatException UnsupportedOperationException ArithmeticException');
  var ACIK = kume('java.io.File java.io.OutputStreamWriter java.nio.charset.StandardCharsets io.netty.buffer.Unpooled net.minecraftforge.fml.relauncher.Side net.minecraft.network.PacketBuffer ' +
    'net.minecraft.inventory.EntityEquipmentSlot net.minecraft.potion.PotionEffect net.minecraft.nbt.NBTTagCompound mchorse.mclib.client.gui.utils.IconRegistry ' +
    'mchorse.mappet.entities.EntityNpc mchorse.mappet.api.scripts.code.entities.ScriptNpc mchorse.mappet.api.npcs.NpcState mchorse.mappet.api.npcs.Npc');
  function izinli(ad) {
    if (/^java\.lang\.\w+$/.test(ad)) return !!DIL[ad.slice(10)];
    if (/^java\.util\.(Formatter$|zip\.|jar\.|prefs\.|logging\.|concurrent\.|ServiceLoader|ResourceBundle|PropertyResourceBundle|ListResourceBundle)/.test(ad)) return false;
    return !!ACIK[ad] || /^(java\.util\.|java\.math\.|net\.minecraft\.network\.play\.server\.|net\.minecraftforge\.fml\.common\.network\.)/.test(ad);
  }
  /** Kod taraması: bu ifadeler yorumda bile geçse script çalışmaz. */
  var YASAK = ['java.net.url', 'urlconnection', 'java.io.fileoutputstream', 'java.io.filewriter', 'java.util.formatter', 'java.lang.runtime', 'java.lang.processbuilder', 'file:/'];

  // ---- Sınıflar ----

  function java(ad, C) {
    Object.defineProperty(C, '__aciklama', { value: function (y) { return ad + ' sınıfının kendisinde "' + y + '" yok. ' + (C.prototype[y] ? 'Önce bir tane üret: var x = new ' + ad.split('.').pop() + '(...); sonra x.' + y + '(...).' : 'Adını Java belgesinden denetle.'); } });
    C.toString = function () { return '[JavaClass ' + ad + ']'; };
    return C;
  }
  function bilmem(sinif, y) { return '"' + y + '" bu sayfadaki taklit ' + sinif + ' içinde yok. Adı doğruysa oyunda çalışır.'; }

  function siniflar(o) {
    var N = typeof BigInt === 'undefined' ? null : BigInt, S = {};
    var CARP = N && N('0x5DEECE66D'), MASKE = N && (N(1) << N(48)) - N(1);
    // java.util.Random: aynı tohum her bilgisayarda aynı sırayı verir.
    var R = S['java.util.Random'] = java('java.util.Random', function (tohum) {
      if (arguments.length && (tohum === undefined || tohum === null)) hataAt('Can not create new object with the passed arguments; they do not match any of its method signatures.', 'new Random(...) bir sayı bekliyordu, boş bir değer geldi.');
      this.setSeed(arguments.length ? tohum : Math.floor(o.rastgele() * 9e15));
    });
    R.prototype = {
      setSeed: function (t) { t = Math.trunc(Number(t)) || 0; Object.defineProperty(this, '_t', { writable: true, configurable: true, value: (N.asUintN(64, N(t)) ^ CARP) & MASKE }); },
      _b: function (bit) { this._t = (this._t * CARP + N(11)) & MASKE; return Number(N.asIntN(32, this._t >> N(48 - bit))); },
      nextInt: function (n) {
        if (n === undefined) return this._b(32);
        n = Math.trunc(Number(n)) || 0;
        if (n <= 0) hataAt('java.lang.IllegalArgumentException: bound must be positive', 'nextInt(' + n + ') olmaz: üst sınır 1 ya da daha büyük olmalı. Boş bir listenin uzunluğunu mu verdin?');
        var b = this._b(31), d;
        if ((n & -n) === n) return Number((N(n) * N(b)) >> N(31));
        while (b - (d = b % n) + (n - 1) > 2147483647) b = this._b(31);
        return d;
      },
      nextDouble: function () { return (this._b(26) * 134217728 + this._b(27)) / 9007199254740992; },
      nextFloat: function () { return this._b(24) / 16777216; },
      nextBoolean: function () { return this._b(1) !== 0; },
      __aciklama: function (y) { return bilmem('Random', y); }, toString: function () { return 'java.util.Random@1b2c'; }
    };

    var U = S['java.util.UUID'] = java('java.util.UUID', function () { hataAt('Can not create new object with the passed arguments; they do not match any of its method signatures.', 'UUID new ile üretilmez: UUID.randomUUID() ya da UUID.fromString("...") yaz.'); });
    function uuid(s) { var u = Object.create(U.prototype); Object.defineProperty(u, '_u', { value: s }); return u; }
    U.randomUUID = function () { return uuid('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (h) { var n = Math.floor(Math.random() * 16); return (h === 'x' ? n : n & 3 | 8).toString(16); })); };
    U.fromString = function (s) {
      if (!/^[0-9a-f]{1,8}(-[0-9a-f]{1,4}){3}-[0-9a-f]{1,12}$/i.test(String(s))) hataAt('java.lang.IllegalArgumentException: Invalid UUID string: ' + s, '"' + s + '" bir UUID değil.');
      return uuid(String(s).toLowerCase());
    };
    U.prototype = { toString: function () { return this._u; }, equals: function (x) { return !!x && x._u === this._u; }, __aciklama: function (y) { return bilmem('UUID', y); } };

    var M = S['java.util.HashMap'] = java('java.util.HashMap', function () { Object.defineProperty(this, '_m', { value: new Map() }); });
    function deger(x) { return x === undefined ? null : x; }
    M.prototype = {
      put: function (k, v) { var e = deger(this._m.get(k)); this._m.set(k, v); return e; }, get: function (k) { return deger(this._m.get(k)); }, remove: function (k) { var e = deger(this._m.get(k)); this._m.delete(k); return e; },
      getOrDefault: function (k, v) { return this._m.has(k) ? this._m.get(k) : v; }, containsKey: function (k) { return this._m.has(k); }, size: function () { return this._m.size; }, isEmpty: function () { return !this._m.size; },
      clear: function () { this._m.clear(); }, keySet: function () { return new D.JavaListe(Array.from(this._m.keys())); }, values: function () { return new D.JavaListe(Array.from(this._m.values())); },
      toString: function () { return '{' + Array.from(this._m).map(function (e) { return e[0] + '=' + e[1]; }).join(', ') + '}'; }, __aciklama: function (y) { return bilmem('HashMap', y); }
    };

    var L = S['java.util.ArrayList'] = java('java.util.ArrayList', function (kaynak) { D.JavaListe.call(this, kaynak && kaynak._d || []); });
    function esle(l) { l._d.forEach(function (x, i) { l[i] = x; }); delete l[l._d.length]; }
    L.prototype = Object.create(D.JavaListe.prototype);
    L.prototype.add = function (a, b) { if (arguments.length > 1) this._d.splice(a, 0, b); else this._d.push(a); esle(this); return true; };
    L.prototype.set = function (i, x) { var e = this.get(i); this._d[i] = x; esle(this); return e; };
    L.prototype.remove = function (i) { var e = this.get(i); this._d.splice(i, 1); esle(this); return e; };
    L.prototype.clear = function () { while (this._d.length) { this._d.pop(); esle(this); } };

    var I = S['java.lang.Integer'] = java('java.lang.Integer', function (x) { return Number(x); });
    I.MAX_VALUE = 2147483647; I.MIN_VALUE = -2147483648;
    I.parseInt = function (s) { if (!/^[+-]?\d+$/.test(String(s))) hataAt('java.lang.NumberFormatException: For input string: "' + s + '"', '"' + s + '" tam sayı değil. JavaScript\'in Number(...) işi burada hata yerine NaN verir.'); return Number(s); };
    var J = S['java.lang.Math'] = java('java.lang.Math', function () { });
    ['abs', 'ceil', 'floor', 'max', 'min', 'pow', 'sqrt', 'sin', 'cos', 'tan', 'atan2', 'hypot', 'round', 'random'].forEach(function (k) { J[k] = Math[k]; });
    J.PI = Math.PI; J.toRadians = function (x) { return x / 180 * Math.PI; }; J.toDegrees = function (x) { return x * 180 / Math.PI; }; J.floorMod = function (a, b) { return (a % b + b) % b; };
    return S;
  }

  // ---- Ham nesneler ----

  var AD = { field_70172_ad: 'hurtResistantTime', field_70737_aN: 'hurtTime', field_70159_w: 'motionX', field_70181_x: 'motionY', field_70179_y: 'motionZ', field_70133_I: 'velocityChanged', field_70122_E: 'onGround',
    func_70606_e: 'setHealth', func_110138_aP: 'getMaxHealth', func_70005_c_: 'getName' };
  var KARISIK = {}; Object.keys(AD).forEach(function (k) { KARISIK[AD[k]] = k; });

  function ham(o, v, sinif) {
    var h = v && v._, hiz = {}, okunur = o.javaAdlar === 'okunur';
    /** Oyuncunun hızı kendi bilgisayarındadır: sunucuda yazılan hız "hız değişti" işareti konunca gider. */
    function hizYaz(k, n) { if (v.isPlayer()) hiz[k] = n; else { h[k] = n; o.kirli = true; } }
    var uye = !h ? {} : {
      hurtResistantTime: [function () { return h.dokunulmaz || 0; }, function (n) { h.dokunulmaz = Math.trunc(Number(n)) || 0; }],
      hurtTime: [function () { return Math.max(0, 10 - (o.tick - (h.sonHasar === undefined ? -99 : h.sonHasar))); }, function () { }],
      motionX: [function () { return h.vx; }, function (n) { hizYaz('vx', Number(n)); }], motionY: [function () { return h.vy; }, function (n) { hizYaz('vy', Number(n)); }], motionZ: [function () { return h.vz; }, function (n) { hizYaz('vz', Number(n)); }],
      velocityChanged: [function () { return false; }, function (n) { if (!n) return; for (var k in hiz) h[k] = hiz[k]; hiz = {}; o.kirli = true; }],
      onGround: [function () { return v.isOnGround(); }, function () { }],
      setHealth: [function () { return function (n) { v.setHp(n); }; }], getMaxHealth: [function () { return function () { return v.getMaxHp(); }; }], getName: [function () { return function () { return v.getName(); }; }]
    };
    function bul(ad) { var a = okunur ? (AD[ad] ? null : ad) : AD[ad]; return a && Object.prototype.hasOwnProperty.call(uye, a) ? uye[a] : null; }
    function tani(ad) {
      if (!/^(func|field)_\d+_\w+$/.test(ad) || AD[ad] || o.hamUyari[ad]) return;
      o.hamUyari[ad] = 1;
      o.yay({ t: 'uyari', yazi: '"' + ad + '" oyunda var olabilir ama bu sayfadaki taklit nesne onu tanımıyor' });
    }
    return new Proxy({}, {
      get: function (t, ad) {
        if (ad === 'toString') return function () { return sinif + (h ? "['" + h.ad + "', x=" + h.x.toFixed(2) + ', y=' + h.y.toFixed(2) + ', z=' + h.z.toFixed(2) + ']' : '@5f2c'); };
        if (ad === '__aciklama') return function (y) {
          if (AD[y] && okunur) return 'Bu oyunda karışık adlar yok: burası geliştirme ortamı. Aynı yöntem burada ' + AD[y] + ' adıyla durur.';
          return KARISIK[y] ? '"' + y + '" yalnız geliştirme ortamında vardır. Oyunda aynı yöntemin adı karışıktır: ' + KARISIK[y] + '.' : /^field_\d/.test(y) ? '"' + y + '" bir alan, yöntem değil. Parantezsiz yazılır: mc.' + y + ' = 0;' : /^func_\d/.test(y) ? '"' + y + '" oyunda var olabilir ama bu sayfadaki taklit nesne onu tanımıyor.' : 'Bu, Mappet\'in değil Minecraft\'ın nesnesi. "' + y + '" adında bir yöntemi yok.';
        };
        if (typeof ad !== 'string') return undefined;
        var u = bul(ad);
        if (!u) { tani(ad); return undefined; }
        return u[0]();
      },
      set: function (t, ad, d) { var u = bul(ad); if (u && u[1]) u[1](d); else if (typeof ad === 'string') tani(ad); return true; },
      has: function (t, ad) { return !!bul(ad); }
    });
  }
  function turAdi(v) { return v.isPlayer() ? 'EntityPlayerMP' : v._.tur === 'item' ? 'EntityItem' : 'Entity' + v._.tur.replace(/(^|_)(\w)/g, function (a, b, c) { return c.toUpperCase(); }); }
  A.Varlik.getMinecraftEntity = function () { return ham(this._.o, this, turAdi(this)); };
  A.Oyuncu.getMinecraftPlayer = function () { return ham(this._.o, this, turAdi(this)); };
  A.Dunya.getMinecraftWorld = function () { return ham(this._.o, null, 'WorldServer'); };
  A.Sunucu.getMinecraftServer = function () { return ham(this._.o, null, 'DedicatedServer'); };

  T.KUR.push(function (o, ayar) {
    var S = null, yazildi = {};
    o.javaAdlar = (ayar.java || {}).adlar || 'karisik'; o.hamUyari = {};
    o.Java.type = function (ad) {
      ad = String(ad); S = S || siniflar(o);
      if (S[ad]) return S[ad];
      if (!izinli(ad)) {
        if (!yazildi[ad]) { yazildi[ad] = 1; o.yay({ t: 'kayit', duzey: 'warning', yazi: '[Mappet-Guard] BLOCKED Java.type: ' + ad, mod: true }); }
        hataAt('java.lang.ClassNotFoundException: ' + ad, /\.client\./.test(ad)
          ? 'Bu bir istemci sınıfı: oyuncunun bilgisayarındaki ekrana aittir. Script ise sunucuda çalışır, orada böyle bir şey yoktur.'
          : 'Mappet\'in sınıf süzgeci bu sınıfı açmıyor ya da adı yanlış. Aynı işi yapan bir Mappet emri ara.');
      }
      var b = D.benzer(ad.split('.').pop(), Object.keys(S).map(function (x) { return x.split('.').pop(); }));
      if (b) hataAt('java.lang.ClassNotFoundException: ' + ad, 'Bu adda bir Java sınıfı yok. Şunu mu demek istedin: ' + b + '?');
      throw new D.ScriptHatasi(D.hata('taklit', null, null, 'Java.type("' + ad + '")', 'Süzgeç bu sınıfa izin verir ama bu sayfadaki taklit oyun onu tanımıyor. Buradaki sınıflar: ' + Object.keys(S).join(', ') + '. Ötekileri oyunda dene.'));
    };
  });

  var eskiYukle = O.yukle;
  O.yukle = function (kod) {
    var k = String(kod).toLowerCase(), b = YASAK.filter(function (y) { return k.indexOf(y) >= 0; })[0];
    if (!b) return eskiYukle.apply(this, arguments);
    this.script = null;
    return D.hata('calisma', k.slice(0, k.indexOf(b)).split('\n').length, null, 'Mappet GUVENLIK: scripti zararli imza icerdigi icin CALISTIRILMADI: ' + b,
      'Kodun içinde yasak bir ifade geçiyor: "' + b + '". Yorum satırında olsa bile script ne kaydedilir ne çalışır.' + (/url/.test(b) ? ' İnternet için c.httpGet ve c.httpPost kullan.' : ''));
  };

  return { izinli: izinli, ham: ham };
});
