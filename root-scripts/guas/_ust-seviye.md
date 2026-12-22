# guas.js — üst seviye kod

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
var CONFIG = {
    oyuncu: "OyuncuAdi",
    lazerGucu: 5,
    lazerMin: 1,
    lazerMax: 10
};
var GUCLER = [
    { ad: "Super Ucus", ac: "Akrobasi ve ucus manevralari", kat: 0 },
    { ad: "Animasyonlu Kalkis", ac: "Ani kalkis ve patlama", kat: 0 },
    { ad: "Super Hiz", ac: "Yerde ve havada hizlanma", kat: 0 },
    { ad: "Zaman Algisi", ac: "Rakiplere gore hizli hareket", kat: 0 },
    { ad: "Super Refleks", ac: "Saldirilardan aninda siyrilma", kat: 0 },
    { ad: "Super Duyular", ac: "Uzak sesleri algilama", kat: 0 },
    { ad: "Sarjli Yumruk", ac: "Guc topla ve rakibi firlat", kat: 1 },
    { ad: "Mor Lazer Gozler", ac: "Ayarlanabilir lazer isinlari", kat: 1 },
    { ad: "Demir Dayaniklilik", ac: "Darbe engelleme ve metal sesi", kat: 1 },
    { ad: "Guclu Rakipler", ac: "Rakip gucune gore hasar", kat: 1 },
    { ad: "Super Nefes", ac: "Dondurma ve guclu ruzgar", kat: 1 },
    { ad: "Super Guc", ac: "Kaldirma ve sok dalgasi", kat: 1 },
    { ad: "Enerji Patlamasi", ac: "Yogunlastirilmis enerji saldirisi", kat: 1 },
    { ad: "Uzay Ortami", ac: "Gezegenler ve yildizlar", kat: 2 },
    { ad: "Gunes Enerjisi", ac: "Enerji toplama ve yenilenme", kat: 2 },
    { ad: "Uzayda Hayatta Kalma", ac: "Oksijensiz ortamda yasam", kat: 2 }
];
var KAT_ADI = [
    "HAREKET VE ALGILAR",
    "SAVAS VE GUC",
    "UZAY VE ENERJI"
];
var KAT_RENK = [
    0xff42baff,
    0xffbd55ff,
    0xffffbd45
];
var KAT_ARKA = [
    0xff091725,
    0xff180d22,
    0xff1c1709
];
var MW = 648;
var MH = 460;
var COL_X = [12, 224, 436];
var COL_W = 200;
var ROW_Y0 = 100;
var ROW_PITCH = 43;
var ROW_H = 39;
// =====================================================================
//  GUC MOTORU
```
