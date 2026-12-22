# lokianimasyon.js — üst seviye kod

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
//     kullan\u0131r (ama ayn\u0131 anda sadece birini a\u00e7).
// =====================================================================
// ---------------------------------------------------
//  K\u0130M KULLANAB\u0130L\u0130R
//  Bo\u015f liste = scripti \u00e7al\u0131\u015ft\u0131ran herkes. \u0130sim yazarsan sadece onlar kullan\u0131r.
//  \u00d6rnek: var SAHIPLER = ["OyuncuAdi", "Steve"];
// ---------------------------------------------------
var SAHIPLER = [];
// ---------------------------------------------------
//  AYARLAR
// ---------------------------------------------------
var ADIM_TICK = 1;            // Animasyon g\u00fcncelleme s\u0131kl\u0131\u011f\u0131 (tick). 1 = en ak\u0131c\u0131. Sunucu yava\u015flarsa 2 yap
var GECIS_TICK = 8;           // Bir animasyondan di\u011ferine yumu\u015fak ge\u00e7i\u015f s\u00fcresi (tick)
var TABAN_IDLE = false;       // true: beklerken karakterin KEND\u0130 kol pozu korunur (false: Loki'nin kendi duru\u015fu)
var HIZLI_KOLLAR = "geri";    // H\u0131zl\u0131 u\u00e7u\u015fta kollar: "geri" (yanda, jet gibi) veya "ileri" (s\u00fcpermen)
// "Eller arkada" duru\u015fu (kol d\u00f6n\u00fc\u015f\u00fc, derece). Loki'de k\u0131smen kullan\u0131l\u0131r.
var KOL_ARKA_X = 45;
var KOL_ARKA_Y = 45;
// H\u0131z e\u015fikleri (blok/tick). HIZ_GOSTER ile kendi sunucuna g\u00f6re ayarla
var HOVER_ESIK = 0.05;        // U\u00e7arken bu h\u0131z\u0131n alt\u0131 = havada as\u0131l\u0131
var KOSU_ESIK = 0.25;         // Yerde bu h\u0131z\u0131n \u00fcst\u00fc = ko\u015fu (Sprint bas\u0131l\u0131ysa zaten ko\u015fu)
var HIZLI_ESIK = 0.62;        // U\u00e7arken bu h\u0131z\u0131n \u00fcst\u00fc (veya sprint) = h\u0131zl\u0131 u\u00e7u\u015f
```
