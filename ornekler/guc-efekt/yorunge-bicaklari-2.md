# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](yorunge-bicaklari.md) · [sonraki](yorunge-bicaklari-3.md)

```javascript
function don(c, ad, set, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0 || set.kalan <= 0 || tick >= AYAR.sure * 20)
    {
        delete SETLER[ad];

        if (p) p.sendActionBar("§7Bıçaklar söndü");

        return;
    }

    var w = p.getWorld(), m = p.getPosition();

    for (var i = 0; i < set.kalan; i++)
    {
        // kalan bıçaklar çembere yeniden eşit dağılır
        var a = tick * AYAR.donus + i / set.kalan * Math.PI * 2;

        bicakCiz(w, m, a, m.y + 1 + Math.sin(tick * 0.1 + i) * 0.25);
    }

    if (tick % 2 === 0) kes(w, p, m, set, tick);

    c.scheduleScript(0, function (ctx) { don(ctx, ad, set, tick + 1); });
}

// Yörüngeye teğet duran kısa bir çizgi
function bicakCiz(w, m, a, y)
{
    for (var k = -1; k <= 1; k++)
    {
        var b = a + k * 0.14, r = AYAR.yaricap - Math.abs(k) * 0.1;

        toz(w, { x: m.x + Math.cos(b) * r, y: y, z: m.z + Math.sin(b) * r }, RENK);
    }
}
```
