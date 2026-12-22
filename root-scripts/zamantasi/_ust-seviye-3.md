# zamantasi.js — üst seviye kod

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_ust-seviye-2.md)

```javascript
var looping = false;
var gt = 0;
// ---------------------------------------------------------------------
//  ARAYÜZ
// ---------------------------------------------------------------------
var PW = 340, PH = 244;
var K_BORDER = argb(255, 40, 160, 70);
var K_GOLD = argb(255, 255, 214, 90);
var K_DIM = argb(255, 140, 165, 145);
var TABS = [
    { id: "akis", name: "Zaman Akışı", key: 2 },
    { id: "geri", name: "Geri Sar", key: 3 },
    { id: "dongu", name: "Döngü & Çağ", key: 4 },
    { id: "ayar", name: "Ayarlar", key: 5 }
];
```
