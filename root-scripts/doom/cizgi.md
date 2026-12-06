# doom.js — cizgi() (satır 353)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// a ile b arasina "aralik" blokta bir nokta (en cok "maks" nokta)
function cizgi(w, k, a, b, aralik, maks)
{
    var n = Math.ceil(mesafe(a, b) / aralik);

    if (n > maks) n = maks;

    cizgiN(w, k, a, b, n);
}
```
