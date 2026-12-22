# animasyonamasyali.js — enerjiHalkasi() (satır 990)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yeşil enerji halkası (yerde, verilen yarıçapta)
function enerjiHalkasi(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, (i % 2 === 0) ? "happyVillager" : "cloud", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.05, 0, 0.02);
    }
}
```
