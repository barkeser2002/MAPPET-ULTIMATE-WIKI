# doom.js — boltAdim() (satır 5050)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function boltAdim(c, p, r, w)
{
    if (!r.bolt || r.t < r.boltT) return;

    var y = yetBul("bolt");

    if (!yeter(r, y.tur, y.bedel))
    {
        r.bolt = false;
        bekle(r, y, 20);
        bildir(p, "\u00a7cMagic bitti");

        return;
    }

    r.boltT = r.t + CFG.boltAralik;
    r.boltEl = -r.boltEl;
    harca(r, y.tur, y.bedel);

    var bas = elKonum(p, r.boltEl);
    var l = bakis(p), s = sagVek(l);
    var iz = izSur(p, r, w, bas, nisanYon(p, r, w, bas), CFG.menzil, false, 0.35);

    // Elin onunde buyu halkasi + mermi izi
    cember(w, RENK.acik, bas, s, ustVek(l, s), 0.28, 8, r.t * 0.3);

    for (var i = 0; i < iz.parcalar.length; i++) cizgi(w, RENK.yesil, iz.parcalar[i][0], iz.parcalar[i][1], 0.8, 24);

    if (iz.vurulan.length > 0) vur(p, r, iz.vurulan[0], CFG.boltHasar, true);

    if (iz.neden !== "menzil")
    {
        kure(w, RENK.acik, iz.son, 0.35, 6);
        par(w, "magicCrit", iz.son.x, iz.son.y, iz.son.z, 5, 0.15, 0.15, 0.15, 0.1);
    }

    fxBolt(w, bas, iz.son, iz.neden !== "menzil");
    efekt(w, "bolt", bas, 0.6, 0.9 + rnd(0, 0.3));
}
```
