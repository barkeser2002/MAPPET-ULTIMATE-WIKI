# doom.js — zincir() (satır 3433)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kesik kesik, iki renkli zincir
function zincir(w, a, b)
{
    var n = Math.min(16, Math.ceil(mesafe(a, b) / 0.35));

    for (var i = 0; i <= n; i++)
    {
        var f = n === 0 ? 0 : i / n;

        toz(w, i % 2 === 0 ? RENK.gri : RENK.beyaz, ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));
    }
}
```
