# test.js — üst seviye kod

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](_ust-seviye-8.md)

```javascript
    { id: "paint", ad: "Cizim", ikon: "pixel_painter" },
    { id: "gallery", ad: "Galeri", ikon: "gallery" },
    { id: "news", ad: "Haberler", ikon: "gitweb" },
    { id: "settings", ad: "Ayarlar", ikon: "settings" },
    { id: "about", ad: "Bilgisayar", ikon: "boat_racers" },
    { id: "kapat", ad: "Kapat", ikon: "power" }
];

var KATEGORILER = [
    { id: "Sehir", ad: "Sehir", renk: 0xff38bdf8 },
    { id: "Guvenlik", ad: "Guvenlik", renk: 0xffef4444 },
    { id: "Ekonomi", ad: "Ekonomi", renk: 0xfffbbf24 },
    { id: "Etkinlik", ad: "Etkinlik", renk: 0xffa78bfa },
    { id: "Sistem", ad: "Sistem", renk: 0xff22c55e }
];

var UID_SAYAC = 0;
// =====================================================================
//  STORAGE & STATE
// =====================================================================
// Mappet global state'leri kalicidir (world save). Buyuk JSON'lari
// 12000 karakterlik parcalara bolerek NBT string limitine takilmayiz.
var SUNUCU = null;
var CHUNK = 12000;
// =====================================================================
//  BU BILGISAYAR
// =====================================================================
var ONLINE_SAYI = 1;
```
