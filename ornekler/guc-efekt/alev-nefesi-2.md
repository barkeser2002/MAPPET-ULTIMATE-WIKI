# Örnek: Alev nefesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](alev-nefesi.md) · [sonraki](alev-nefesi-3.md)

```javascript
function pusk(c, ad, buz, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure || (tick > 5 && p.isSneaking())) return;

    var w = p.getWorld(), yon = p.getLook(), g = goz(p);
    var agiz = ileri({ x: g.x, y: g.y - 0.2, z: g.z }, yon, 0.6);

    for (var i = 0; i < 8; i++) alev(w, agiz, yon, buz);

    if (tick % 10 === 0) yak(w, p, g, yon, buz);
    if (tick % 6 === 0) ses(w, buz ? "entity.snowman.shoot" : "entity.blaze.shoot", agiz, 0.7, 0.7);

    c.scheduleScript(1, function (ctx) { pusk(ctx, ad, buz, tick + 2); });
}

// adet 0 verilince üç yayılım değeri yön, hız ise o yöndeki hız olur
function alev(w, m, yon, buz)
{
    var s = Math.tan(AYAR.aci * Math.PI / 180) * 1.6;
    var x = yon.x + (Math.random() - 0.5) * s;
    var y = yon.y + (Math.random() - 0.5) * s;
    var z = yon.z + (Math.random() - 0.5) * s;
    var tur = mappet.getParticleType(buz ? "cloud" : "flame");

    w.spawnParticles(tur, true, m.x, m.y, m.z, 0, x, y, z, 0.35 + Math.random() * 0.15);
}

function yak(w, p, g, yon, buz)
{
    var liste = canlilar(w, g, AYAR.menzil, p);

    for (var i = 0; i < liste.length; i++)
    {
        var e = liste[i], m = govde(e);

        if (!konide(g, yon, m) || engel(w, g, m)) continue;       // koninin dışında ya da duvarın arkasında

        e.damageAs(p, AYAR.hasar);

        if (buz) e.applyPotion(mappet.getPotion("slowness"), 60, 3, true);
        else e.setBurning(3);
    }
}

function konide(g, yon, m)
{
    var uz = uzaklik(m, g);

    if (uz < 1.2) return true;

    var kos = ((m.x - g.x) * yon.x + (m.y - g.y) * yon.y + (m.z - g.z) * yon.z) / uz;

    return kos > Math.cos(AYAR.aci * Math.PI / 180);
}
```
