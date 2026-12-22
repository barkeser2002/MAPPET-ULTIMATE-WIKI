# Örnek: Can bağı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](can-bagi-2.md) · [sonraki](can-bagi-4.md)

```javascript
// Bağın sahibi olan tek döngü: ipi çizer, ortaklardan biri çıkınca bağı koparır
function ip(c, ad, oAd, tick)
{
    if (ORTAK[ad] !== oAd) return;

    var a = c.getServer().getPlayer(ad), b = c.getServer().getPlayer(oAd);

    if (!a || !b)
    {
        kopar(c, ad, "§7Ortağın çıktı, bağ koptu");
        return;
    }

    if (yakinMi(a, b)) ipCiz(a.getWorld(), govde(a), govde(b), tick);

    c.scheduleScript(4, function (ctx) { ip(ctx, ad, oAd, tick + 5); });
}

function yakinMi(a, b)
{
    return a.getDimension() === b.getDimension() && uzaklik(a.getPosition(), b.getPosition()) <= AYAR.menzil;
}

// Ortası sarkan ip; üstünde kalp atışı gibi gezen parlak nokta
function ipCiz(w, a, b, tick)
{
    var n = Math.min(40, Math.max(4, Math.ceil(uzaklik(a, b) * 2))), parlak = Math.floor(tick / 5) % n;

    for (var i = 0; i <= n; i++)
    {
        var t = i / n, sarkma = Math.sin(t * Math.PI) * 0.5;
        var m = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t - sarkma, z: a.z + (b.z - a.z) * t };

        toz(w, m, i === parlak ? [1, 0.9, 0.9] : IP);
    }
}
```
