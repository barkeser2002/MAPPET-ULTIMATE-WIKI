# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](gudumlu-kureler.md) · [sonraki](gudumlu-kureler-3.md)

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

// Kalkan küreye hedef: bakış yönündeki canlılar yakından uzağa dizilir, i. küre i. canlıyı alır
function hedefVer(w, p, k, i)
{
    var g = goz(p), yon = p.getLook();
    var aday = canlilar(w, g, AYAR.menzil, p).filter(function (e)
    {
        var m = govde(e), uz = uzaklik(m, g) || 1;

        // iç çarpım 0.6'dan büyükse canlı yaklaşık 53 derecelik koninin içindedir
        return ((m.x - g.x) * yon.x + (m.y - g.y) * yon.y + (m.z - g.z) * yon.z) / uz > 0.6;
    });

    aday.sort(function (a, b) { return uzaklik(govde(a), g) - uzaklik(govde(b), g); });

    if (aday.length > 0) k.hedef = aday[i % aday.length];

    k.v = { x: yon.x, y: yon.y, z: yon.z };
    ses(w, "entity.illusion_illager.cast_spell", g, 1, 1.4);
}
```
