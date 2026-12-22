# TelekineziByPolat2.js — isinCiz() (satır 119)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Elden hedefe giden isin: noktalar iki renk SIRAYLA
function isinCiz(world, renkler, ax, ay, az, bx, by, bz)
{
    var dx = bx - ax;
    var dy = by - ay;
    var dz = bz - az;
    var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (uz < 0.3) return;

    var n = Math.max(3, Math.min(ISIN_NOKTA, Math.ceil(uz / 0.8)));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;

        toz(world, renkler[i % 2], ax + dx * f, ay + dy * f, az + dz * f);
    }
}
```
