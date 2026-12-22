# KaranlikKollar.js — karaPatlama() (satır 155)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Siyah patlama: çarpma anında
function karaPatlama(world, x, y, z)
{
    var n = 18;

    for (var i = 0; i < n; i++)
    {
        var yy = 1 - 2 * (i + 0.5) / n;
        var rr = Math.sqrt(Math.max(0, 1 - yy * yy));
        var phi = i * 2.399963;
        var r = 0.5 + Math.random() * 0.7;

        karaToz(world, x + Math.cos(phi) * rr * r, y + yy * r, z + Math.sin(phi) * rr * r);
    }

    kpar(world, "smoke", x, y, z, 5, 0.4, 0.4, 0.4, 0.03);
    kpar(world, "sweepAttack", x, y, z, 1, 0, 0, 0, 0);
}
```
