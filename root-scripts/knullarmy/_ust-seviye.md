# knullarmy.js — üst seviye kod

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  K N U L L   -   K A R A N L I K   A S K E R   O R D U S U
//                                                (script adı: knull_army)
//
//  main(c)   : komuta paneli
//  panel(c)  : panel butonları
//  tick(c)   : ritüel / ordu yapay zekâsı / ejderha döngüsü
//
//  Özellikler:
//   - Karanlık Çağrı ritüeli: yerde rün çemberi, kızıl sütun, şimşek,
//     askerler karanlıktan teker teker yükselir
//   - 3 asker tipi: Asker, Avcı (hızlı), Muhafız (ağır)
//   - Emirler: Takip (formasyon), Bekle, Saldırı, Hedef Kilitle
//   - Müttefik sistemi (ordu müttefike saldırmaz)
//   - Karanlık Çökmesi: düşmanları kör eder, orduyu güçlendirir
//   - Simbiyot Ejderhası: gökyüzünde uçan parçacık ejderhası
//   - Ömür sınırı, ordu sınırı, tek tuşla dağıtma
//
//  ACİL TEMİZLİK (admin): /kill @e[tag=knull_army]
// =====================================================================
// ------------------------- AYARLAR -----------------------------------
var QUALITY = 2;               // 1 = hafif, 2 = normal, 3 = ağır görsel
var RANGE = 8;                 // panelde müttefik seçme menzili
var TICK = 2;                  // döngü aralığı (tick)
var MAX_ARMY = 40;             // kişi başı en fazla asker
var LIFETIME = 12000;          // askerin ömrü (tick, 12000 = 10 dk)
var AGGRO_FOLLOW = 16;         // takip modunda saldırı menzili
var AGGRO_HOLD = 8;            // bekle modunda saldırı menzili
var AGGRO_CHARGE = 60;         // saldırı modunda arama menzili
var RITUAL_STEPS = 50;         // ritüel süresi (adım; 50 adım = 100 tick = 5 sn)
```
