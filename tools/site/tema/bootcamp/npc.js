/* Mappet Bootcamp: NPC'ler. Panelde tasarlanan NPC'yi taklit dünyada yaşatır.

   mappet.js'teki Sistem'i genişletir. Kurulumdaki kayıtlar (alanlar kayit.js, HAL):

       npcs:      { ayla: { durumlar: { "default": hal, "gece": hal } } }        paneldeki kayıt
       canlilar:  [{ no: 1, npc: "ayla", durum: "default", x, y, z, yaw, hal }]  dünyaya konmuş NPC'ler

   Dünyadaki NPC, konduğu andaki halin kopyasını taşır; panel sonradan değişince değişmez.
   Kurallar Mappet'in EntityNpc, NpcState, yapay zekâ ve ItemNpcTool sınıflarındaki gibidir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./mappet.js'), require('./taklit.js'), require('./kayit.js'), require('./bolge.js'));
  else kur(kok.Sistem, kok.Taklit, kok.Kayit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, T, K) {
  'use strict';

  var P = Sistem.prototype, A = T.arac, sayi = A.sayi;

  // ---- Scriptten görünen NPC ----

  function alan(ad, tur) { return function () { return tur ? tur(this._.hal[ad]) : this._.hal[ad]; }; }
  function koy(ad, tur) { return function (v) { this._.hal[ad] = tur ? tur(v) : v; this._.o.sistem.halDegisti(this); }; }
  function onda(ad) { return function (v) { return sayi(v, ad); }; }
  function ikisi(ad) { return function (v) { if (!arguments.length) return this._.hal[ad]; this._.hal[ad] = !!v; this._.o.sistem.halDegisti(this); }; }

  var Npc = A.sinif('IScriptNpc', {
    getName: function () { return this._.isim || 'Mappet NPC'; },
    setName: function (a) { this._.isim = String(a); this._.o.kirli = true; },
    isNPC: function () { return true; },
    isNpc: function () { return true; },
    getEntityId: function () { return 'mappet:npc'; },
    getNpcId: function () { return this._.npc; },
    getNpcState: function () { return this._.durumAdi; },
    setNpcState: function (d) {
      var n = (this._.o.sistem.k.npcs || {})[this._.npc];
      if (!n) return;
      d = String(d); if (!n.durumlar[d]) d = 'default';
      if (n.durumlar[d]) this._.o.sistem.halKoy(this, d, n.durumlar[d]);
    },
    getFaction: alan('fraksiyon'), follow: koy('takip', String),
    setTarget: function (v) { this._.hedef = v || null; this._.kin = !!v; },
    getTarget: function () { return this._.hedef || null; },
    getNpcSpeed: alan('hiz'), setNpcSpeed: koy('hiz', onda('setNpcSpeed')), setSpeed: koy('hiz', onda('setSpeed')), getSpeed: alan('hiz'),
    getJumpPower: alan('ziplama'), setJumpPower: koy('ziplama', onda('setJumpPower')),
    getDamage: alan('hasar'), setDamage: koy('hasar', onda('setDamage')),
    getDamageDelay: alan('hasarGecikme'), setDamageDelay: koy('hasarGecikme', onda('setDamageDelay')),
    getPathDistance: alan('yol'), setPathDistance: koy('yol', onda('setPathDistance')),
    isInvincible: alan('yenilmez'), setInvincible: koy('yenilmez', Boolean), isKillable: alan('oldurulur'), setKillable: koy('oldurulur', Boolean),
    isImmovable: alan('kipirdamaz'), setImmovable: koy('kipirdamaz', Boolean), canSwim: alan('yuzer'), setCanSwim: koy('yuzer', Boolean),
    canLookAround: ikisi('etraf'), canLookAtPlayer: ikisi('bak'), canWander: ikisi('dolas'), canAlwaysWander: ikisi('hepDolas'), canFallDamage: ikisi('dusme'), canGetBurned: ikisi('ates'),
    canPickUpLoot: ikisi('ganimet'), setXpValue: koy('xp', onda('setXpValue')), getXpValue: alan('xp'),
    setMaxHp: function (n) { this._.enCok = sayi(n, 'setMaxHp'); this._.can = Math.min(this._.can, this._.enCok); this._.o.kirli = true; }
  }, A.Varlik);

  // ---- Doğurma, hal değiştirme ----

  /** c: { npc, durum, x, y, z, yaw, hal, no }. Mappet'teki sıra: hal yerleşir, dünyaya girer, başlatma tetikleyicisi çalışır. */
  P.npcDogur = function (c, sessiz) {
    var o = this.o, self = this, v = A.yeni(Npc, {
      o: o, sistem: this, tur: 'npc', npc: c.npc, no: c.no, isim: c.isim || '', ad: c.npc, uuid: c.uuid || 'n' + o.sayac++, x: c.x, y: c.y === undefined ? 64 : c.y, z: c.z, vx: 0, vy: 0, vz: 0,
      yaw: c.yaw === undefined ? 180 : c.yaw, pitch: 0, dusus: 0, can: 20, enCok: 20, yan: 0, iksir: {}, dogum: o.tick, sonHasar: -9999, defter: A.defter(o), nokta: 0, yon: 1, bekler: 0, sonHedef: null,
      gorunusu: function () { return this.gor; }
    }), h = v._;
    h.ev = [h.x, h.z];
    h.vurulur = function (n, vuran) {
      if (vuran && vuran.isPlayer() && self.taraf && h.hal.fraksiyon && vuran._.kip !== 1 && self.taraf(vuran, h.hal.fraksiyon) === 'friendly') return false;
      return !h.hal.yenilmez || !!vuran && vuran.isPlayer() && vuran._.kip === 1;
    };
    h.vuruldu = function (n, vuran) {
      if (!h.hal.oldurulur && h.can <= 0) h.can = 0.001;
      if (vuran && vuran._ !== h && !(vuran.isPlayer() && vuran._.kip === 1)) { h.hedef = vuran; h.kin = true; }
      self.npcTetik(v, 'hasarAldi');
    };
    h.olur = function (vuran) { if (h.oldu_) return false; h.oldu_ = true; self.npcOldu(v, vuran); return true; };
    this.halKoy(v, c.durum || 'default', c.hal || ((this.k.npcs || {})[c.npc] || { durumlar: {} }).durumlar[c.durum || 'default'] || K.HAL, true);
    o.varliklar.push(v); o.kirli = true;
    if (!sessiz) this.npcTetik(v, 'baslatma');
    return v;
  };
  /** NPC'ye başka bir hal verir. Can oranı korunur, NPC'nin kendi defteri panelden gelen boş defterle değişir. */
  P.halKoy = function (v, ad, hal, ilk) {
    var h = v._, oran = ilk ? 1 : h.can / h.enCok;
    h.hal = K.doldur(K.kopya(hal), K.HAL); h.durumAdi = ad;
    h.enCok = h.hal.enCokCan; h.can = Math.max(1, Math.min(h.enCok, h.enCok * oran));
    if (!ilk) h.defter = A.defter(this.o);
    this.halDegisti(v, ilk);
  };
  P.halDegisti = function (v, ilk) {
    var h = v._;
    h.gor = T.gorunus(h.hal.morph || '{}'); h.tur = 'npc'; h.rota = null; this.o.kirli = true;
    if (h.no && !ilk && this.konanHal) this.konanHal[h.no] = JSON.stringify([h.durumAdi, h.hal]);     // sayfa bunu geri yollayınca hal yeniden kurulmasın
    if (h.no && !ilk) this.o.yay({ t: 'npchal', no: h.no, durum: h.durumAdi, hal: K.kopya(h.hal) });
  };
  P.npcTetik = function (v, ad, nesne, deger) { var l = v._.hal[ad]; return l && l.length ? this.tetik(l, this.baglam(v, nesne, deger), 'npc/' + v._.uuid + '/' + ad) : null; };

  P.npcOldu = function (v, vuran) {
    var h = v._, s = h.hal, o = this.o;
    (s.dusen || []).forEach(function (d) { if (d.esya && d.esya.id && o.rastgele() < (d.sans === undefined ? 1 : d.sans)) { var e = o.varlikEkle('item', h.x, h.y + 0.3, h.z); e._.esya = Sistem.esya ? Sistem.esya(d.esya) : T.esya(d.esya.id, d.esya.n || 1); e._.dusen = o.tick; } });
    if (s.xp > 0 && vuran && vuran.isPlayer()) vuran.addXp(s.xp);
    o.yay({ t: 'parcacik', ad: 'cloud', x: h.x, y: h.y + 0.8, z: h.z, n: 14, dx: 0.3, dy: 0.5, dz: 0.3, hiz: 0 });
    o.yay({ t: 'yapildi', ad: 'npc:oldu:' + h.npc });
    if (s.dogar) this.olenler.push({ zaman: o.tick + s.dogGecikme, v: v, x: s.dogKoordinat ? s.dogYeri[0] : h.x, y: s.dogKoordinat ? s.dogYeri[1] : h.y, z: s.dogKoordinat ? s.dogYeri[2] : h.z });
    this.npcTetik(v, 'oldu', vuran || null);
  };
  /** Ölen NPC geri gelir: hali, adı ve kendi defteri korunur; UUID'si yalnız istenmişse aynı kalır. */
  P.npcGeriGelir = function () {
    var self = this, o = this.o;
    this.olenler = this.olenler.filter(function (d) {
      if (d.zaman > o.tick) return true;
      var h = d.v._, y = self.npcDogur({ npc: h.npc, durum: h.durumAdi, hal: h.hal, isim: h.isim, no: h.no, x: d.x, y: d.y, z: d.z, yaw: h.yaw, uuid: h.hal.ayniUuid ? h.uuid : null }, true);
      for (var a in h.defter._.d) y._.defter._.d[a] = h.defter._.d[a];
      y._.ev = h.ev; self.konanNpc[h.no] = y;
      self.npcTetik(y, 'dogdu'); o.yay({ t: 'yapildi', ad: 'npc:dogdu:' + h.npc });
      return false;
    });
  };

  // ---- Yürüme ----

  function hizi(s) { var a = 0.3125 * s; return a < 1 ? 2.1586 * a * a : 2.1586 * a; }     // EntityMoveHelper: 1'in altında karesiyle büyür
  function dolu(o, x, y, z) {
    for (var i = 0; i < 4; i++) for (var j = 0.05; j < 1.8; j += 0.85) if (o.blokAl(Math.floor(x + (i & 1 ? 0.29 : -0.29)), Math.floor(y + j), Math.floor(z + (i & 2 ? 0.29 : -0.29))).hasCollision()) return true;
    return false;
  }
  /** Bloklar arasından geçen yol: blok ortalarının listesi. Bulunamazsa düz gidilir. */
  function yolBul(o, h, x, z) {
    var bas = [Math.floor(h.x), Math.floor(h.y + 0.01), Math.floor(h.z)], son = Math.floor(x) + ',' + Math.floor(z), sira = [bas], nereden = {}, n = 0, k;
    nereden[bas[0] + ',' + bas[2]] = null;
    while (sira.length && n++ < 1500) {
      k = sira.shift();
      if (k[0] + ',' + k[2] === son) {
        var l = [];
        for (var a = son; nereden[a]; a = nereden[a]) { var p = a.split(','); l.unshift([Number(p[0]) + 0.5, Number(p[1]) + 0.5]); }
        return l;
      }
      for (var i = 0; i < 8; i++) {
        var dx = [1, -1, 0, 0, 1, 1, -1, -1][i], dz = [0, 0, 1, -1, 1, -1, 1, -1][i], nx = k[0] + dx, nz = k[2] + dz, ad = nx + ',' + nz;
        if (nereden[ad] !== undefined || Math.abs(nx - bas[0]) > 24 || Math.abs(nz - bas[2]) > 24) continue;
        var yer = o.zemin(nx + 0.5, k[1] + 1.01, nz + 0.5);
        if (yer > k[1] + 1 || yer < k[1] - 3 || o.blokAl(nx, yer, nz).hasCollision() || o.blokAl(nx, yer + 1, nz).hasCollision()) continue;
        if (i > 3 && (dolu(o, k[0] + 0.5 + dx, k[1], k[2] + 0.5) || dolu(o, k[0] + 0.5, k[1], k[2] + 0.5 + dz))) continue;     // köşeden kesmez
        nereden[ad] = k[0] + ',' + k[2]; sira.push([nx, yer, nz]);
      }
    }
    return null;
  }
  /** Bir adım yürütür. yakin: bu kadar yaklaşınca durur. Vardıysa true. */
  P.npcGit = function (v, x, z, hiz, yakin) {
    var h = v._, o = this.o, u = Math.hypot(x - h.x, z - h.z), ad = Math.floor(x) + ',' + Math.floor(z);
    if (u <= (yakin || 0.3)) { h.rota = null; return true; }
    if (!h.rota || h.rota.ad !== ad || o.tick - h.rota.tick > 20) h.rota = { ad: ad, tick: o.tick, l: yolBul(o, h, x, z) || [] };
    var l = h.rota.l;
    while (l.length > 1 && Math.hypot(l[0][0] - h.x, l[0][1] - h.z) < 0.45) l.shift();
    var t = l.length > 1 ? l[0] : [x, z], dx = t[0] - h.x, dz = t[1] - h.z, m = Math.hypot(dx, dz) || 1, a = Math.min(hizi(hiz), m);
    h.yaw = Math.atan2(-dx, dz) * 180 / Math.PI; h.pitch = 0;
    var nx = h.x + dx / m * a, nz = h.z + dz / m * a;
    if (dolu(o, nx, h.y, nz)) {
      if (!dolu(o, nx, h.y + 1.05, nz) && h.y <= o.zemin(h.x, h.y, h.z) + 0.01) h.vy = 0.42;       // bir blok yukarı zıplar
      if (!dolu(o, nx, h.y + 0.01, h.z)) nz = h.z; else if (!dolu(o, h.x, h.y + 0.01, nz)) nx = h.x; else { nx = h.x; nz = h.z; }
    }
    h.x = nx; h.z = nz; o.kirli = true;
    return false;
  };
  function gorur(o, a, b) {
    var x = a._.x, y = a._.y + 1.6, z = a._.z, dx = b._.x - x, dy = b._.y + 1.6 - y, dz = b._.z - z, n = Math.ceil(Math.hypot(dx, dy, dz) * 3);
    for (var i = 1; i < n; i++) { var id = o.blokAl(Math.floor(x + dx * i / n), Math.floor(y + dy * i / n), Math.floor(z + dz * i / n)); if (id.isOpaque ? id.isOpaque() : id.hasCollision()) return false; }
    return true;
  }
  function uzak(a, x, z) { return Math.hypot(a._.x - x, a._.z - z); }

  // ---- Bir tick ----

  P.npcTik = function (v) {
    var h = v._, s = h.hal, o = this.o, self = this, yas = o.tick - h.dogum;
    if (h.oldu_) return;
    if (s.yenGecikme > 0 && h.can < h.enCok && o.tick - h.sonHasar >= s.yenGecikme && yas % (s.yenSiklik || 1) === 0) { h.can = Math.min(h.enCok, h.can + 1); o.kirli = true; }
    if (h.bekler > 0) h.bekler--;

    // Hedef: fraksiyonu olan NPC düşmanını kendisi arar; ötekiler yalnız kendine vurana döner.
    var g = h.hedef, bulunur = g && o.hepsi().some(function (x) { return x._ === g._; });
    if (g && (!bulunur || uzak(g, h.x, h.z) > s.yol || g.isPlayer() && g._.kip === 1 || g._.kip === 3)) { h.hedef = g = null; h.kin = false; }
    if (g && g.isPlayer() && s.fraksiyon && yas % 10 === 0 && this.taraf && this.taraf(g, s.fraksiyon) === 'friendly') { h.hedef = g = null; h.kin = false; }      // dost oyuncuyu bırakır
    if (g && s.nobet && uzak(g, s.nobetYeri[0], s.nobetYeri[2]) > s.yedek) { h.hedef = g = null; h.kin = false; }
    if (!g && s.fraksiyon && yas % 10 === 0) h.hedef = g = this.npcHedefBul(v);
    if ((h.sonHedef && h.sonHedef._) !== (g && g._)) { h.sonHedef = g; this.npcTetik(v, 'hedefAldi', g || null); }

    if (g) {
      // Saldırı mesafesi karesi: (boyunun eni x 2)² + hedefin eni
      if (Math.pow(uzak(g, h.x, h.z), 2) <= 2.04 && Math.abs(g._.y - h.y) < 2) {
        h.yaw = Math.atan2(-(g._.x - h.x), g._.z - h.z) * 180 / Math.PI; o.kirli = true;
        if (!h.bekler) { h.bekler = Math.max(1, s.hasarGecikme); o.yay({ t: 'kol', kim: h.uuid }); o.hasar(g, s.hasar, v); }
      } else this.npcGit(v, g._.x, g._.z, s.hiz, 1);
    } else if (s.takip) {
      var kim = this.takipBul(s.takip, v), u = kim && uzak(kim, h.x, h.z);
      if (kim && kim._ !== h) {
        if (u >= 12) { h.x = kim._.x - 1; h.y = kim._.y; h.z = kim._.z; h.rota = null; o.kirli = true; }
        else if (u > 2.6 || h.yolda && u > 2) { h.yolda = true; this.npcGit(v, kim._.x, kim._.z, s.hiz, 2); } else { h.yolda = false; this.npcBak(v, kim); }
      }
    } else if (s.nobet) {
      var nx = s.nobetYeri[0] + 0.5, nz = s.nobetYeri[2] + 0.5, un = uzak(v, nx, nz);
      if (un > s.nobetYaricap || h.yolda && un > Math.min(1, s.nobetYaricap)) { h.yolda = true; if (this.npcGit(v, nx, nz, s.hiz, 0.5)) h.yolda = false; } else { h.yolda = false; this.npcBos(v, yas); }
    } else if (s.devriye.length) {
      var p = s.devriye[h.nokta = Math.min(h.nokta, s.devriye.length - 1)];
      if (Math.pow(uzak(v, p[0] + 0.5, p[2] + 0.5), 2) < 0.5) {
        var son = s.devriye.length - 1;
        this.tetik(p[3], this.baglam(v, null, { last: h.nokta === son ? 1 : 0, index: h.nokta, count: s.devriye.length }), 'npc/' + h.uuid + '/devriye' + h.nokta);
        o.yay({ t: 'yapildi', ad: 'npc:nokta:' + h.npc + ':' + h.nokta });
        if (s.dongu) h.nokta = (h.nokta + 1) % s.devriye.length;
        else { if (h.nokta + h.yon < 0 || h.nokta + h.yon > son) h.yon *= -1; h.nokta = Math.max(0, Math.min(son, h.nokta + h.yon)); }
      } else this.npcGit(v, p[0] + 0.5, p[2] + 0.5, s.hiz, 0.3);
    } else this.npcBos(v, yas);

    this.npcTetik(v, 'tik');
    if (s.carpisma.length) o.hepsi().forEach(function (x) { if (x._ !== h && Math.abs(x._.x - h.x) < 0.6 && Math.abs(x._.z - h.z) < 0.6 && Math.abs(x._.y - h.y) < 1.8) self.npcTetik(v, 'carpisma', x); });
    h.kosuyor = false;
  };
  P.npcBak = function (v, kim) { var h = v._, y = Math.atan2(-(kim._.x - h.x), kim._.z - h.z) * 180 / Math.PI; if (Math.abs(y - h.yaw) > 0.5) { h.yaw = y; this.o.kirli = true; } };
  /** İşi yokken: oyuncuya bakar, etrafına bakar, dolaşır. */
  P.npcBos = function (v, yas) {
    var h = v._, s = h.hal, o = this.o, yakin = null;
    if (s.dolas || s.hepDolas) {
      if (!h.gezi && (s.hepDolas ? yas % 40 === 1 : yas % 120 === 1)) h.gezi = [h.x + (o.rastgele() - 0.5) * 12, h.z + (o.rastgele() - 0.5) * 12];
      if (h.gezi) { if (dolu(o, h.gezi[0], h.y, h.gezi[1]) || this.npcGit(v, h.gezi[0], h.gezi[1], s.hiz / 2, 0.5) || yas % 100 === 0) h.gezi = null; return; }
    }
    if (s.bak) { o.oyuncular.forEach(function (p) { var u = uzak(p, h.x, h.z); if (u <= s.yol && (!yakin || u < uzak(yakin, h.x, h.z))) yakin = p; }); if (yakin) { this.npcBak(v, yakin); return; } }
    if (s.etraf && yas % 50 === 0) { h.yaw += (o.rastgele() - 0.5) * 160; o.kirli = true; }
  };
  P.takipBul = function (yazi, v) {
    if (yazi === '@r') return this.o.oyuncular[0] || null;
    if (yazi[0] === '@') return this.sec(yazi, v)[0] || null;
    return this.o.oyuncular.filter(function (p) { return p._.ad.toLowerCase() === yazi.toLowerCase() || p._.uuid === yazi; })[0] || null;
  };
  /** Fraksiyonuna göre en yakın düşman. tarafTutumu taraf.js'ten gelir; yoksa fraksiyonsuz dünya sayılır. */
  P.npcHedefBul = function (v) {
    var h = v._, s = h.hal, o = this.o, self = this, en = null, eu = s.yol;
    if (!this.tarafTutumu) return null;
    o.hepsi().forEach(function (x) {
      if (x._ === h || !x.isLivingBase() || x.isPlayer() && x._.kip) return;
      var u = uzak(x, h.x, h.z);
      if (u > eu || s.nobet && uzak(x, s.nobetYeri[0], s.nobetYeri[2]) > s.yedek) return;
      if (self.tarafTutumu(s.fraksiyon, x) === 'aggressive' && gorur(o, v, x)) { en = x; eu = u; }
    });
    return en;
  };

  Sistem.TIK.push(function () {
    var self = this, o = this.o;
    o.varliklar.slice().forEach(function (v) {
      if (v._.hal) self.npcTik(v);
      else if (v._.dusen !== undefined && o.tick - v._.dusen > 10) {
        var al = o.oyuncular.filter(function (p) { return Math.hypot(p._.x - v._.x, p._.z - v._.z) < 1.4 && Math.abs(p._.y - v._.y) < 1.5; })[0];
        if (al) { al.giveItem(v._.esya); o.sil(v); if (self.yerdenAldi) self.yerdenAldi(al, v._.esya); }
      } else if (v._.avci) self.canavarTik(v);
    });
    if (this.olenler.length) this.npcGeriGelir();
  });
  /** Ortamda "canavar": true olan derslerde zombi ve iskelet oyuncuyu kovalar, kendine vuranın üstüne yürür. */
  P.canavarTik = function (v) {
    var h = v._, o = this.o, g = h.hedef;
    if (g && !o.hepsi().some(function (x) { return x._ === g._; })) g = h.hedef = null;
    if (!g) { g = o.oyuncular.filter(function (p) { return !p._.kip && uzak(p, h.x, h.z) < 16; })[0] || null; h.hedef = g; }
    if (!g) return;
    if (h.bekler > 0) h.bekler--;
    if (uzak(g, h.x, h.z) <= 1.4) { if (!h.bekler) { h.bekler = 20; o.yay({ t: 'kol', kim: h.uuid }); o.hasar(g, o.canavarlar === 'hafif' ? 1 : 3, v); } } else this.npcGit(v, g._.x, g._.z, 0.75, 1);
  };

  // ---- Kurulum değişince: dünyadaki NPC'ler kayıtlarıyla eşlenir, dokunulmayanlar yaşamaya devam eder ----

  Sistem.KUR.push(function () {
    var self = this, o = this.o, var_ = {};
    this.konanNpc = this.konanNpc || {}; this.konanHal = this.konanHal || {}; this.olenler = this.olenler || [];
    K.hazirla(this.k);
    (this.k.canlilar || []).forEach(function (c) {
      var y = JSON.stringify([c.durum, c.hal]), v = self.konanNpc[c.no];
      var_[c.no] = 1;
      if (!v) self.konanNpc[c.no] = self.npcDogur(c);
      else if (self.konanHal[c.no] !== y && o.varliklar.indexOf(v) >= 0) { v._.no = 0; self.halKoy(v, c.durum, c.hal); v._.no = c.no; }
      self.konanHal[c.no] = y;
    });
    for (var n in this.konanNpc) if (!var_[n]) { o.sil(this.konanNpc[n]); delete this.konanNpc[n]; delete this.konanHal[n]; }
    if (o.canavarlar) o.varliklar.forEach(function (v) { if (/^(zombie|skeleton|husk|spider)$/.test(v._.tur)) v._.avci = true; });
  });

  // ---- Öğrencinin yaptıkları ----

  /** "Canavar çağır" düğmesi: ileride iki zombi ile iki iskelet. */
  Sistem.IS.canavar = function () {
    var o = this.o;
    [['zombie', -3], ['zombie', 3], ['skeleton', -1.5], ['skeleton', 1.5]].forEach(function (x) { var y = (o.ayar_ && o.ayar_.canavarYeri) || [0.5, 14]; o.varlikEkle(x[0], y[0] + x[1], 64, y[1])._.avci = !!o.canavarlar; });
  };

  /** NPC'ye sağ tık: özne NPC, nesne oyuncu. */
  Sistem.IS.npc = function (i) {
    var v = this.o.varliklar.filter(function (x) { return x._.uuid === i.uuid || i.no && x._.no === i.no; })[0], ben = this.o.ben, e;
    if (!v || !v._.hal) return null;
    e = ben.getMainItem();
    if (!e.isEmpty() && e._.id === 'name_tag' && e._.tag) { v.setName(e.getDisplayName()); return null; }       // isim etiketi önce çalışır
    this.o.yay({ t: 'yapildi', ad: 'npc:konus:' + v._.npc });
    return this.npcTetik(v, 'etkilesim', ben);
  };

  // ---- Sunucu ayarlarındaki hasar ve ölüm tetikleyicileri ----

  P.hasarOlur = function (v, n, vuran) {
    if (!((this.k.settings || {}).entity_damaged || []).length) return true;
    return !this.genel('entity_damaged', v, vuran || null, { damage: n }).iptal;
  };
  P.olum = function (v, vuran) { this.genel(v.isPlayer() ? 'player_death' : 'entity_death', v, vuran || null, {}); };

  // ---- Komutlar ----

  /** @e[type=mappet:npc,mpid=ayla,c=1,r=10,name=...] gibi seçiciler: eşleşen varlıklar, yakından uzağa. */
  P.sec = function (yazi, kim) {
    var m = /^@([epars])(?:\[(.*)\])?$/.exec(yazi), o = this.o, a = {}, l, n;
    if (!m) return o.hepsi().filter(function (v) { return v._.uuid === yazi || v.isPlayer() && v._.ad.toLowerCase() === yazi.toLowerCase(); });
    (m[2] || '').split(',').forEach(function (x) { var y = x.split('='); if (y[1] !== undefined) a[y[0].trim()] = y[1].trim(); });
    if (m[1] === 's') return kim ? [kim] : [];
    l = m[1] === 'e' ? o.hepsi() : o.oyuncular.slice();
    function uy(deger, ist) { return ist[0] === '!' ? deger !== ist.slice(1) : deger === ist; }
    l = l.filter(function (v) {
      var h = v._, id = v.isPlayer() ? 'player' : v.getEntityId().replace(/^minecraft:/, '');
      if (a.type && !uy(id, a.type.replace(/^(!?)minecraft:/, '$1'))) return false;
      if (a.mpid && !uy(h.npc || '', a.mpid)) return false;
      if (a.name && !uy(v.getName(), a.name)) return false;
      return !(a.r && kim && uzak(v, kim._.x, kim._.z) > Number(a.r));
    });
    if (kim) l.sort(function (x, y) { return uzak(x, kim._.x, kim._.z) - uzak(y, kim._.x, kim._.z); });
    n = a.c !== undefined ? Number(a.c) : m[1] === 'e' || m[1] === 'a' ? l.length : 1;
    return n < 0 ? l.reverse().slice(0, -n) : l.slice(0, n);
  };
  var eskiHedef = P.hedefBul;
  P.hedefBul = function (yazi, kim) {
    if (!/^@e|^@[ap]\[/.test(yazi)) return eskiHedef.call(this, yazi, kim);
    var l = this.sec(yazi, kim);
    return l.length === 1 ? { ozne: l[0], defter: l[0]._.defter } : null;
  };
  function koordinat(yazi, ilk, orta) {
    if (yazi === undefined) return ilk;
    if (yazi[0] === '~') return ilk + (Number(yazi.slice(1)) || 0);
    return Number(yazi) + (orta && yazi.indexOf('.') < 0 ? 0.5 : 0);
  }
  /** Komutun hedefi tek bir NPC olmalı. */
  function tekNpc(s, yazi, kim, yanlis) {
    var l = s.sec(yazi, kim);
    if (l.length !== 1) { yanlis(l.length ? 'Seçici ' + l.length + ' varlık buldu; bu komut tek NPC ister. Seçicinin içine c=1 ekle.' : '"' + yazi + '" varlığı bulunamadı'); return null; }
    if (!l[0]._.hal) { yanlis('Bulunan varlık bir NPC değil.'); return null; }
    return l[0];
  }
  var OZELLIK = {      // /mp npc edit: Mappet'teki ad -> [alan, tür]
    max_health: ['enCokCan', 1], health: ['can', 1], regen_delay: ['yenGecikme', 1], regen_frequency: ['yenSiklik', 1], damage: ['hasar', 1], damage_delay: ['hasarGecikme', 1], fall_damage: ['dusme'], invincible: ['yenilmez'], killable: ['oldurulur'],
    speed: ['hiz', 1], jump_power: ['ziplama', 1], swim: ['yuzer'], immovable: ['kipirdamaz'], has_post: ['nobet'], post_radius: ['nobetYaricap', 1], fallback: ['yedek', 1], patrol_circulate: ['dongu'], follow: ['takip', 2],
    faction: ['fraksiyon', 2], look_at_player: ['bak'], look_around: ['etraf'], wander: ['dolas'], always_wander: ['hepDolas'], path_distance: ['yol', 1], xp: ['xp', 1], unique: ['benzersiz'], respawn: ['dogar'], respawn_delay: ['dogGecikme', 1]
  };
  Sistem.KOMUT.npc = {
    summon: {
      en: 1, kullanim: '<npc> [durum] [x] [y] [z]', yap: function (a, kim, yanlis) {
        var n = (this.k.npcs || {})[a[0]], d = a[1] || 'default', b = kim ? kim._ : { x: 0, y: 64, z: 0 };
        if (!n) return yanlis('"' + a[0] + '" kimlikli NPC yok.');
        if (!n.durumlar[d]) return yanlis('"' + a[0] + '" NPC\'sinin "' + d + '" adında bir durumu yok.');
        var t = a.length >= 5;
        this.npcDogur({ npc: a[0], durum: d, hal: n.durumlar[d], x: t ? koordinat(a[2], b.x, 1) : b.x, y: t ? koordinat(a[3], b.y) : b.y, z: t ? koordinat(a[4], b.z, 1) : b.z, yaw: 0 });
        return 1;
      }
    },
    state: {
      en: 2, kullanim: '<hedef> <durum>', yap: function (a, kim, yanlis) {
        var v = tekNpc(this, a[0], kim, yanlis), p = a[1].split('@'), id, n, d;
        if (!v) return 0;
        id = p.length > 1 ? p[0] : v._.npc; d = p[p.length - 1]; n = (this.k.npcs || {})[id];
        if (!n || !n.durumlar[d]) return yanlis('"' + id + '" NPC\'sinin "' + d + '" adında bir durumu yok.');
        this.halKoy(v, d, n.durumlar[d]); return 1;
      }
    },
    edit: {
      en: 3, kullanim: '<hedef> <özellik> <değer>', yap: function (a, kim, yanlis) {
        var v = tekNpc(this, a[0], kim, yanlis), z = OZELLIK[a[1]], d = a.slice(2).join(' ');
        if (!v) return 0;
        if (!z) return yanlis('"' + a[1] + '" diye bir NPC özelliği yok. Olanlardan birkaçı: ' + Object.keys(OZELLIK).slice(0, 12).join(', '));
        if (z[1] === 1 && isNaN(Number(d))) return yanlis('"' + a[1] + '" özelliği "' + d + '" değerini almadı.');
        v._.hal[z[0]] = z[1] === 1 ? Number(d) : z[1] === 2 ? d : d === 'true' || d === '1';
        if (z[0] === 'enCokCan') { var oran = v._.can / v._.enCok; v._.enCok = Number(d); v._.can = Math.max(1, v._.enCok * oran); }
        this.halDegisti(v); return 1;
      }
    },
    despawn: {
      en: 1, kullanim: '<hedef>', yap: function (a, kim, yanlis) {
        var l = this.sec(a[0], kim).filter(function (v) { return v._.hal; }), o = this.o;
        if (!l.length) return yanlis('"' + a[0] + '" ile hiç NPC bulunamadı.');
        l.forEach(function (v) { o.sil(v); }); return 1;
      }
    }
  };
  Sistem.TAMAMLA['<npc>'] = 'npcs';

  // ---- Dünya ve olay ----

  A.Dunya.spawnNpc = function (id, durum, x, y, z, yaw) {
    if (typeof durum === 'number') { yaw = z; z = y; y = x; x = durum; durum = 'default'; }
    var s = this._.o.sistem, n = s && (s.k.npcs || {})[id];
    if (!n || !n.durumlar[durum]) { this._.o.yay({ t: 'uyari', yazi: 'spawnNpc null döndürdü: "' + id + '" NPC\'si ya da "' + durum + '" durumu panelde yok' }); return null; }
    return s.npcDogur({ npc: id, durum: durum, hal: n.durumlar[durum], x: sayi(x, 'spawnNpc'), y: sayi(y, 'spawnNpc'), z: sayi(z, 'spawnNpc'), yaw: yaw === undefined ? 0 : yaw });
  };
  return Sistem;
});
