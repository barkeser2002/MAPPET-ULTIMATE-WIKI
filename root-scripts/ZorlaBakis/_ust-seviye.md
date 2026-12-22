# ZorlaBakis.js — üst seviye kod

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

```javascript
// ==========================================
// ZORLA BAKIS - kamera OyuncuAdi'ya kilitlenir
// Mappet / Minecraft 1.12.2   (script: ZorlaBakis.js)
// main  -> scripti calistirilan oyuncunun bakisi OyuncuAdi'ya kilitlenir (ac/kapat)
// kapat -> kilidi kaldirir
// ==========================================
var HEDEF = "OyuncuAdi";          // bakisin kilitlenecegi oyuncu
var SCRIPT_ADI = "ZorlaBakis.js";
var SURE = 0;                 // otomatik bitis suresi (tick). 0 = elle kapatilana kadar
var YUMUSAK = 1.0;            // 1.0 = anlik kilit, 0.3 gibi dusuk deger = yumusak donus
var GOZ_YUKSEKLIK = 1.4;      // OyuncuAdi'nin neresine bakilsin (1.62 = goz, 1.0 = govde)
var K_AKTIF = "zb_aktif";
var K_KIMLIK = "zb_kimlik";
// Komutlar (kilitlenecek oyuncunun adini yaz, o oyuncunun bakisi OyuncuAdi'ya kilitlenir):
//   /mp script exec <oyuncu> ZorlaBakis.js main
//   /mp script exec <oyuncu> ZorlaBakis.js kapat
```
