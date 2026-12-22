# IstanbulBeyefendisi.js — altinHalka() (satır 1018)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yerde genisleyen ince altin halka
function altinHalka(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, "fireworksSpark", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.03, 0, 0.01);
    }
}
```
