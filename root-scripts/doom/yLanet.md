# doom.js — yLanet() (satır 3146)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yLanet(c, p, r, y, asagi)
{
    if (!asagi || !hazir(p, r, y)) return;

    var w = p.getWorld();
    var h = bakilan(p, r, CFG.menzil);
    var m = null;

    if (h) m = konum(h);
    else
    {
        var bt = blokIz(w, gozKonum(p), bakis(p), CFG.menzil);

        if (bt) m = nokta(bt.nokta.x, bt.nokta.y + 0.05, bt.nokta.z);
    }

    if (!m)
    {
        bildir(p, "\u00a77Lanet icin bir hedefe ya da zemine bak");

        return;
    }

    // Zemine indir
    for (var i = 0; i < 16; i++)
    {
        if (dolu(w, m.x, m.y - 0.3, m.z)) break;

        m.y -= 0.5;
    }

    harca(r, y.tur, y.bedel);
    bekle(r, y);
    r.lanetler.push({ x: m.x, y: m.y + 0.15, z: m.z, t0: r.t, bitis: r.t + CFG.lanetSure });

    ses(w, "entity.evocation_illager.prepare_attack", m, 1.0, 0.7);
    ses(w, "entity.elder_guardian.curse", m, 0.5, 1.2);
}
```
