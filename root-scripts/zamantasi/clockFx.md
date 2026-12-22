# zamantasi.js — clockFx() (satır 206)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// zemine çizilen saat: halka, 12 saat çizgisi, akrep ve yelkovan
function clockFx(ex, x, y, z, r, t, detail)
{
    ring(ex, x, y + 0.1, z, r, detail ? 28 : 14, C_GREEN, 0);

    if (detail)
    {
        for (var i = 0; i < 12; i++)
        {
            var a = i * 0.5236;

            pc(ex, x + Math.cos(a) * (r - 0.3), y + 0.1, z + Math.sin(a) * (r - 0.3), C_GOLD);
            pc(ex, x + Math.cos(a) * (r - 0.55), y + 0.1, z + Math.sin(a) * (r - 0.55), C_GOLD);
        }
    }

    var ah = t * 0.012, ay = t * 0.09;

    for (var k = 1; k <= 3; k++) pc(ex, x + Math.cos(ah) * r * 0.5 * k / 3, y + 0.12, z + Math.sin(ah) * r * 0.5 * k / 3, C_LIME);
    for (var m = 1; m <= 4; m++) pc(ex, x + Math.cos(ay) * r * 0.85 * m / 4, y + 0.12, z + Math.sin(ay) * r * 0.85 * m / 4, C_WHITE);
}
```
