# Örnek: Parçacık havai fişeği

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](havai-fisek.md) · [sonraki](havai-fisek-3.md)

```javascript
function yuksel(c, bas, tick)
{
    var m = { x: bas.x, y: bas.y + tick, z: bas.z };

    if (tick < AYAR.yukseklik)
    {
        fx(c.getWorld(), "fireworksSpark", m, 3, 0.05, 0.02);
        c.scheduleScript(0, function (ctx) { yuksel(ctx, bas, tick + 1); });
        return;
    }

    ses(c.getWorld(), "entity.firework.blast", m, 4, 0.9 + Math.random() * 0.3);
    acil(c, m, rastgele(BICIMLER)(AYAR.nokta), rastgele(RENKLER), rastgele(RENKLER), 0);
}

// Birim noktaları her karede biraz daha uzağa çizer; sonlara doğru aşağı sarkar
function acil(c, m, noktalar, renk1, renk2, kare)
{
    if (kare > 6) return;

    var r = AYAR.yaricap * (1 - Math.pow(1 - (kare + 1) / 7, 2));
    var sarkma = kare * kare * 0.04;

    for (var i = 0; i < noktalar.length; i++)
    {
        var n = noktalar[i];

        toz(c.getWorld(), { x: m.x + n[0] * r, y: m.y + n[1] * r - sarkma, z: m.z + n[2] * r }, i % 2 ? renk1 : renk2);
    }

    c.scheduleScript(1, function (ctx) { acil(ctx, m, noktalar, renk1, renk2, kare + 1); });
}

function kure(adet)
{
    var liste = [];

    for (var i = 0; i < adet; i++)
    {
        var y = 1 - 2 * (i + 0.5) / adet, a = i * 2.39996;      // altın açı: eşit dağılım
        var s = Math.sqrt(1 - y * y);

        liste.push([Math.cos(a) * s, y, Math.sin(a) * s]);
    }

    return liste;
}

function tekHalka(adet)
{
    var liste = [];

    for (var i = 0; i < adet; i++)
    {
        var a = i / adet * Math.PI * 2;

        liste.push([Math.cos(a), 0, Math.sin(a)]);
    }

    return liste;
}

function ciftHalka(adet)
{
    var yatay = tekHalka(Math.floor(adet / 2));

    return yatay.concat(yatay.map(function (n) { return [n[0], n[2], 0]; }));
}
```
