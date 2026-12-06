# codemanbilgisayar.js — Katman() (satır 1163)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  CIZIM CEKIRDEGI
//  Her katman bir graphics bileseni. Cizerken tiklama alanlari (hit) de
//  kaydedilir; tiklamada cizim tekrar calistirilmaz, kayitli alanlara bakilir.
// =====================================================================
function Katman(comp) {
    this.g = comp;
    this.hits = [];
    this.tbs = [];
    this.n = 0;
}
```
