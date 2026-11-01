# Jade.js — üst seviye kod

[← Jade.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - Black Smoke Morph Shatter Spell (Gelişmiş Büyü Scripti)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/white_particle_spell.js
// ============================================================================

// --- GENEL BÜYÜ YAPILANDIRMASI ---
var SPELL_CONFIG = {
    // Patlama Parametreleri
    CRATER_RADIUS: 15,          // 15 blok yarıçap = 30 blok genişliğinde/çapında krater
    DAMAGE_RADIUS: 15,          // Hasar yarıçapı
    DAMAGE_AMOUNT: 600.0,      // Hasar miktarı (600 kalp!)
    
    // Projecktif / Lazer Hızı
    PROJECTILE_SPEED: 20.00,    // Ballistik füze hızı (Ultra hiper-sonik - 20.0 blok/tick!)
    PROJECTILE_MAX_TICKS: 45,   // Maksimum lazer menzil süresi
    
    // Şarj Aşaması (Aura)
    ORBIT_TICKS: 8,             // 0.4 saniye şarj süresi (8 tick!)
    ORBIT_ROTATION_SPEED: 45.0, // Kasırga dönüş hızı (45.0x ultra hızlı sarmal!)
    
    // Düzenleme / Yenileme Ayarları
    RESTORE_START_TICK: 120,    // Patlamadan 6 saniye sonra yenilenme başlar (120 tick)
    RESTORE_TICK_INTERVAL: 2,   // Katman başına yenilenme hızı (tick)

    // Blockbuster Metamorph Shatter Ayarları
    DEFAULT_MORPH_NBT: '{Name:"blockbuster.alex"}', // Oyuncuda morph yoksa yedek morph
    SHATTER_ACTOR_COUNT: 3,     // Darbe anında parçalanacak morph aktör sayısı

    // Fallingdust Blok Durumu (Siyah fallingdust için)
    FALLINGDUST_BLOCK_STATE: 173, // 173 = Kömür Bloğu (Siyah toz), 49 = Obsidyen (Koyu mor/siyah toz)
    
    // Partiküller (Siyah fallingdust ve mor portal)
```
