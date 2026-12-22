# tepme.js — üst seviye kod

[← tepme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ================== AYARLAR ==================
// Daha hizli: toplam 3 tick (0.25 saniye) icinde biter.
// Once hizlica 4 derece yukari cikar, sonra hemen 2 derece geri iner.
var RECOIL_ADIMLARI = [
    -4, -2,        // yukari cikis (toplam -4, 2 tick)
    0.9, 0.7, 0.4       // hizli gevseme (toplam +2, 3 tick)
];
```
