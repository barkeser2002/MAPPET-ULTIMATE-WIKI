# codemanbilgisayar.js — korunmali() (satır 893)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// gecerli, silinmemesi gereken (talep edilmemis kargo) mail
function korunmali(m) { return m.kargo && !m.kargo.alindi && !m.kargo.iade; }
```
