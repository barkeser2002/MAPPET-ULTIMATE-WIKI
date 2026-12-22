# ezo10.js — üst seviye kod

[← ezo10.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  DEVASA YEŞİL TOP v3 — AĞIR TEMPO, İÇİ DOLU TOP, PATLAMA & 10SN GERİ
// =====================================================================
//  KULLANIM : Bir bloğa bakarak main çalıştır.
//  AKIŞ     :
//    1) OyuncuAdi yavaşça iki elini yukarı kaldırır ve 7-8 blok yükselir
//    2) İki elin üstünde İÇİ DOLU yeşil reddust TOP oluşur ve yavaşça büyür
//    3) Top ağır/tok bir şekilde bloğa fırlatılır -> alan patlar, bloklar dağılır
//    4) OyuncuAdi hariç alandakiler 1000 hasar alır
//    5) 10 saniye (200 tick) sonra dağılan bloklar geri gelir
// =====================================================================
var CONFIG = {
    sahip:            "OyuncuAdi",
    bakisMenzili:     45,
    kaldırmaSure:     52,        // iki el kaldırma, yükselme & top büyüme süresi (tick)
    kalkmaYukseklik:  7.5,       // 7-8 blok havaya kalkma
    baslangicTopR:    0.75,      // ilk oluşan top yarıçapı
    maxTopYaricap:    6.5,       // büyüyen içi dolu yeşil topun maksimum yarıçapı
    firlatmaSure:     20,        // topun bloğa uçuş süresi (tick)
    patlamaYaricapi:  7.0,       // patlama ve 1000 hasar yarıçapı
    hasarMiktari:     1000,      // OyuncuAdi hariç patlamadakilere hasar
    geriGelmeTick:    200,       // 10 saniye (200 tick) sonra blokları geri getir
    boyut:            64
};
var YESIL = [
    [0.04, 1.00, 0.22],
    [0.02, 0.88, 0.18],
    [0.25, 1.00, 0.45],
    [0.01, 0.68, 0.14],
    [0.55, 1.00, 0.62]
];
var SES = {
    enerji:  "minecraft:block.beacon.ambient",
    hazir:   "minecraft:entity.evocation_illager.prepare_summon",
```
