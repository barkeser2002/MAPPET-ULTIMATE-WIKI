# doom.js — yShock() (satır 1938)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yShock(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var el = elKonum(p, 1);
    var ilk = bakilan(p, r, 24);

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    ses(w, "entity.lightning.impact", el, 0.7, 1.7);

    try { p.swingArm(0); } catch (err) {}

    if (!ilk)
    {
        // Hedef yok: baktigin noktaya bosa carpar
        var g = gozKonum(p), l = bakis(p);
        var bt = blokIz(w, g, l, 24);

        simsek(w, el, bt ? bt.nokta : nokta(g.x + l.x * 24, g.y + l.y * 24, g.z + l.z * 24), RENK.mavi);

        return;
    }

    var vurulan = [ilk];
    var kaynak = el, hedef = ilk, hasar = CFG.sokHasar;

    for (var i = 0; i <= CFG.sokSekme && hedef; i++)
    {
        var q = govde(hedef);

        simsek(w, kaynak, q, i === 0 ? RENK.mavi : RENK.turkuaz);
        vur(p, r, hedef, hasar);
        iksirVer(hedef, "slowness", 30, 2);

        if (i < 3) ses(w, "entity.lightning.impact", q, 0.5, 1.9);

        kaynak = q;
        hasar *= CFG.sokAzalma;
        hedef = enYakin(p, r, w, q, CFG.sokSekmeMenzil, vurulan);

        if (hedef) vurulan.push(hedef);
    }

    r.sonHedef = ilk;
}
```
