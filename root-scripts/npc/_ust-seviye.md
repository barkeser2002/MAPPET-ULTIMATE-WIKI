# npc.js — üst seviye kod

[← npc.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  HECTOR BODYGUARD SYSTEM  (npc.js)
//  "HectorBodyGuard" armor-stand muhafızlarını spawn eder ve
//  hedef oyuncuyu (Hector_Tudors) takip ettirir.
//
//  Armor stand'lerin AI'si yoktur (path bulamazlar), bu yüzden
//  takip senin örneğindeki gibi addMotion ile itilerek yapılır.
//
//  Bu script bir CHAT trigger'ına bağlanır. Komutlar:
//    Asker!   -> 1 muhafız çağır (takip otomatik açılır)
//    Ordu!    -> ORDU_SAYISI kadar muhafız çağır
//    Takip!   -> takip sistemini AÇ
//    Dur!     -> takip sistemini KAPAT
//    Dağıl!   -> tüm muhafızları sil
//    Yardım!  -> komutları listele
// =====================================================================

var TARGET_NAME  = "Hector_Tudors";   // muhafızların takip edeceği oyuncu
var GUARD_NAME   = "HectorBodyGuard";  // armor stand CustomName
var FOLLOW_SPEED = 0.18;   // itme hızı (örnekteki ile aynı)
var STOP_DIST    = 2.0;    // hedefe bu kadar yakınsa itme (jitter önler)
var LOOP_TICKS   = 5;      // takip döngüsü periyodu (tick)
var ORDU_SAYISI  = 5;      // "Ordu!" komutunda çağrılacak muhafız sayısı
var SPAWN_SPREAD = 2.0;    // spawn dağılım yarıçapı (blok)
var ATTACK_RANGE   = 2.5;  // saldırıda bu mesafede hasar verir
var ATTACK_DMG     = 1.0;  // her muhafızın vuruş başına hasarı (yarım kalp)
var WANDER_SPEED   = 0.12; // dolaşma yürüme hızı
var WANDER_RADIUS  = 6;    // dolaşma alanı yarıçapı (hedef oyuncu etrafında)
var EXPLODE_RADIUS = 3;    // patlama yarıçapı (blok)
var COUNTDOWN_TICKS = 100; // patlama geri sayımı (100 = 5sn)
```
