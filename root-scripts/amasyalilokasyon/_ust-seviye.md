# amasyalilokasyon.js — üst seviye kod

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  BOLGE KOPYALA / YAPISTIR - Mappet GUI Scripti
//
//  * Scripti calistir -> GUI acilir.
//  * Blok sayisini gir -> "Kopyala": bulundugun noktanin her yonune (X, Y, Z)
//    o kadar blokluk kup seklindeki bolge kopyalanir.
//    Ornek: 10 girersen 21 x 21 x 21 blokluk alan kopyalanir.
//  * "Yapistir": kopyalanan bolge, kopyalarkenki konumuna gore bulundugun
//    noktaya yapistirilir.
//  * Sandik, varil, huni, firin vb. konteynerlerin ICINDEKI ESYALAR da kopyalanir
//    (tile entity verisi tek tek taranip yapistirmada geri yuklenir).
//
//  Pano (kopya) dosyaya da kaydedilir, sunucu yeniden baslasa da kalir.
// =====================================================================
var MAX_RADIUS = 50;     // Girilebilecek en buyuk blok sayisi
var PLACE_AIR = true;    // true: yapistirirken hedefteki bloklarin ustune hava da yazilir (birebir kopya)
var BUDGET = 20000;      // Sandik taramasinda tick basina taranan blok (sunucuyu dondurmamak icin)
var DIR = "mappet_bolge"; // Pano dosyalarinin klasoru (oyun/sunucu klasorunde)
var S = "\u00a7";
var TXT = {
    title:   "B\u00f6lge Kopyala",
    ask:     "Blok say\u0131s\u0131 (merkezden her y\u00f6ne)",
    copy:    "Kopyala",
    paste:   "Yap\u0131\u015ft\u0131r",
    close:   "Kapat"
};
```
