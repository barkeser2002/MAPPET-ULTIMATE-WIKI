# eldrixkorku.js — jetonOku() (satır 191)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ZAMANLAMA MOTORU
//  Her hedef için bir "jeton" tutulur. DURDUR basılınca jeton artar ve
//  o hedefe ait çalışan tüm döngüler kendiliğinden biter.
// ---------------------------------------------------
function jetonOku(c, ad)
{
    try { return Number(sunucuState(c).getNumber(K_JETON + kucuk(ad))); }
    catch (err) { return 0; }
}
```
