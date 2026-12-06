# doom.js — kure() (satır 412)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kure yuzeyine rastgele noktalar
function kure(w, k, c0, yr, n)
{
    for (var i = 0; i < n; i++)
    {
        var u = rnd(-1, 1), a = rnd(0, 6.2832), s = Math.sqrt(1 - u * u);

        toz(w, k, c0.x + yr * s * Math.cos(a), c0.y + yr * u, c0.z + yr * s * Math.sin(a));
    }
}
```
