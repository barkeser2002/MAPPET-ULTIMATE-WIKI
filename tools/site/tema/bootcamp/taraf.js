/* Mappet Bootcamp: fraksiyonlar (taraflar) ve oyuncunun itibarı.

   factions: { koylu: { baslik, gorunur, renk, puan: 500, oteki, oyuncu, iliski: { haydut: "aggressive" },
                        esik: [{ puan: 100, tutum: "aggressive", baslik, renk }, ...] } }
   Tutumlar: aggressive (Saldırgan), passive (Pasif), friendly (Dost).

   Puan oyuncunun defterindedir: factions.koylu. Kurallar Mappet'in Faction, FactionRelation ve EntityNpc sınıflarındaki gibidir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./gorev.js'), require('./taklit.js'));
  else kur(kok.Sistem, kok.Taklit);
})(typeof self !== 'undefined' ? self : this, function (Sistem, T) {
  'use strict';

  var P = Sistem.prototype, A = T.arac;

  P.tarafKaydi = function (id) { return (this.k.factions || {})[id] || null; };
  P.tarafVar = function (p, id) { return p._.defter._.d['factions.' + id] !== undefined; };
  P.tarafPuani = function (p, id) { return Math.trunc(p._.defter.getNumber('factions.' + id)); };

  /** Puanın düştüğü eşik: puandan büyük ilk eşik; hepsini geçtiyse sonuncusu. */
  function esik(f, puan) {
    var l = f.esik.slice().sort(function (a, b) { return a.puan - b.puan; });
    return l.filter(function (e) { return puan < e.puan; })[0] || l[l.length - 1] || null;
  }
  P.tarafEsigi = function (id, puan) { var f = this.tarafKaydi(id); return f && esik(f, puan); };

  /** Fraksiyonun oyuncuya tutumu. Puanı varsa eşikler, yoksa oyuncunun başka fraksiyonlardaki yeri, o da yoksa varsayılan tutum. */
  P.taraf = function (p, id) {
    var f = this.tarafKaydi(id), e, a;
    if (!f) return 'passive';
    if (this.tarafVar(p, id)) { e = esik(f, this.tarafPuani(p, id)); return e ? e.tutum : 'passive'; }
    for (a in f.iliski) if (this.tarafVar(p, a)) return f.iliski[a];
    return f.oyuncu;
  };
  /** Fraksiyonun bir varlığa tutumu: NPC'nin fraksiyonu, oyuncunun puanı, ötekilerde varsayılan tutum. */
  P.tarafTutumu = function (id, v) {
    var f = this.tarafKaydi(id), o;
    if (!f) return 'passive';
    if (v.isPlayer()) return this.taraf(v, id);
    if (v._.hal) { o = v._.hal.fraksiyon; return o === id ? 'friendly' : f.iliski[o] || f.oteki; }
    return f.oteki;
  };

  /** Puan ekler. Hiç puanı yoksa fraksiyonun varsayılan puanından başlar. */
  P.tarafEkle = function (p, id, n) {
    var f = this.tarafKaydi(id), d = p._.defter;
    if (this.tarafVar(p, id)) d.add('factions.' + id, n); else d.setNumber('factions.' + id, f.puan + n);
  };

  /** Günlükte görünenler: oyuncunun puanı olan ve "Görünür" koşulu tutan fraksiyonlar. */
  P.tarafKartlari = function (p) {
    var self = this, b = this.baglam(p);
    return Object.keys(this.k.factions || {}).filter(function (id) { return self.tarafVar(p, id) && self.kosulTutar(self.tarafKaydi(id).gorunur, b, true); }).map(function (id) {
      var f = self.tarafKaydi(id), n = self.tarafPuani(p, id), l = f.esik.slice().sort(function (a, b) { return a.puan - b.puan; });
      return { id: id, baslik: f.baslik, renk: f.renk, puan: n, esik: l, yer: l.indexOf(esik(f, n)) };
    });
  };

  // ---- Komut ve script ----

  function komut(en, kullanim, is) {
    return {
      en: en, kullanim: kullanim, yap: function (a, kim, yanlis) {
        var h = this.hedefBul(a[0], kim), n = Number(a[2]);
        if (!h || !h.ozne) return yanlis('"' + a[0] + '" oyuncusu bulunamadı');
        if (a[1] && !this.tarafKaydi(a[1])) return yanlis('Fraksiyon veritabanında "' + a[1] + '" kimlikli fraksiyon bulunamadı!');
        if (en > 2 && !/^-?\d+$/.test(a[2])) return yanlis('"' + a[2] + '" geçerli bir tam sayı değil');
        is.call(this, h.ozne, a[1], n, a[0]); return 1;
      }
    };
  }
  Sistem.KOMUT.faction = {
    add: komut(3, '<hedef> <fraksiyon> <sayı>', function (p, id, n) { var once = this.tarafPuani(p, id); this.tarafEkle(p, id, n); this.bildir('§7' + id + '§f kimlikli fraksiyon puanı §7' + once + '§r iken §7' + this.tarafPuani(p, id) + '§r oldu.'); }),
    set: komut(3, '<hedef> <fraksiyon> <sayı>', function (p, id, n) { p._.defter.setNumber('factions.' + id, n); this.bildir('§7' + id + '§f kimlikli fraksiyon puanı §7' + n + '§r olarak ayarlandı.'); }),
    clear: komut(1, '<hedef> [fraksiyon]', function (p, id, n, kim) {
      if (id) { p._.defter.reset('factions.' + id); this.bildir('§7' + id + '§f kimlikli fraksiyon puanı kaldırıldı.'); return; }
      Object.keys(p._.defter._.d).forEach(function (k) { if (/^factions\./.test(k)) p._.defter.reset(k); });
      this.bildir('Tüm fraksiyon puanları §7' + kim + '§f için kaldırıldı.');
    })
  };
  Sistem.TAMAMLA['<fraksiyon>'] = Sistem.TAMAMLA['[fraksiyon]'] = 'factions';
  A.Oyuncu.getFactions = function () { return new A.JavaListe(Object.keys(this._.defter._.d).filter(function (k) { return /^factions\./.test(k); }).map(function (k) { return k.slice(9); })); };
  return Sistem;
});
