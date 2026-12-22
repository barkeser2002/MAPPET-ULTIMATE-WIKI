# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](yorunge-bicaklari-2.md) · [sonraki](yorunge-bicaklari-4.md)

```javascript
function kes(w, p, m, set, tick)
{
    var liste = canlilar(w, m, AYAR.yaricap + 0.8, p);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], pos = e.getPosition(), kimlik = String(e.getUniqueId());
        var dx = pos.x - m.x, dz = pos.z - m.z;

        if (Math.sqrt(dx * dx + dz * dz) < AYAR.yaricap - 1.2) continue;       // içeride, bıçak değmez
        if (tick < (set.bagisik[kimlik] || 0)) continue;                       // az önce kesildi
        if (!bicakVar(Math.atan2(dz, dx), set.kalan, tick)) continue;

        set.bagisik[kimlik] = tick + 10;
        e.damageAs(p, AYAR.temas);
        savur(e, m, 0.35, 0.15);
        fx(w, "crit", govde(e), 8, 0.2, 0.2);
        ses(w, "entity.player.attack.sweep", pos, 0.6, 1.5);
    }
}

// Verilen açının 0.5 radyan yakınında bıçak var mı
function bicakVar(aci, adet, tick)
{
    var dilim = Math.PI * 2 / adet;
    var fark = (aci - tick * AYAR.donus) % dilim;

    if (fark < 0) fark += dilim;

    return Math.min(fark, dilim - fark) < 0.5;
}

function firlat(c, p, ad, set)
{
    var simdi = Date.now();

    if (simdi - set.sonAtis < 250) return;

    set.sonAtis = simdi;
    set.kalan--;

    var yon = p.getLook();

    p.swingArm();
    ses(p.getWorld(), "entity.arrow.shoot", goz(p), 1, 1.4);
    p.sendActionBar("§bKalan bıçak: §f" + set.kalan);

    uc(c, ad, ileri(goz(p), yon, 1), { x: yon.x, y: yon.y, z: yon.z }, 0);
}
```
