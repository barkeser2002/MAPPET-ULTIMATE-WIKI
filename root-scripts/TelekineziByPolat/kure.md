# TelekineziByPolat.js — kure() (satır 113)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kure kabugu (fibonacci dagilimi): patlama / nabiz icin
function kure(w, cx, cy, cz, r, n, renk)
{
    for (var i = 0; i < n; i++)
    {
        var yy = 1 - 2 * (i + 0.5) / n;
        var rr = Math.sqrt(Math.max(0, 1 - yy * yy));
        var phi = i * 2.399963;

        toz(w, renk, cx + Math.cos(phi) * rr * r, cy + yy * r, cz + Math.sin(phi) * rr * r);
    }
}
```
