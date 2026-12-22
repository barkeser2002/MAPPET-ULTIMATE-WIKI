# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](element-asasi-3.md) · [sonraki](element-asasi-5.md)

```javascript
function atesUc(c, ad, m, hiz, el, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), son = ileri(m, hiz, 1), duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.5, p)[0];

    cizgi(w, el.renk, m, son, 0.25);
    fx(w, "flame", son, 6, 0.12, 0.01);

    if (!vurulan && !duvar && tick < 60)
    {
        hiz.y -= 0.045;         // yerçekimi

        c.scheduleScript(0, function (ctx) { atesUc(ctx, ad, son, hiz, el, tick + 1); });
        return;
    }

    fx(w, "hugeexplosion", son, 1, 0, 0);
    ses(w, "entity.generic.explode", son, 1.5, 1);

    canlilar(w, son, 3.2, p).forEach(function (e)
    {
        e.damageAs(p, 8);
        e.setBurning(4);
        savur(e, son, 0.5, 0.35);
    });
}

// ---- Buz: zemini izleyerek ilerleyen dikenler ----

function buzDikeni(c, p, el)
{
    var yaw = p.getYaw() * Math.PI / 180;

    diken(c, String(p.getName()), p.getPosition(), { x: -Math.sin(yaw), z: Math.cos(yaw) }, el, {}, 1);
}
```
