# zamankontrol.js — slotAl() (satır 949)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   ZAMANI GERİ SARMA (iş tabanlı motor: operatör konumundan bağımsız)
// =====================================================================
function slotAl(head, yas) { return (((head - 1 - yas) % MAKS_KAYIT) + MAKS_KAYIT) % MAKS_KAYIT; }
```
