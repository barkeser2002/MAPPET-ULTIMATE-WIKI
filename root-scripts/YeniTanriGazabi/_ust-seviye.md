# YeniTanriGazabi.js — üst seviye kod

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// Wrath of the New God (Yeni Tanrinin Gazabi) - Sadece OyuncuAdi
// Mappet / Minecraft 1.12.2   (script: YeniTanriGazabi.js)
// main  -> calistirinca kalkan aninda acilir
// kapat -> aninda durdurur
// OyuncuAdi hasar almaz, vuranin hasari ona geri doner
// ==========================================
var IZINLI_OYUNCU = "OyuncuAdi";
var SCRIPT_ADI = "YeniTanriGazabi.js";
var SURE = 160;          // kalkan suresi (tick, 160 = 8 saniye)
var SALDIRI_MENZIL = 10; // vuranin aranacagi mesafe (blok)
var CARPAN = 1;          // geri donen hasar = vurulan hasar x carpan
var DIRENC = 3;          // direnc seviyesi (3 = hasarin %80'ini keser)
var KALAN_ORAN = 0.2;    // DIRENC 3 iken kalan hasar orani
var GORUNUM_ARALIK = 2;  // gorsellerin kac tickte bir cizilecegi
var DEBUG = 1;           // 1 = hasar algilaninca sohbete yazar, 0 = kapali
// ---------- Yardimcilar ----------
// ---------- Gorsel efektler ----------
// ---------- Hasar yansitma ----------
// ---------- Ana dongu ----------
```
