# alan.js — üst seviye kod

[← alan.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - Gelişmiş Büyülü Çember Alan Büyüsü (Dönen Daire AoE - Zararsız Krater)
// Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/alan_script.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// ============================================================================

// --- GENEL ALAN ETKİSİ YAPILANDIRMASI ---
var AREA_CONFIG = {
    // Alan Çember Boyutları
    MAX_RADIUS: 25,             // 25 blok yarıçap = 50 blok çapında büyülü çember alanı (+10 blok artırıldı!)
    CHARGE_TICKS: 25,           // Çemberin genişleme süresi (1.25 saniye - 25 tick)
    HEIGHT_LAYERS: 16,          // Havaya doğru kaç katman çember yerleştirileceği (Dikey 3D Hacim - 4 kat uzatıldı!)
    HEIGHT_SPACING: 1.2,        // Çember katmanları arasındaki dikey mesafe (blok)
    
    // Hasar ve Etki Alanı (Blokları Kırmaz!)
    DAMAGE_AMOUNT: 2000000.0,   // Devasa hasar miktarı (2 Milyon Hasar = 2000k Hasar / 1 Milyon Kalp!)
    DAMAGE_RADIUS: 25,          // Hasar etki alanı yarıçapı (+10 blok artırıldı!)
    
    // Blockbuster Metamorph Shatter Ayarları
    DEFAULT_MORPH_NBT: '{Name:"blockbuster.alex"}', // Oyuncuda morph yoksa yedek morph
    SHATTER_ACTOR_COUNT: 3,     // Darbe anında parçalanacak morph aktör sayısı
    
    // Fallingdust Blok Durumu (Siyah fallingdust için)
    FALLINGDUST_BLOCK_STATE: 173, // 173 = Kömür Bloğu (Siyah toz)
    
    // Partiküller (Siyah Toz, Duman ve Mor Büyü Temalı)
    PARTICLE_OUTER: "fallingdust", // Dış çember partikülü (Siyah toz)
```
