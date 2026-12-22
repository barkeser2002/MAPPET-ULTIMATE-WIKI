# TelekineziByPolat.js — isinCiz() (satır 139)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Elden hedefe giden DUZ kirmizi isin (baska partikul yok)
function isinCiz(world, ax, ay, az, bx, by, bz, adim, yx, yz)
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

        toz(world, KIRMIZI, ax + dx * f, ay + dy * f, az + dz * f);
    }
}
```
