/* Mappet Bootcamp: hasar olayları, dokunulmazlık, zırh, kısayol tuşları ve birden çok oyuncu.

   Kurallar Minecraft 1.12.2'nin ve Mappet'in kurallarıdır. Hasarın sırası (gercekHasar açıkken):
     entity_attacked (ham sayı; iptal: hiçbir şey olmaz) -> yaratıcı kip -> dokunulmazlık (ilk 10 tick: eşit ve küçük
     hasar sayılmaz, büyüğün yalnız farkı) -> zırh ve direnç -> entity_damaged (iptal: can gitmez, savrulma kalır) -> can

     ortam: { "gercekHasar": true, "zirh": ["iron_helmet", "iron_chestplate", "iron_leggings", "iron_boots"],
              "olaylar": { "entity_attacked": "vuruldu", "player_chat": "main", "server_load": "acildi" },   // kodlu adımda sunucu tetikleyicisi
              "tuslar": [{ "tus": "R", "fonksiyon": "atil", "birak": true }],                               // boş dizi: tuşlar açık, atanmış tuş yok
              "taze": true,                                  // her Çalıştır'da dünya baştan kurulur
              "oyuncular": [{ "ad": "Ece", "yuruyen": [[4, 2], [4, 8, 20]], "dongu": true,                  // [x, z, beklenecek tick]
                              "defterde": { "takim": "mavi" } }],                                          // defterinde hazır duran satırlar
              "varliklar": [["item", 0.5, 4.5, { "esyasi": "bone" }]] }                                     // yerde duran eşya

   Panel derslerinde tetikleyiciler kurulum.settings, tuşlar kurulum.hotkeys içindedir.
   Hem Web Worker'da hem Node'da çalışır; kap.js'in T.KUR, T.EK ve T.ANLIK yerlerine takılır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./taklit.js'), require('./uretim.js'), require('./denetim.js'), require('./tuslar.js'), require('./kap.js'));
  else kok.Savas = kur(kok.Taklit, kok.Sistem, kok.Denetim, kok.Tuslar);
})(typeof self !== 'undefined' ? self : this, function (T, Sistem, Denetim, Tuslar) {
  'use strict';

  var A = T.arac, V = A.Varlik, P = A.Oyuncu, O = T.Ortam.prototype, hataAt = A.hataAt, ornek = new T.Ortam({});
  var Blok = Object.getPrototypeOf(T.hamBlok('air')), Su = Object.getPrototypeOf(ornek.sunucu);

  // ---- Boylar: [en, boy, göz] ----

  var BOY = {
    player: [0.6, 1.8, 1.62], zombie: [0.6, 1.95, 1.74], skeleton: [0.6, 1.99, 1.74], creeper: [0.6, 1.7, 1.445], villager: [0.6, 1.95, 1.62], witch: [0.6, 1.95, 1.62], enderman: [0.6, 2.9, 2.55],
    villager_golem: [1.4, 2.7, 2.295], cow: [0.9, 1.4, 1.3], pig: [0.9, 0.9, 0.765], sheep: [0.9, 1.3, 1.235], chicken: [0.4, 0.7, 0.644], wolf: [0.6, 0.85, 0.68], spider: [1.4, 0.9, 0.65],
    silverfish: [0.4, 0.3, 0.1], horse: [1.3964844, 1.6, 1.52], rabbit: [0.4, 0.5, 0.425], bat: [0.5, 0.9, 0.45], item: [0.25, 0.25, 0.2125]
  };
  function boy(v) { return BOY[v._.tur] || BOY.player; }
  V.getWidth = function () { return boy(this)[0]; };
  V.getHeight = function () { return this._.egil && this.isPlayer() ? 1.65 : boy(this)[1]; };
  V.getEyeHeight = function () { return this._.egil && this.isPlayer() ? 1.54 : boy(this)[2]; };

  // Sıradan yaratığın state defteri yoktur (yalnız oyuncu ve NPC): Mappet null verir.
  V.getStates = function () { return this.isPlayer() || this._.hal ? this._.defter : null; };
  // setName ile verilen ad başının üstünde hep görünür; boş yazı kaldırır.
  var eskiAd = V.setName;
  V.setName = function (ad) { eskiAd.call(this, ad); this._.etiket = String(ad); };

  // Yarıçaplı arama varlığın kutusunun ortasına bakar; 50'den büyük yarıçapta liste boştur.
  // Mappet her aramada yeni kutular verir: aynı zombi iki aramada "===" ile eşit çıkmaz, isSame ya da getUniqueId gerekir.
  var eskiAra = A.Dunya.getEntities;
  A.Dunya.getEntities = function (x, y, z, r) {
    if (arguments.length !== 4) return eskiAra.apply(this, arguments);
    x = A.sayi(x, 'getEntities'); y = A.sayi(y, 'getEntities'); z = A.sayi(z, 'getEntities'); r = A.sayi(r, 'getEntities');
    return new A.JavaListe(r > 50 ? [] : this._.o.hepsi().filter(function (v) { return Math.hypot(v._.x - x, v._.y + boy(v)[1] / 2 - y, v._.z - z) < r; }).map(function (v) { return A.yeni(Object.getPrototypeOf(v), v._); }));
  };

  // Çarpışma kutusu olmayan bitkiler. Scriptten sorulunca açık kapı ve halı "var" der: kutuları küçüktür ama vardır.
  var KUTUSUZ = /^(double_plant|deadbush|vine|sapling|reeds|web|wheat|carrots|potatoes|nether_wart|brown_mushroom|red_mushroom|lever|stone_button|wooden_button|rail|golden_rail|detector_rail|tripwire|standing_sign|wall_sign)$/;
  var eskiKutu = Blok.hasCollision;
  Blok.hasCollision = function () {
    var kutu = eskiKutu.apply(this, arguments);
    if (KUTUSUZ.test(this._.id)) return false;
    return !!arguments.length && /^(carpet|iron_door|wooden_door)$/.test(this._.id) || kutu;
  };

  // ---- Sunucu tetikleyicileri ----

  var SINIR = 4;      // EventHandler.MAX_TRIGGER_DEPTH
  /** Sunucu ayarlarındaki tetikleyiciyi çalıştırır: { iptal }. Kodlu adımda ortamdaki "olaylar", panelde settings. */
  /** Oyuncunun başlatmadığı fonksiyondaki hata: iş yapan düğmenin cevabına (isci.js) ve oyundaki sohbete yazılır. */
  O.olayBozuldu = function (h) { if (h) { this.olayHatasi = h; this.yay({ t: 'hata', hata: h, gunluk: true }); } };
  O.sunucuOlayi = function (ad, ozne, nesne, deger) {
    var f = (this.olaylar_ || {})[ad], b = { iptal: false }, s;
    if (!f && !(this.sistem && ((this.sistem.k.settings || {})[ad] || []).length)) return b;
    if ((this.derinlik || 0) >= SINIR) {
      if (this.uyarildi === undefined || this.tick - this.uyarildi > 600) {
        this.uyarildi = this.tick;
        this.yay({ t: 'kayit', duzey: 'warning', yazi: 'İç içe tetik sınırı (' + SINIR + ') aşıldı, ' + ad + ' tetikleyicisi atlandı.', mod: true });
      }
      return b;
    }
    this.derinlik = (this.derinlik || 0) + 1;
    try {
      if (f) { s = this.tetikle(f, ozne || null, deger, nesne || null); this.olayBozuldu(s.hata); b.iptal = s.iptal; }
      else b = this.sistem.genel(ad, ozne || null, nesne || null, deger);
    } finally { this.derinlik--; }
    return b;
  };

  // ---- Hasar ----

  var ZIRHSIZ = { outOfWorld: 1, fall: 1, onFire: 1, generic: 1, drown: 1, starve: 1, magic: 1 };
  var PUAN = { leather: [1, 3, 2, 1], golden: [2, 5, 3, 1], chainmail: [2, 5, 4, 1], iron: [2, 6, 5, 2], diamond: [3, 8, 6, 3] }, PARCA = ['helmet', 'chestplate', 'leggings', 'boots'];
  var SILAH = { wooden_sword: 4, golden_sword: 4, stone_sword: 5, iron_sword: 6, diamond_sword: 7, wooden_axe: 7, golden_axe: 7, stone_axe: 9, iron_axe: 9, diamond_axe: 9 };

  /** [zırh puanı, sertlik] */
  function zirh(v) {
    var n = v._.tur === 'zombie' ? 2 : 0, s = 0;
    if (v.isPlayer()) v._.env._.y.slice(36, 40).forEach(function (e) {
      var m = e && /^(leather|golden|chainmail|iron|diamond)_(helmet|chestplate|leggings|boots)$/.exec(e._.id);
      if (m) { n += PUAN[m[1]][PARCA.indexOf(m[2])]; if (m[1] === 'diamond') s += 2; }
    });
    return [n, s];
  }
  function zirhtanGecen(n, z) { return n * (1 - Math.max(z[0] * 0.2, Math.min(20, z[0] - n / (2 + z[1] / 4))) / 25); }

  function yok(o, v, neden) { o.yay({ t: 'hasaryok', kim: v._.uuid, neden: neden }); }

  var eskiHasar = O.hasar, eskiOldu = O.oldu, eskiHareket = O.hareket, eskiTik = O.birTick, eskiYukle = O.yukle;
  /** tur: Minecraft'ın hasar adı ("player", "mob", "outOfWorld", "fall"...). Can gittiyse true döner. */
  O.hasar = function (v, n, vuran, tur) {
    if (!this.gercek) return eskiHasar.call(this, v, n, vuran);
    var h = v._, ilk = true, b;
    h.sonTur = tur = tur || (vuran ? vuran.isPlayer() ? 'player' : 'mob' : 'generic');
    if (h.tur === 'item' || h.oldu_ || n < 0) return false;
    if (this.sunucuOlayi('entity_attacked', v, vuran, { damage: n, damageType: tur }).iptal) { yok(this, v, 'iptal'); return false; }
    if (h.oldu_ || n <= 0) return false;
    if (h.kip === 1 && tur !== 'outOfWorld') { yok(this, v, 'yaratici'); return false; }
    if (h.vurulur && !h.vurulur(n, vuran)) { yok(this, v, 'yenilmez'); return false; }
    if (h.dokunulmaz > 10) {
      if (n <= (h.sonVurus || 0)) { yok(this, v, 'sure'); return false; }      // script alanı elle büyüttüyse daha hiç vuruş yoktur
      ilk = false; b = this.canAl(v, n - (h.sonVurus || 0), vuran, tur, false); h.sonVurus = n;
    } else {
      h.sonVurus = n; h.dokunulmaz = 20;
      b = this.canAl(v, n, vuran, tur, true);
    }
    if (ilk && vuran && vuran._ !== h && h.tur !== 'villager_golem') {
      var dx = vuran._.x - h.x, dz = vuran._.z - h.z, u = Math.hypot(dx, dz) || 1;
      h.vx = h.vx / 2 - dx / u * 0.4; h.vz = h.vz / 2 - dz / u * 0.4;
      if (v.isOnGround()) h.vy = Math.min(0.4, h.vy / 2 + 0.4);
    }
    this.kirli = true;
    if (h.can <= 0 && !h.oldu_) this.oldu(v, vuran);
    return b;
  };
  /** Zırh ve direnç düşülür, entity_damaged sorulur, kalan candan gider. */
  O.canAl = function (v, n, vuran, tur, ilk) {
    var h = v._, d = h.iksir.resistance;
    if (!ZIRHSIZ[tur]) n = zirhtanGecen(n, zirh(v));
    if (d && tur !== 'outOfWorld') n *= Math.max(0, 1 - (d.guc + 1) * 0.2);
    if (this.sunucuOlayi('entity_damaged', v, vuran, { damage: n, damageType: tur, attacker: vuran || null }).iptal) n = 0;
    if (n > 0) h.can = Math.max(0, h.can - n);
    h.sonHasar = this.tick;
    this.yay({ t: 'hasar', kim: h.uuid, n: n, ilk: ilk, tur: tur });
    if (h.vuruldu) h.vuruldu(n, vuran);
    return n > 0;
  };
  O.oldu = function (v, vuran) {
    if (v._.oldu_) return;
    if (!v.isPlayer() && !v._.olur) v._.oldu_ = true;
    this.yay({ t: 'oldurdu', kim: v._.uuid, ad: v._.ad, vuran: vuran ? vuran._.ad : null });
    if (this.olaylar_) this.sunucuOlayi(v.isPlayer() ? 'player_death' : 'entity_death', v, vuran, vuran ? { killer: vuran, damageType: v._.sonTur || '' } : { damageType: v._.sonTur || '' });
    if (this.gercek && !v.isPlayer()) this.yay({ t: 'parcacik', ad: 'cloud', x: v._.x, y: v._.y + 0.8, z: v._.z, n: 14, dx: 0.3, dy: 0.5, dz: 0.3, hiz: 0, olum: true });
    v._.dokunulmaz = 0;
    return eskiOldu.call(this, v, vuran);
  };
  V.damage = function (n) { this._.o.hasar(this, A.sayi(n, 'damage'), null, 'outOfWorld'); };
  V.damageAs = function (kim, n) {
    n = A.sayi(n, 'damageAs');
    if (!kim || !kim._) hataAt('java.lang.NullPointerException', 'damageAs önce vuranı ister ama verdiğin kutu boş. Vuran oyundan çıkmış olabilir: önce if (vuran) ile bak.');
    if (kim.isLivingBase()) this._.o.hasar(this, n, kim, 'mob');
  };
  /** Oyuncunun elindekiyle vuruşu. */
  O.elleVur = function (v, p) {
    var e = p.getMainItem();
    return this.hasar(v, SILAH[e.isEmpty() ? '' : e._.id] || 1, p, 'player');
  };

  // ---- Her tick: dokunulmazlık azalır, yürüyen oyuncular bir adım atar (ilk Çalıştır'dan sonra) ----

  O.hareket = function (v) {
    if (v._.dokunulmaz > 0) v._.dokunulmaz--;
    if (v._.yuruyen && (this.kod_ !== undefined || this.sistem)) yuruyen(this, v._);
    return eskiHareket.call(this, v);
  };
  function yuruyen(o, h) {
    if (h.bekler > 0) { h.bekler--; return; }
    var y = h.yuruyen[h.yolNo || 0];
    if (!y) return;
    var dx = y[0] - h.x, dz = y[1] - h.z, u = Math.hypot(dx, dz), hiz = h.adimi || 0.2158;
    if (u <= hiz) {
      h.x = y[0]; h.z = y[1]; h.bekler = y[2] || 0; h.yolNo = (h.yolNo || 0) + 1;
      if (h.yolNo >= h.yuruyen.length && h.dongu) h.yolNo = 0;
    } else { h.x += dx / u * hiz; h.z += dz / u * hiz; h.yaw = Math.atan2(-dx, dz) * 180 / Math.PI; }
    var yer = o.zemin(h.x, h.y + 1.05, h.z);
    if (yer > h.y) h.y = yer;
    o.kirli = true;
  }

  // Geri geri yürüyüş: oyuncu uzaklaşırken yüzü kovalayana dönük kalır.
  var eskiRota = O.rotaTik;
  O.rotaTik = function () {
    var geri = this.rota.geri, h = this.ben._, y = h.yaw;
    eskiRota.call(this);
    if (geri) h.yaw = this.rota ? h.yaw + 180 : y;
  };

  // ---- Giren, çıkan oyuncu ve sunucunun yeniden açılması ----

  O.yukle = function (kod, ad) {
    if (this.kod_ !== undefined && (this.ayar_.taze === 'kod' ? this.kod_ !== kod : this.ayar_.taze)) {
      taze(this);
      if (this.ayar_.taze === 'kod') this.yay({ t: 'sistem', yazi: 'Dünya yeni kodla baştan kuruldu.' });
    }
    this.kod_ = kod;
    return eskiYukle.call(this, kod, ad);
  };
  /** Script dünya dönerken kaydedilir: defterler, zamanlanmış işler ve çıkmış oyuncular olduğu gibi kalır. */
  O.yerindeYukle = function (kod) { this.kod_ = kod; return eskiYukle.call(this, kod, this.scriptAd); };
  /** "taze": true, Çalıştır'a her basışta; "kod", yalnız kod değişince dünya baştan kurulur. Oyuncu durduğu yerde, elle seçilen ayar (seviye...) olduğu gibi kalır. Yarım kalan hal sonraki denemeyi bozmasın. */
  function taze(o) {
    var b = o.ben._, surum = o.blokSurum, yol = o.rota || null, eski = {};
    ['x', 'y', 'z', 'yaw', 'pitch', 'secili', 'egil', 'can', 'kip'].forEach(function (k) { eski[k] = b[k]; });
    ['depolar', 'disarida', 'cekim'].forEach(function (k) { delete o[k]; });      // ilk kullanımda kurulanlar
    T.Ortam.call(o, o.ayar_); o.blokSurum = surum + 1; o.rota = yol;      // yarım yürüyüş sürer
    if (eski.can <= 0) eski.can = b.enCok;
    if (o.ayar_.basaDon) { o.rota = null; ['x', 'y', 'z', 'yaw', 'pitch', 'kip'].forEach(function (k) { delete eski[k]; }); }      // kamera sahnesi oyuncuyu havada bırakmış olabilir
    Object.assign(o.ben._, eski, o.ayar_.elle);
  }
  /** Oyuncu çıkar: player_logout, sonra listeden düşer. Defteri kaydedilir. */
  O.cikart = function (ad) {
    var p = this.sunucu.getPlayer(ad), h;
    if (!p) return false;
    this.sunucuOlayi('player_logout', p, null, {});
    h = Object.assign({}, p._); this.disarida = this.disarida || {}; this.disarida[ad.toLowerCase()] = h;
    // Scriptin elinde kalan eski kutu artık kimseye bağlı değildir: ona yazılan state kaybolur.
    p._.defter = A.defter(this); Object.assign(p._.defter._.d, h.defter._.d); p._.tusBypass = false;
    this.sil(p); this.yay({ t: 'sistem', yazi: h.ad + ' oyundan çıktı' });
    return true;
  };
  O.girsin = function (ad) {
    var h = (this.disarida || {})[ad.toLowerCase()], p;
    if (!h) return null;
    delete this.disarida[ad.toLowerCase()];
    h.dokunulmaz = 0; h.dogum = this.tick; ekraniKapat({ _: h });
    p = A.yeni(P, h); this.oyuncular.push(p); this.kirli = true;
    this.yay({ t: 'sistem', yazi: h.ad + ' oyuna girdi' });
    this.sunucuOlayi('player_login', p, null, {});
    return p;
  };
  function ekraniKapat(p) { var h = p._; h.tusBypass = false; h.ui = null; h.hud = {}; h.hudBenim = {}; if (h.athena) h.athena = null; }
  /** Sunucu kapanıp açılır: sıradaki işler ve scriptin kutuları gider, defterler kalır. sn: kapalı kaldığı saniye. */
  O.yenidenBaslat = function (sn) {
    this.kuyruk = []; this.genel = {}; this.kapanacak = []; this.bas += (sn || 0) * 1000;
    if (this.kod_ !== undefined && this.script) eskiYukle.call(this, this.kod_, this.scriptAd);
    if (this.sistem) this.sistem.derli = {};
    this.oyuncular.forEach(ekraniKapat);      // herkes düşüp yeniden girer: pencere, can çubuğu ve tuval kapanır. Varlıklar dünyada kalır.
    this.surelerGecti(); this.kirli = true;
    this.yay({ t: 'sistem', yazi: 'Sunucu kapandı ve yeniden açıldı' });
    this.sunucuOlayi('server_load', null, null, {});
    var self = this; this.oyuncular.slice().forEach(function (p) { self.sunucuOlayi('player_login', p, null, {}); });
  };
  O.soyle = function (p, yazi) {
    var self = this, f = (this.olaylar_ || {}).player_chat, s = this.sistem ? this.sistem.genel('player_chat', p, null, { message: yazi }) : this.tetikle(f || 'main', p, { message: yazi });
    this.olayBozuldu(s.hata);
    if (!s.iptal) this.oyuncular.forEach(function (q) { self.yay({ t: 'sohbet', kim: q._.uuid, ad: q._.ad, yazi: '<' + p._.ad + '> ' + yazi, herkese: true, oyuncudan: true }); });
    return s;
  };

  // ---- Kısayol tuşları ----

  function liste(o) { if (!o.sistem) return o.tuslar_; return o.sistem.k.hotkeys = o.sistem.k.hotkeys || []; }
  function ilkTus(o, kod) { return liste(o).filter(function (t) { return t.tus === kod; })[0] || null; }
  function scriptBlogu(o, kod) { var t = ilkTus(o, kod); return t && (t.tetik || []).filter(function (b) { return b.tur === 'script' && !b.satirici; })[0] || null; }
  function degisti(o) { o.kirli = true; o.yay({ t: 'tuslar', liste: JSON.parse(JSON.stringify(liste(o))) }); }

  Su.getHotkeys = function () { return new A.JavaListe(liste(this._.o).map(function (t) { return t.tus; })); };
  Su.getHotkeyScript = function (kod) { var b = scriptBlogu(this._.o, A.sayi(kod, 'getHotkeyScript')); return b ? b.ad || '' : ''; };
  Su.getHotkeyFunction = function (kod) { var b = scriptBlogu(this._.o, A.sayi(kod, 'getHotkeyFunction')); return b ? b.fonksiyon || 'main' : ''; };
  Su.setHotkey = function (kod, script, fonksiyon, birak) {
    var o = this._.o, l = liste(o), no = -1, y;
    kod = Math.trunc(A.sayi(kod, 'setHotkey')); script = String(script || '').trim();
    if (!(kod >= 1 && kod <= 255 || kod >= -100 && kod <= -85) || !script) return false;
    // Yerindeki kısayol silinmez, değişir: sırası kalır, koşulu sıfırlanır.
    y = { tur: 'tus', tus: kod, birak: !!birak, tetik: [{ tur: 'script', siklik: 1, ad: script, fonksiyon: String(fonksiyon || '').trim() || 'main' }], kosul: { kip: 'kosul', bloklar: [], ifade: '' } };
    l.forEach(function (t, i) { if (no < 0 && t.tus === kod) no = i; });
    if (no < 0) l.push(y); else l[no] = y;
    degisti(o); return true;
  };
  Su.removeHotkey = function (kod) {
    var o = this._.o, l = liste(o), n = l.length;
    for (var i = n - 1; i >= 0; i--) if (l[i].tus === kod) l.splice(i, 1);
    if (l.length === n) return false;
    degisti(o); return true;
  };
  P.setHotkeyOverride = function (b) { this._.tusBypass = !!b; this._.o.kirli = true; };
  P.isHotkeyOverride = function () { return !!this._.tusBypass; };

  /** Tuş Minecraft'ta ne yapar? Yalnız derslerde görülenler. */
  function minecraft(o, p, kod) {
    var h = p._, y = h.env._.y, e = y[h.secili], v, a;
    if (kod === 16 && e) {
      v = o.varlikEkle('item', h.x, h.y + 1.3, h.z); a = h.yaw * Math.PI / 180;
      v._.esya = e.copy(); v._.esya._.n = 1; v._.vx = -Math.sin(a) * 0.3; v._.vz = Math.cos(a) * 0.3; v._.vy = 0.1; v._.dusen = o.tick + 40;
      if (--e._.n <= 0) y[h.secili] = null;
      o.yay({ t: 'sistem', yazi: 'Q: elindeki eşyadan bir tane yere attın' });
    } else if (kod === 18) o.yay({ t: 'sistem', yazi: 'E: envanterin açıldı' });
    else if (kod === 33) { v = y[40]; y[40] = e || null; y[h.secili] = v || null; o.yay({ t: 'sistem', yazi: 'F: eldeki eşya öteki ele geçti' }); }
    else if (kod >= 2 && kod <= 10) h.secili = kod - 2;
    o.kirli = true;
  }
  /** Oyuncu bir tuşa bastı ya da bıraktı. Ekran açıkken gerçek oyunda da buraya gelmez. */
  O.tusGeldi = function (p, kod, basili) {
    var t = ilkTus(this, kod), h = p._, deger = { key: kod, down: basili ? 1 : 0 }, s, b;
    if (basili && !(h.tusBypass && t)) minecraft(this, p, kod);
    if (!t || !basili && !t.birak) return;
    if (this.sistem) {
      b = this.sistem.baglam(p, null, deger);
      if (t.kosul && !this.sistem.kosulTutar(t.kosul, b, true)) return;
      this.sistem.tetik(t.tetik, b, 'hotkeys/' + kod);
    } else (t.tetik || []).forEach(function (x) {
      if (x.ad && x.ad !== this.scriptAd) return;      // olmayan script: Mappet de sessiz kalır
      s = this.tetikle(x.fonksiyon || 'main', p, deger); this.olayBozuldu(s.hata);
    }, this);
  };
  if (Sistem.IS) Sistem.IS.tus = function (i) { this.o.tusGeldi(this.o.ben, i.kod, i.basili); };

  // ---- Dünyaya ve ekrana takılma ----

  T.KUR.push(function (o, ayar) {
    o.gercek = !!ayar.gercekHasar; o.olaylar_ = ayar.olaylar || null;
    o.tusVar = !!ayar.tuslar; o.derinlik = 0; o.olayHatasi = null; o.disarida = {};
    if (ayar.secili !== undefined) o.ben._.secili = ayar.secili;
    o.tuslar_ = (ayar.tuslar || []).map(function (t) { return { tur: 'tus', tus: Tuslar.kod(t.tus), birak: !!t.birak, tetik: [{ tur: 'script', ad: t.script || '', fonksiyon: t.fonksiyon || 'main' }] }; });
    (ayar.zirh || []).forEach(function (id, i) { o.ben._.env._.y[39 - i] = id ? T.esya(id, 1) : null; });
    if (o.gercek) o.oyuncular.forEach(function (p) { p._.dokunulmaz = 0; });
    o.oyuncular.forEach(function (p) { for (var k in p._.defterde || {}) p._.defter._.d[k] = p._.defterde[k]; });
    o.varliklar.forEach(function (v) { if (v._.esyasi) { v._.esya = T.esya(v._.esyasi, 1); v._.dusen = 1e9; } });
  });
  T.ANLIK.push(function (o, d) {
    var ad = {}; o.varliklar.forEach(function (v) { if (v._.etiket) ad[v._.uuid] = v._.etiket; });
    d.varliklar.forEach(function (v) { if (ad[v.uuid]) v.isim = ad[v.uuid]; });
    if (o.tusVar) d.savas = { tuslar: liste(o).map(function (t) { return { tus: t.tus, birak: t.birak, ne: ((t.tetik || [])[0] || {}).fonksiyon || '' }; }), bypass: !!o.ben._.tusBypass };
  });
  /** "defterGoster": "herkes": öteki oyuncuların defteri de ekranda görünür, çıkmış olanınki de. */
  T.ANLIK.push(function (o, d) {
    if ((o.ayar_ || {}).defterGoster !== 'herkes') return;
    d.defterler = {};
    o.oyuncular.forEach(function (p) { if (p !== o.ben) d.defterler[p._.ad] = Object.assign({}, p._.defter._.d); });
    for (var k in o.disarida || {}) d.defterler[o.disarida[k].ad + ' (çıktı)'] = Object.assign({}, o.disarida[k].defter._.d);
  });
  T.EK.savas = function (o, i) {
    var p = i.kim ? o.sunucu.getPlayer(i.kim) : o.ben, v;
    if (i.is === 'cik') o.cikart(i.kim);
    else if (i.is === 'gir') o.girsin(i.kim);
    else if (i.is === 'sonra') { o.ilerle(i.tick); o.yay({ t: 'sistem', yazi: i.tick / 20 + ' saniye geçti' }); }
    else if (i.is === 'geri') { o.rotaKur(i.x, i.z); o.rota.geri = true; }
    else if (i.is === 'kapat') o.yenidenBaslat(i.sn);
    else if (i.is === 'saldir') {
      v = o.varliklar.filter(function (x) { return x._.tur === i.tur; }).sort(function (a, b) { return uzak(a, o.ben) - uzak(b, o.ben); })[0];
      if (!v) { var a = o.ben._.yaw * Math.PI / 180; v = o.varlikEkle(i.tur, o.ben._.x - Math.sin(a) * 1.8, o.ben._.y, o.ben._.z + Math.cos(a) * 1.8); }
      o.hasar(o.ben, i.n, v, 'mob');
    } else if (i.is === 'acit') o.hasar(o.ben, i.n, null, i.tur);
    else if (i.is === 'vurAd') {
      v = o.varliklar.filter(function (x) { return x._.ad === i.hedef || x._.tur === i.hedef; }).sort(function (a, b) { return uzak(a, o.ben) - uzak(b, o.ben); })[0];
      if (v) { o.yay({ t: 'kol', kim: o.ben._.uuid }); o.elleVur(v, o.ben); } else o.yay({ t: 'sistem', yazi: 'Vurulacak kimse kalmadı' });
    } else if (i.is === 'vur') { v = o.hepsi().filter(function (x) { return x._.uuid === i.uuid; })[0]; if (v && v !== o.ben) o.elleVur(v, o.ben); }
    else if (!p) o.yay({ t: 'sistem', yazi: i.kim + ' oyunda değil' });
    else if (i.is === 'fonk') { v = o.tetikle(i.fonksiyon, p); o.olayBozuldu(v.hata); }
    else if (i.is === 'soyle') o.soyle(p, i.yazi);
    else if (i.is === 'tus') o.tusGeldi(p, i.tus, i.basili);
  };
  function uzak(a, b) { return Math.hypot(a._.x - b._.x, a._.z - b._.z); }

  // ---- Denetim ----

  var De = Denetim.Deneme.prototype, eskiBekle = De.bekle;
  function bak(d) {
    var h = d.ortam.olayHatasi;
    if (h) { d.ortam.olayHatasi = null; throw new Denetim.Kaldi((h.satir ? h.satir + '. satırda hata: ' : 'Hata: ') + h.mesaj + '. ' + h.aciklama); }
    var s = d.olay('scripthatasi')[0];
    if (s) throw new Denetim.Kaldi('"' + s.ad + '" scriptinde ' + (s.hata.satir ? s.hata.satir + '. satırda hata: ' : 'hata: ') + s.hata.mesaj + '. ' + s.hata.aciklama);
  }
  De.bekle = function (n) { eskiBekle.call(this, n); if (this.ortam.olayHatasi) bak(this); };
  /** Hasar verir: d.saldir(v, 6, vuran, "mob"). Can gittiyse true. */
  De.saldir = function (v, n, vuran, tur) { var s = this.ortam.hasar(v, n, vuran || null, tur); bak(this); return s; };
  /** Oyuncu olarak konuşur (player_chat): d.soyle("Ece", "!kabul") */
  De.soyle = function (kim, yazi) { var s = this.ortam.soyle(typeof kim === 'string' ? this.kisi(kim) : kim, yazi); bak(this); return s; };
  De.kisi = function (ad) { return this.ortam.sunucu.getPlayer(ad); };
  /** Başka bir oyuncunun defterindeki yazı: d.puanYazi("Ece", "duello") */
  De.puanYazi = function (ad, k) { return this.kisi(ad)._.defter.getString(k); };
  /** Bir oyuncuyu bir yere koyar: d.gotur("Ece", 0.5, 8.5) */
  De.gotur = function (ad, x, z) { var h = this.kisi(ad)._; h.x = x; h.z = z; this.bekle(5); };
  De.cikis = function (ad) { this.ortam.cikart(ad); bak(this); };
  De.giris = function (ad) { var p = this.ortam.girsin(ad); bak(this); return p; };
  De.yenidenBaslat = function (sn) { this.ortam.yenidenBaslat(sn); bak(this); };
  De.tusBas = function (t, kim) { this.ortam.tusGeldi(kim || this.oyuncu, Tuslar.kod(t), true); bak(this); };
  De.tusBirak = function (t, kim) { this.ortam.tusGeldi(kim || this.oyuncu, Tuslar.kod(t), false); bak(this); };
  /** Tuşa basar, sure tick basılı tutar, bırakır. */
  De.tus = function (t, sure, kim) { this.tusBas(t, kim); this.bekle(sure || 1); this.tusBirak(t, kim); };
  /** Kısayolun koştuğu: { ad, fonksiyon, birak } ya da null */
  De.kisayol = function (t) { var kod = Tuslar.kod(t), x = ilkTus(this.ortam, kod), b = scriptBlogu(this.ortam, kod); return x ? { ad: b ? b.ad : '', fonksiyon: b ? b.fonksiyon || 'main' : '', birak: !!x.birak, kosul: x.kosul } : null; };
  /** Parçacıkların yolu: [[x, y, z, tick], ...] */
  De.iz = function (ad) { return this.olay('parcacik').filter(function (e) { return !e.olum && (!ad || e.ad === ad); }).map(function (e) { return [e.x, e.y, e.z, e.tick]; }); };
  /** Bir varlığın yediği hasarlar: [n, ...] */
  De.hasarlar = function (v) { return this.olay('hasar').filter(function (e) { return e.kim === v._.uuid; }).map(function (e) { return Math.round(e.n * 100) / 100; }); };

  return { zirh: zirh, zirhtanGecen: zirhtanGecen, BOY: BOY };
});
