# doom.js — fxCizgi() (satır 1626)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Iki nokta arasi parlayan isin: yogun kure zinciri + beyaz cekirdek
function fxCizgi(w, a, b, renk, kalin, sure, aralik)
{
    var u = mesafe(a, b), n = Math.max(1, Math.min(14, Math.round(u / (aralik || 1.2))));

    for (var i = 0; i <= n; i++)
    {
        var f = i / n;
        var q = nokta(ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));

        fxYer(w, fxResim("fx_kure.png", renk, { s: kalin }), sure, q);
    }
}
```
