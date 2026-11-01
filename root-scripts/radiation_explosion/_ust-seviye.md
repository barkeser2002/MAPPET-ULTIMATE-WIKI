# radiation_explosion.js — üst seviye kod

[← radiation_explosion.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  RADYASYON PATLAMASI  (Mappet 1.12.2)
// ----------------------------------------------------------------------------
//  - Merkezden dalga dalga (fill DEĞİL, efektli) bloklar patlayarak yok olur
//  - 50 bloklu yeşil radyasyon küresi her tarafı sarar
//  - Küre içindeki tüm canlılar 500 hasar alır
//  - 1.5 dakika (1800 tick) sonra yok olan bloklar geri gelir
//
//  Kullanım: bu script'i bir tetikleyiciye (chat / item / npc) bağla.
//  Merkez = tetikleyen oyuncunun ayağının konumu.
// ============================================================================

// -------------------------- AYARLAR ----------------------------------------
var BLAST_RADIUS      = 30;    // blokların yok olduğu yarıçap (küre)
var RADIATION_RADIUS  = 50;    // radyasyon küresi + hasar yarıçapı
var RESTORE_DELAY     = 1800;  // blokların geri gelmesi (tick) 1800 = 90sn = 1.5dk
var DAMAGE_CASTER     = false; // patlamayı başlatan oyuncu da hasar alsın mı? (false = sen ölmezsin)

// Kademeli radyasyon hasarı
var RAD_PULSES        = 5;     // kaç kez küçük hasar (her seferinde yeşil particle)
var RAD_PULSE_DAMAGE  = 1;     // her pulsta verilen hasar (1x)
var RAD_PULSE_INTERVAL= 10;    // pulslar arası tick (10 = yarım saniye)
var FINAL_DAMAGE      = 500;   // en sonda bir anda vurulan hasar

var Y_MIN = 0, Y_MAX = 255;    // dünya yükseklik sınırı
var DEBRIS_CHANCE = 0.02;      // yukarı fırlayan enkaz (falling block) oranı

// Yeşil radyasyon parçacığı (1.12.2 isimleri)
```
