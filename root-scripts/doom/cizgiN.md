# doom.js — cizgiN() (satır 413)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// a ile b arasina "adet" parcali cizgi
function cizgiN(w, k, a, b, adet)
{
    if (adet < 1) adet = 1;

    for (var i = 0; i <= adet; i++)
    {
        var f = i / adet;

        toz(w, k, ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));
    }
}
```
