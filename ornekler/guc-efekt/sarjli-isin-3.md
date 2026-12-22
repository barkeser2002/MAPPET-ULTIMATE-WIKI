# Örnek: Şarjlı ışın

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sarjli-isin-2.md) · [sonraki](sarjli-isin-4.md)

```javascript
function ates(c, p, guc)
{
    var w = p.getWorld(), yon = p.getLook(), bas = ileri(goz(p), yon, 1.2);
    var uc = ileri(bas, yon, AYAR.menzil), son = engel(w, goz(p), uc) || uc;
    var hasar = AYAR.enAzHasar + (AYAR.enCokHasar - AYAR.enAzHasar) * guc;
    var kalin = AYAR.kalinlik * guc, liste = yoldakiler(w, bas, son, kalin + 0.3, p);

    for (var i = 0; i < liste.length; i++)
    {
        liste[i].damageAs(p, hasar);
        savur(liste[i], bas, 0.4 + guc, 0.3);
    }

    ses(w, "entity.lightning.thunder", bas, 1, 1.8 - guc);
    fx(w, "largeexplode", son, 2 + Math.round(guc * 4), 0.6, 0);
    p.addMotion(-yon.x * guc * 0.8, 0.1, -yon.z * guc * 0.8);

    isinCiz(c, bas, son, kalin, 0);
}

// Işın 8 tick boyunca incelerek söner
function isinCiz(c, a, b, kalin, tick)
{
    var w = c.getWorld(), r = kalin * (1 - tick / 8), uz = uzaklik(a, b);
    var yan = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)) || 1;
    var nx = -(b.z - a.z) / yan, nz = (b.x - a.x) / yan;

    cizgi(w, IC, a, b, 0.5);

    for (var d = 0; d < uz; d += 0.6)
    {
        var m = ileri(a, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, d / uz), t = d * 1.3 + tick;

        toz(w, { x: m.x + nx * Math.cos(t) * r, y: m.y + Math.sin(t) * r, z: m.z + nz * Math.cos(t) * r }, DIS);
    }

    if (tick < 6) c.scheduleScript(1, function (ctx) { isinCiz(ctx, a, b, kalin, tick + 2); });
}

function kure(w, m, r, adet)
{
    for (var i = 0; i < adet; i++)
    {
        var y = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - y * y);

        toz(w, { x: m.x + Math.cos(a) * s * r, y: m.y + y * r, z: m.z + Math.sin(a) * s * r }, i % 3 ? DIS : IC);
    }
}
```
