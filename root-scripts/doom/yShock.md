# doom.js — yShock() (satır 4051)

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
    efekt(w, "shock", el);

    try { p.swingArm(0); } catch (err) {}

    if (!ilk)
    {
        // Hedef yok: baktigin noktaya bosa carpar
        var g = gozKonum(p), l = bakis(p);
        var bt = blokIz(w, g, l, 24);

        var bos = bt ? bt.nokta : nokta(g.x + l.x * 24, g.y + l.y * 24, g.z + l.z * 24);

        simsek(w, el, bos, RENK.mavi);
        fxSok(w, el, bos, true);
        return;
    }

    var vurulan = [ilk];
    var kaynak = el, hedef = ilk, hasar = CFG.sokHasar;

    for (var i = 0; i <= CFG.sokSekme && hedef; i++)
    {
        var q = govde(hedef);

        simsek(w, kaynak, q, i === 0 ? RENK.mavi : RENK.turkuaz);
        fxSok(w, kaynak, q, i === 0);
        vur(p, r, hedef, hasar);
        iksirVer(hedef, "slowness", 30, 2);

        if (i < 3) efekt(w, "shock", q, 0.6, 1.2 + i * 0.15);

        kaynak = q;
        hasar *= CFG.sokAzalma;
        hedef = enYakin(p, r, w, q, CFG.sokSekmeMenzil, vurulan);

        if (hedef) vurulan.push(hedef);
    }

    r.sonHedef = ilk;
}
```
