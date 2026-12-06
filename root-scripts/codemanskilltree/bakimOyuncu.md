# codemanskilltree.js — bakimOyuncu() (satır 626)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakimOyuncu(c, p, zorla) {
    var hp = 0;
    try { hp = Number(p.getHp()); } catch (e) {}
    if (!(hp > 0)) return;  // olu / olum ekranindaki oyuncuya dokunma

    var s = istatistik(veriOku(p));
    canAyarla(p, s.can);
    modAyarla(p, "generic.attackDamage", s.kuv * CFG.kuvvetHasar);
    modAyarla(p, "generic.movementSpeed", s.hiz * CFG.hizSeviyeBonus);
    try { var mx = Number(p.getMaxHp()); if (hp > mx) p.setHp(mx); } catch (e2) {}

    var ck = onbellekOku(p), t = simdi(), degisti = false;
    if (!ck.i) ck.i = {};
    for (var i = 0; i < IKSIRLER.length; i++) {
        var ad = IKSIRLER[i][0], lv = s[IKSIRLER[i][1]];
        var eski = ck.i[ad] || { l: 0, t: 0 };
        if (lv <= 0) {
            if (eski.l > 0) { iksirSil(p, ad); ck.i[ad] = { l: 0, t: 0 }; degisti = true; }
            continue;
        }
        var var_ = iksirVar(p, ad);
        if (zorla || eski.l !== lv || !var_ || t - eski.t > CFG.efektYenile) {
            if (var_ && eski.l !== lv) iksirSil(p, ad);
            iksirVer(p, ad, lv);
            ck.i[ad] = { l: lv, t: t };
            degisti = true;
        }
    }
    if (degisti) onbellekYaz(p, ck);
}
```
