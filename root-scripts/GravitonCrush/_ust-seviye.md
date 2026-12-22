# GravitonCrush.js — üst seviye kod

[← GravitonCrush.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// GRAVITON CRUSH (Graviton Ezmesi) - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: GravitonCrush.js)
// main  -> baktigin hedefe yercekimi dalgalari patlatir
// kapat -> calisan efekti durdurur
// ==========================================
var SELF = "OyuncuAdi";
var MENZIL = 40;          // hedef arama menzili (blok)
var YARICAP = 12;         // yercekimi alaninin yaricapi
var SARJ_TICK = 24;       // enerji toplanma suresi (1.2 sn)
var DALGA_SAYISI = 5;     // kac yercekimi dalgasi
var DALGA_ARALIK = 12;    // dalgalar arasi tick
var HASAR_DALGA = 8;      // her dalgada hasar
var HASAR_SON = 40;       // son cokus hasari
var EZME_HIZI = 1.6;      // dalgada asagi itme gucu
var CUKUR_R = 8;          // son cokusun cukur yaricapi
var DERINLIK = 3;         // cukur derinligi (katman)
var GERI_GELME = 200;     // kirilan bloklar geri gelme suresi (10 sn)
// ---------- Yardimcilar ----------
// ---------- Ana guc ----------
// Komutlar:
//   /mp script exec OyuncuAdi GravitonCrush.js main
//   /mp script exec OyuncuAdi GravitonCrush.js kapat
```
