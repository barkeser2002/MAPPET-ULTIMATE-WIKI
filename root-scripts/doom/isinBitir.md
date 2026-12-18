# doom.js — isinBitir() (satır 3934)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function isinBitir(p, r)
{
    if (!r.isin) return;

    r.isin = false;
    donguDur(p, r, "isin_dongu", 6);
    bekle(r, yetBul("isin"));
}
```
