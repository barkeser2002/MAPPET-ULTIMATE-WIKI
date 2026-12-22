/* Mappet Bootcamp: ifadeler ve koşullar.

   İfade kuralları McLib'in MathBuilder'ı ile denenerek yazıldı: && ile || aynı
   önceliktedir ve soldan sağa işler, tanınmayan bir ad bütün ifadeyi 0 yapar.

   Koşul ("denetçi"): { kip: "kosul", bloklar: [...], ifade: "" } ya da kip: "ifade".
   Blok: { tur: "state", id: "puan", kiyas: ">=", deger: 10, hedef: "global", degil: false, veya: false }

   Hem Web Worker'da (self.Kosul) hem Node'da (module.exports) çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur();
  else kok.Kosul = kur();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---- Ayrıştırma ----

  function Bozuk(neden) { this.neden = neden; }

  function parcala(metin) {
    var re = /\s*(?:(\d+(?:\.\d+)?|\.\d+)|"([^"]*)"|([A-Za-z_][\w.]*)|(&&|\|\||<=|>=|==|!=|[-+*\/%^<>!?:(),]))/g, l = [], son = 0, m;
    metin = String(metin).replace(/\s+$/, '');
    while (son < metin.length) {
      re.lastIndex = son; m = re.exec(metin);
      if (!m || m.index !== son) throw new Bozuk('"' + metin.slice(son).trim().charAt(0) + '" burada anlaşılmadı' + (metin.slice(son).trim().charAt(0) === "'" ? '; ifadelerde yalnız çift tırnak kullanılır' : ''));
      son = re.lastIndex;
      l.push(m[1] !== undefined ? { s: Number(m[1]) } : m[2] !== undefined ? { y: m[2] } : m[3] !== undefined ? { ad: m[3] } : { i: m[4] });
    }
    return l;
  }

  var ONCE = [['&&', '||'], ['<', '<=', '>', '>=', '==', '!='], ['+', '-'], ['*', '/', '%'], ['^']];

  /** İfadeyi ağaca çevirir; bozuksa { neden } atar. */
  function agac(metin) {
    var l = parcala(metin), n = 0;
    function bak(i) { return n < l.length && l[n].i === i; }
    function iste(i) { if (!bak(i)) throw new Bozuk(n < l.length ? '"' + i + '" bekleniyordu' : i === ')' ? 'Kapanmayan bir parantez var' : 'İfade yarım kalmış'); n++; }
    function uclu() {
      var k = kat(0), a, b;
      if (!bak('?')) return k;
      n++; a = uclu(); iste(':'); b = uclu();
      return { t: '?', k: k, a: a, b: b };
    }
    function kat(i) {
      if (i === ONCE.length) return tek();
      var sol = kat(i + 1);
      while (n < l.length && ONCE[i].indexOf(l[n].i) >= 0) { var is = l[n++].i; sol = { t: 'ikili', i: is, a: sol, b: kat(i + 1) }; }
      return sol;
    }
    function tek() {
      var p = l[n];
      if (!p) throw new Bozuk('İfade yarım kalmış');
      n++;
      if (p.i === '!' || p.i === '-') return { t: p.i, a: tek() };
      if (p.i === '(') { var ic = uclu(); iste(')'); return ic; }
      if (p.s !== undefined) return { t: 'sayi', v: p.s };
      if (p.y !== undefined) return { t: 'yazi', v: p.y };
      if (p.ad) {
        if (!bak('(')) return { t: 'ad', ad: p.ad };
        n++; var arg = [];
        if (!bak(')')) { arg.push(uclu()); while (bak(',')) { n++; arg.push(uclu()); } }
        iste(')');
        var f = ISLEV[p.ad];
        if (!f) throw new Bozuk('"' + p.ad + '" diye bir fonksiyon yok');
        if (arg.length < f.en) throw new Bozuk(p.ad + ' en az ' + f.en + ' bilgi ister: ' + f.kullanim);
        return { t: 'cagri', ad: p.ad, arg: arg };
      }
      throw new Bozuk('"' + p.i + '" burada anlaşılmadı');
    }
    if (!l.length) throw new Bozuk('İfade boş');
    var s = uclu();
    if (n < l.length) throw new Bozuk('Fazladan yazı var: ' + (l[n].i || l[n].ad || l[n].s || '"' + l[n].y + '"'));
    return s;
  }

  // ---- Hesaplama ----

  function say(v) { return typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v)) ? Number(v) : v === true ? 1 : 0; }
  /** Bir ifadenin sonucu "evet" sayılır mı? */
  function dogru(v) { return typeof v === 'string' ? v.trim() !== '' && v.trim().toLowerCase() !== 'false' && v.trim() !== '0' : !!v; }

  function hesap(d, c) {
    var a, b;
    switch (d.t) {
      case 'sayi': case 'yazi': return d.v;
      case 'ad':
        if (d.ad === 'PI') return Math.PI; if (d.ad === 'E') return Math.E; if (d.ad === 'true') return 1; if (d.ad === 'false') return 0;
        if (c.deger && Object.prototype.hasOwnProperty.call(c.deger, d.ad)) return c.deger[d.ad];
        // subject ve object: özne ile nesnenin UUID yazısı. state("altin", subject) böyle çalışır.
        if (d.ad === 'subject' || d.ad === 'object') { a = d.ad === 'subject' ? c.ozne : c.nesne; return a ? a._.uuid : ''; }
        throw new Bozuk('"' + d.ad + '" bilinmiyor. Yazıysa çift tırnak içine al: "' + d.ad + '"');
      case '!': return dogru(hesap(d.a, c)) ? 0 : 1;
      case '-': return -say(hesap(d.a, c));
      case '?': return dogru(hesap(d.k, c)) ? hesap(d.a, c) : hesap(d.b, c);
      case 'cagri': return ISLEV[d.ad].f(d.arg.map(function (x) { return hesap(x, c); }), c);
    }
    a = hesap(d.a, c);
    if (d.i === '&&') return dogru(a) && dogru(hesap(d.b, c)) ? 1 : 0;
    if (d.i === '||') return dogru(a) || dogru(hesap(d.b, c)) ? 1 : 0;
    b = hesap(d.b, c);
    if (d.i === '==' || d.i === '!=') { var esit = typeof a === 'string' && typeof b === 'string' ? a === b : Math.abs(say(a) - say(b)) < 1e-9; return esit === (d.i === '==') ? 1 : 0; }
    a = say(a); b = say(b);
    switch (d.i) {
      case '<': return a < b ? 1 : 0; case '<=': return a <= b ? 1 : 0; case '>': return a > b ? 1 : 0; case '>=': return a >= b ? 1 : 0;
      case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return b ? a / b : 0; case '%': return b ? a % b : 0;
      default: return Math.pow(a, b);
    }
  }

  // Hazır fonksiyonlar. c: { s: Sistem, ozne, nesne, deger }
  function kisi(c, secici) { var h = c.s.hedefBul(String(secici), null); return h && h.ozne && h.ozne.isPlayer() ? h.ozne : null; }
  function gun(c) { return ((c.s.o.zaman % 24000) + 24000) % 24000; }
  function elde(e, id) { return !!e && !e.isEmpty() && 'minecraft:' + e._.id === id; }
  function envanter(f) {
    return function (a, c) {
      var p = a.length > 1 ? kisi(c, a[1]) : c.ozne && c.ozne.isPlayer() ? c.ozne : null;
      return p && f(p, String(a[0])) ? 1 : 0;
    };
  }
  function tarafla(f) { return function (a, c) { var p = kisi(c, a[1]); return p ? Number(f(c.s, String(a[0]), p)) || 0 : 0; }; }
  var ISLEV = {
    state: { en: 1, kullanim: 'state("ad") ya da state("ad", "oyuncu")', f: function (a, c) { var h = a.length > 1 ? c.s.hedefBul(String(a[1]), null) : { defter: c.s.o.defter }, v = h && h.defter ? h.defter._.d[a[0]] : undefined; return v === undefined ? 0 : v; } },
    world_is_day: { en: 0, kullanim: 'world_is_day()', f: function (a, c) { return gun(c) < 12000 ? 1 : 0; } },
    world_is_night: { en: 0, kullanim: 'world_is_night()', f: function (a, c) { return gun(c) > 12000 ? 1 : 0; } },
    world_time: { en: 0, kullanim: 'world_time()', f: function (a, c) { return c.s.o.zaman; } },
    world_total_time: { en: 0, kullanim: 'world_total_time()', f: function (a, c) { return 240000 + c.s.o.tick; } },
    inv_holds: { en: 1, kullanim: 'inv_holds("minecraft:torch")', f: envanter(function (p, id) { return elde(p.getMainItem(), id); }) },
    inv_has: { en: 1, kullanim: 'inv_has("minecraft:torch")', f: envanter(function (p, id) { return p._.env._.y.slice(0, 36).some(function (e) { return elde(e, id); }); }) },
    inv_armor: { en: 1, kullanim: 'inv_armor("minecraft:iron_helmet")', f: envanter(function (p, id) { return p._.env._.y.slice(36, 40).some(function (e) { return elde(e, id); }); }) },
    player_is_alive: { en: 1, kullanim: 'player_is_alive("@p")', f: function (a, c) { var p = kisi(c, a[0]); return p && p._.can > 0 ? 1 : 0; } },
    entity: { en: 2, kullanim: 'entity("hp", "@p")', f: function (a, c) { var p = kisi(c, a[1]); return p ? ozellik(p, String(a[0])) : 0; } },
    quest_present: { en: 2, kullanim: 'quest_present("gorev", "@p")', f: tarafla(function (s, id, p) { return s.gorevVar && s.gorevVar(p, id); }) },
    quest_completed: { en: 2, kullanim: 'quest_completed("gorev", "@p")', f: tarafla(function (s, id, p) { return s.gorevBitti && s.gorevBitti(p, id); }) },
    dialogue_read: { en: 2, kullanim: 'dialogue_read("konusma", "@p")', f: tarafla(function (s, id, p) { return s.okundu && s.okundu(p, id); }) },
    faction_score: { en: 2, kullanim: 'faction_score("koylu", "@p")', f: tarafla(function (s, id, p) { return s.tarafPuani ? s.tarafPuani(p, id) : 0; }) },
    faction_has: { en: 2, kullanim: 'faction_has("koylu", "@p")', f: tarafla(function (s, id, p) { return s.taraf && s.tarafVar(p, id); }) },
    faction_friendly: { en: 2, kullanim: 'faction_friendly("koylu", "@p")', f: tarafla(function (s, id, p) { return s.taraf && s.taraf(p, id) === 'friendly'; }) },
    faction_neutral: { en: 2, kullanim: 'faction_neutral("koylu", "@p")', f: tarafla(function (s, id, p) { return s.taraf && s.taraf(p, id) === 'passive'; }) },
    faction_hostile: { en: 2, kullanim: 'faction_hostile("koylu", "@p")', f: tarafla(function (s, id, p) { return s.taraf && s.taraf(p, id) === 'aggressive'; }) },
    min: { en: 2, kullanim: 'min(a, b)', f: function (a) { return Math.min(say(a[0]), say(a[1])); } }, max: { en: 2, kullanim: 'max(a, b)', f: function (a) { return Math.max(say(a[0]), say(a[1])); } },
    clamp: { en: 3, kullanim: 'clamp(x, en az, en çok)', f: function (a) { return Math.max(say(a[1]), Math.min(say(a[2]), say(a[0]))); } },
    floor: { en: 1, kullanim: 'floor(x)', f: function (a) { return Math.floor(say(a[0])); } }, ceil: { en: 1, kullanim: 'ceil(x)', f: function (a) { return Math.ceil(say(a[0])); } }, round: { en: 1, kullanim: 'round(x)', f: function (a) { return Math.round(say(a[0])); } },
    abs: { en: 1, kullanim: 'abs(x)', f: function (a) { return Math.abs(say(a[0])); } }, sqrt: { en: 1, kullanim: 'sqrt(x)', f: function (a) { return Math.sqrt(say(a[0])); } },
    random: { en: 0, kullanim: 'random(en az, en çok)', f: function (a, c) { var r = c.s.o.rastgele(); return a.length > 1 ? say(a[0]) + r * (say(a[1]) - say(a[0])) : a.length ? r * say(a[0]) : r; } }
  };

  var OZELLIK = ['hp', 'hunger', 'xp_level', 'xp', 'armor', 'sneaking', 'sprinting', 'on_ground', 'yaw', 'pitch', 'ticks'];
  function ozellik(v, ad) {
    var h = v._, oy = v.isPlayer();
    switch (ad) {
      case 'hp': return h.can; case 'hunger': return oy ? h.aclik : 0; case 'xp_level': return oy ? h.seviye : 0; case 'xp': return oy ? h.xp : 0;
      case 'sneaking': return h.egil ? 1 : 0; case 'sprinting': return h.kos ? 1 : 0; case 'on_ground': return v.isOnGround() ? 1 : 0; case 'yaw': return h.yaw; case 'pitch': return h.pitch; case 'ticks': return v.getTicks();
    }
    return 0;
  }

  /** { deger } ya da { deger: 0, neden } (Mappet bozuk ifadeyi 0 sayar, nedenini yalnız sunucu konsoluna yazar). */
  function ifade(metin, c) {
    try { return { deger: hesap(agac(metin), c) }; } catch (e) { if (!(e instanceof Bozuk)) throw e; return { deger: 0, neden: e.neden }; }
  }

  // ---- Koşul blokları ----

  function kiyasla(b, v) {
    var n = say(v), d = Number(b.deger) || 0;
    switch (b.kiyas || '==') {
      case '<': return n < d; case '<=': return n <= d; case '>=': return n >= d; case '>': return n > d;
      case 'dogru': return dogru(n); case 'yanlis': return !dogru(n);
      case 'metin': return yazi(v) === String(b.metin || ''); case 'icerir': return yazi(v).indexOf(String(b.metin || '')) >= 0;
      default: return Math.abs(n - d) < 1e-9;
    }
  }
  function yazi(v) { return typeof v === 'number' && v % 1 === 0 ? v.toFixed(1) : String(v === undefined ? '0.0' : v); }

  var BLOK = {
    state: function (b, c) { var d = c.s.defter(b.hedef || 'global', c); return !!d && kiyasla(b, d._.d[b.id]); },
    item: function (b, c) {
      var p = c.s.varlik(b.hedef || 'subject', c), e = b.esya || {}, n = 0;
      if (!p || !p.isPlayer() || !e.id) return false;
      if ((b.yer || 'held') === 'held') { var el = p.getMainItem(); return !el.isEmpty() && el._.id === e.id; }
      p._.env._.y.slice(b.yer === 'equipment' ? 36 : 0, b.yer === 'equipment' ? 40 : 36).forEach(function (x) { if (x && x._.id === e.id) n += x._.n; });
      return n >= (e.n || 1);
    },
    world_time: function (b, c) { var z = gun(c); return b.zaman === 'night' ? z >= 12000 : b.zaman === 'range' ? z >= (Number(b.en) || 0) && z <= (b.cok === undefined ? 24000 : Number(b.cok)) : z < 12000; },
    entity: function (b, c) { var v = c.s.varlik(b.hedef || 'subject', c); return !!v && kiyasla(b, ozellik(v, b.id)); },
    quest: function (b, c) {
      var p = c.s.varlik(b.hedef || 'subject', c), s = c.s;
      if (!p || !p.isPlayer() || !s.gorevVar) return false;
      return b.durum === 'absent' ? !s.gorevVar(p, b.id) && !s.gorevBitti(p, b.id) : b.durum === 'present' ? s.gorevVar(p, b.id) : s.gorevBitti(p, b.id);
    },
    dialogue: function (b, c) { var p = c.s.varlik(b.hedef || 'subject', c); return !!p && p.isPlayer() && !!c.s.okundu && c.s.okundu(p, b.id, b.isaret); },
    faction: function (b, c) {
      var p = c.s.varlik(b.hedef || 'subject', c);
      if (!p || !c.s.taraf) return false;
      return (b.durum || 'score') === 'score' ? c.s.tarafVar(p, b.id) && kiyasla(b, c.s.tarafPuani(p, b.id)) : c.s.taraf(p, b.id) === b.durum;
    },
    morph: function (b, c) {
      var v = c.s.varlik(b.hedef || 'player', c), m = v && v._.morph || '';
      if (!m || !b.morph) return !m && !b.morph;
      return b.yalnizAd ? adi(m) === adi(b.morph) : m === b.morph;
    },
    condition: function (b, c) { return bloklar(b.bloklar, c, false); },
    expression: function (b, c) { return dogru(ifade(b.ifade || '', c).deger); }
  };
  function adi(m) { return (/Name:"([^"]*)"/.exec(m) || [])[1]; }

  /** Soldan sağa: her blok kendinden öncekilerin sonucuna "ve" ya da "veya" ile eklenir. */
  function bloklar(l, c, bos) {
    if (!l || !l.length) return bos;
    return l.reduce(function (s, b, i) {
      var v = !!(BLOK[b.tur] && BLOK[b.tur](b, c)) !== !!b.degil;
      return !i ? v : b.veya ? s || v : s && v;
    }, false);
  }
  function bosMu(k) { return !k || (k.kip === 'ifade' ? !String(k.ifade || '').length : !(k.bloklar || []).length); }

  /** Bir koşul alanı tutuyor mu? bos: alan boşken sayılan cevap. */
  function tutar(k, c, bos) {
    if (bosMu(k)) return !!bos;
    return k.kip === 'ifade' ? dogru(ifade(k.ifade, c).deger) : bloklar(k.bloklar, c, !!bos);
  }

  return { ifade: ifade, dogru: dogru, tutar: tutar, bosMu: bosMu, OZELLIK: OZELLIK, ISLEV: ISLEV, morphAdi: adi };
});
