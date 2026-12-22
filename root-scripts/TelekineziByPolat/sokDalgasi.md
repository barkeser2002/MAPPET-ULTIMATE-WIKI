# TelekineziByPolat.js — sokDalgasi() (satır 126)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yerde yayilan duz halka (sok dalgasi)
function sokDalgasi(w, cx, cy, cz, r, renk)
{
    var n = Math.max(10, Math.min(48, Math.round(r * 9)));

    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2831853 / n;

        toz(w, renk, cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r);
    }
}
```
