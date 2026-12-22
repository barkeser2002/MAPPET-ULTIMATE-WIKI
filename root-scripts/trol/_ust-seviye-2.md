# trol.js — üst seviye kod

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//     güncellendiği için etki kısa süreli ve bazı kurulumlarda zayıf olabilir.
var YETKILILER = ["oyuncuadi"];     // paneli kullanabilecek oyuncular (büyük/küçük harf fark etmez)
var GUVENLI_DUSUS = true;       // true: düşme riski olan trollerde hedefe kısa hasar koruması
var SES_HACMI     = 5;          // ses trollerinde ses şiddeti (hedefin yanında çalar)
var K_HEDEF = "trol_hedef";     // OYUNCU state (panel sahibinde): seçili hedef adı
var K_SEKME = "trol_sekme";     // OYUNCU state: açık sekme
var K_DONGU = "trol_dongu";     // OYUNCU state: döngü sayacı (artırılınca eski döngüler durur)
// ---------------------------------------------------
//  TANIMLAR
// ---------------------------------------------------
var SEKMELER = [
    { id: "hareket", ad: "Hareket", renk: 0xD2691E, argb: 0xFFD2691E },
    { id: "goruntu", ad: "Görüntü", renk: 0x8E44AD, argb: 0xFF8E44AD },
    { id: "ses",     ad: "Ses",     renk: 0x2E86C1, argb: 0xFF2E86C1 },
    { id: "mesaj",   ad: "Mesaj",   renk: 0xC0392B, argb: 0xFFC0392B },
    { id: "eglence", ad: "Eğlence", renk: 0xD4A017, argb: 0xFFD4A017 }
];
var TROLLER = [
    { k: "firlat",   ad: "Havaya Fırlat",    s: "hareket" },
    { k: "levit",    ad: "Levitation",       s: "hareket" },
    { k: "asili",    ad: "Havada Asılı",     s: "hareket" },
    { k: "yavas",    ad: "Yavaşlat",         s: "hareket" },
    { k: "dondur",   ad: "Dondur",           s: "hareket" },
    { k: "zipla",    ad: "Zıplat",           s: "hareket" },
    { k: "hizli",    ad: "Hızlandır",        s: "hareket" },
    { k: "geriit",   ad: "Geri İt",          s: "hareket" },
    { k: "yanima",   ad: "Yanıma Işınla",    s: "hareket" },
```
