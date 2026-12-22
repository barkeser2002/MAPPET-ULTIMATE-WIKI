# zamankontrol.js — sifreDogruMu() (satır 139)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sifreDogruMu(girilen) { return sha256Hex(SIFRE_TUZ + String(girilen).replace(/^\s+|\s+$/g, "")) === SIFRE_HASH; }
```
