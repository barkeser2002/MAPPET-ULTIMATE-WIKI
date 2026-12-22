# simbiyotkubbe.js — kubbeZari() (satır 733)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// oyuncunun \u00fcst\u00fcnde ak\u0131\u015fkan simbiyot zar\u0131: mor damarlar, parlay\u0131\u015flar, damlayan salk\u0131mlar
function kubbeZari(p, ws, fx, guc)
{
    var pos = p.getPosition();
    var n = Math.round([0, 8, 14, 22][fx] * guc);
    var w = p.getWorld();
    var tt = 0;

    try { tt = Number(w.getTotalTime()); } catch (err) { }

    for (var i = 0; i < n; i++)
    {
        var th = rnd(0, Math.PI * 2);
        var el = Math.asin(rnd(0.38, 1.0));         // en az ~22\u00b0 y\u00fcksekte
        var r = rnd(19, 24);
        var x = pos.x + r * Math.cos(el) * Math.cos(th);
        var y = pos.y + 1.5 + r * Math.sin(el);
        var z = pos.z + r * Math.cos(el) * Math.sin(th);
        var q = Math.random();

        if (q < 0.55) toz(p, x, y, z, 0.18, 0.03, 0.34);          // koyu mor zar
        else if (q < 0.9) toz(p, x, y, z, 0.45, 0.1, 0.95);       // parlak mor damar
        else toz(p, x, y, z, 0.7, 0.9, 1.0);                      // elektrik parlamas\u0131
    }

    // damlayan salk\u0131mlar (yavaşça a\u015fa\u011f\u0131 uzar)
    var damla = [0, 1, 2, 3][fx];

    for (var d = 0; d < damla; d++)
    {
        var th2 = rnd(0, Math.PI * 2), el2 = Math.asin(rnd(0.5, 0.9)), r2 = rnd(20, 23);
        var bx = pos.x + r2 * Math.cos(el2) * Math.cos(th2), bz = pos.z + r2 * Math.cos(el2) * Math.sin(th2), by = pos.y + 1.5 + r2 * Math.sin(el2);
        var uzun = rnd(3, 7) * guc;

        for (var k = 0; k < uzun; k++) toz(p, bx, by - k * 0.8, bz, 0.06, 0.02, 0.1);

        par(p, "smoke", bx, by - uzun * 0.8, bz, 1, 0.05, 0.05, 0.05, 0.0);
    }

    // ufuk karartmas\u0131
    if (fx >= 2 && Math.random() < 0.6) par(p, "smoke", pos.x + rnd(-14, 14), pos.y + 0.5, pos.z + rnd(-14, 14), 2, 1, 0.3, 1, 0.01);
}
```
