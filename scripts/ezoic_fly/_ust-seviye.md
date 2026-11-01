# ezoic_fly.js — üst seviye kod

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  EZOIC FLY — Süper Kahraman Uçuş Sistemi (Mappet 1.12.2)
// =====================================================================
//  Toggle script: 1. çalıştır → aktif, 2. çalıştır → deaktif
//
//  Durumlar:
//    • Havada süzülme (idle/hover)  → "mp event trigger @s ezoicfly"
//    • Hızlı uçuş                   → "mp event trigger @s ezoicfly2"
//    • Yere iniş (superhero landing) → "mp event trigger @s ezoicfly3"
//      + Partikül patlaması
//      + 3 blok içindeki entity'leri geri pushla
//
//  Sadece "Ezoic" adlı oyuncu kullanabilir.
//  Fly speed: 10
// =====================================================================

var PLAYER_NAME     = "Ezoic";
var HOVER_THRESHOLD = 0.85;   // Bu hızın altı = idle/hover
var FAST_THRESHOLD  = 0.85;   // Bu hızın üstü = hızlı uçuş
var PUSH_RADIUS     = 3.0;    // Superhero iniş push yarıçapı
var PUSH_FORCE      = 1.8;    // Push kuvveti
var LANDING_DAMAGE  = 0;      // İniş hasarı (0 = hasar yok, sadece push)
var CRATER_RADIUS   = 3;      // İniş krater yarıçapı (blok yıkımı)
var RESTORE_TICKS   = 60;     // Bloklar 3 saniye sonra geri gelir
var FB_LIFETIME     = 14;     // Uçan blok ömrü (tick)

// =====================================================================
//  Blok yıkım + geri yükleme yardımcıları
// =====================================================================






// =====================================================================
//  ENTRY — Toggle aç/kapat
```
