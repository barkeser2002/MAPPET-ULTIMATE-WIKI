# GravitonCrush.js — halka() (satır 150)

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
function halka(w, tip, cx, cy, cz, r, n, dy)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 2 * Math.PI / n;

        parc(w, tip, cx + Math.cos(a) * r, cy + dy, cz + Math.sin(a) * r, 1, 0, 0.02, 0, 0.01);
    }
}
```
