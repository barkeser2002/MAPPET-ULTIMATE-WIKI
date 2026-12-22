# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](gudumlu-kureler.md) · [sonraki](gudumlu-kureler-3.md)

```javascript
function dongu(c, ad, kureler, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), kalan = 0;

    for (var i = 0; i < kureler.length; i++)
    {
        var k = kureler[i];

        if (k.bitti || tick > k.kalkis + AYAR.omur) continue;

        kalan++;

        if (tick < k.kalkis) topla(w, p, k, i, tick);
        else
        {
            if (tick === k.kalkis) hedefVer(w, p, k, i);

            ucur(w, p, k);
        }
    }

    if (kalan > 0) c.scheduleScript(0, function (ctx) { dongu(ctx, ad, kureler, tick + 1); });
}

// Hazırlık: küreler başın üstünde yarım daire olur
function topla(w, p, k, i, tick)
{
    var yaw = p.getYaw() * Math.PI / 180;
    var a = (i - (AYAR.adet - 1) / 2) * 0.9, r = Math.min(1, tick / 10) * 1.2, g = goz(p);

    k.m = { x: g.x - Math.cos(yaw) * Math.sin(a) * r, y: g.y + Math.cos(a) * r, z: g.z - Math.sin(yaw) * Math.sin(a) * r };
    toz(w, k.m, RENK);
    toz(w, k.m, RENK);
}
```
