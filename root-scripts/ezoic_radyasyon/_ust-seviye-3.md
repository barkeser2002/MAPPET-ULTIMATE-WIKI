# ezoic_radyasyon.js — üst seviye kod

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_ust-seviye-2.md)

```javascript
// =====================================================================


// =====================================================================
//  1) BLAST — 30 blok AOE radyasyon patlaması
// =====================================================================


// =====================================================================
//  2) BEAM — Bakış yönüne 30 blok ilerleyen patlamalı mermi
// =====================================================================


// =====================================================================
//  3) SLAM — Yere vurma radyasyon dalgası
//     • Önce  "mp event trigger @s ezoanim"  -> oyuncu kendi morphunu yapar
//     • 15 tick sonra dalga başlar
//     • Etkilenenlere "mp event trigger @s ezodm2"
// =====================================================================


// =====================================================================
//  4) SHIELD — Yansıtıcı kalkan (10 sn)
//     • Önce  "mp event trigger @s ezoanim2"
//     • states.ezo_shield = 1 (kendi damage event'inde oku, hasarı geri ver)
//     • Yakındaki düşmanları auto-push
//     • Yaklaşan projectile'ları tersine çevir
// =====================================================================


// =====================================================================
//  5) SPEED — 10 saniye süper hız + iz partikülleri
// =====================================================================
```
