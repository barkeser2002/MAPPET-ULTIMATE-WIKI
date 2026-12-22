# eldrixkorku.js — jetonArtir() (satır 197)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function jetonArtir(c, ad)
{
    try { sunucuState(c).setNumber(K_JETON + kucuk(ad), jetonOku(c, ad) + 1); }
    catch (err) {}
}
```
