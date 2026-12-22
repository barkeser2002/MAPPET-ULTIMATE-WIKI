# KaranlikKollar.js — üst seviye kod

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
// --- FIRLATILANA EK HASAR ---
var SAVURMA_HASAR  = 50;    // fırlatılan varlığa eklenen NET hasar (0 yaparsan hasar vermez)
var HASAR_ANI      = "son"; // "son": fırlatma bitince hasar verilir (önerilen)   "bas": fırlatma başlarken hasar verilir
// --- KOL ANİMASYONU (tick) ---
var VURUS_UZAMA    = 4;     // kol hedefe uzanma süresi
var VURUS_TUTMA    = 5;     // kol hedefte kalıp onu itme süresi
var VURUS_GERI     = 6;     // kolun geri çekilme süresi
var KARE_TICK      = 2;     // kollar kaç tick'te bir çizilsin (parçacık çok gelirse 3 yap)
// --- KOL GÖRÜNÜMÜ ---
var KOL_KALINLIK     = 1.0;   // GENEL KALINLIK ÇARPANI: 1.3 = daha kalın, 0.8 = daha ince
var KOL_SERIT        = 3;     // kol boyunca sarmal şerit sayısı (3 = kalın görünüm, 2 = hafif)
var KOL_HALKA_NOKTA  = 5;     // kesit halkalarındaki nokta sayısı (kolu dolgun gösterir)
var KOL_NOKTA        = 22;    // bostaki kolda örnek (kesit) sayısı
var KOL_NOKTA_VURUS  = 36;    // vuran kolda örnek sayısı (uzun)
var KOL_SPIRAL_TUR   = 2.0;   // kol boyunca kaç tur spiral
var KOL_SPIRAL_YARICAP = 0.40; // kolun en kalın yeri (omuz yakını) yarıçapı (blok)
var KOL_EKLEM        = 2;     // kol üzerinde dikenli eklem halkası sayısı (0 = yok)
var KOL_PARMAK       = 5;     // kolun ucunda kaç pençe parmağı (0 = yok)
var OMUZ_YUKSEKLIK   = 1.45;  // kolun çıkış noktası: ayaktan kaç blok yukarı
var OMUZ_YAN         = 0.3;   // çıkış noktası ortadan ne kadar yanda
var OMUZ_ARKA        = 0.15;  // çıkış noktası ne kadar arkada
var BOSTA_YAN        = 1.5;   // boştaki kolun ucu ne kadar yanda
var BOSTA_YUKARI     = 1.35;  // boştaki kolun ucu omuzdan ne kadar yukarıda
```
