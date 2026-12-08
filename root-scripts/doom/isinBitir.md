# doom.js — isinBitir() (satır 3251)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function isinBitir(p, r)
{
    if (!r.isin) return;

    r.isin = false;
    bekle(r, yetBul("isin"));
}
```
