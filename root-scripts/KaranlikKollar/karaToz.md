# KaranlikKollar.js — karaToz() (satır 143)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek siyah nokta (bazıları koyu gri / koyu mor: derinlik ve parıltı hissi)
function karaToz(world, x, y, z)
{
    var rnd = Math.random();
    var r = KARA;

    if (MOR_VURGU && rnd < 0.07) r = KARA_MOR;
    else if (rnd < 0.25) r = KARA_GRI;

    kpar(world, "reddust", x, y, z, 0, r[0], r[1], r[2], 1);
}
```
