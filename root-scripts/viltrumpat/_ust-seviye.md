# viltrumpat.js — üst seviye kod

[← viltrumpat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - PATLAMA - Eldrix sunar kardeşim.
// ============================================================================
var SPELL_CONFIG = {
    // Patlama ve Alan Ayarları
    MAX_RANGE: 60.0,            // Işın tarama mesafesi
    DAMAGE_RADIUS: 8,         // Hasar alanı yarıçapı
    DAMAGE_AMOUNT: 20.0,        // Verilecek hasar
    // 5x5 ALAN VE DERİNLİK AYARLARI
    SIZE_RADIUS: 4,             // 2 sağ, 2 sol + 1 orta = 5x5 BLOK ALAN
    MAX_DEPTH: 2,               // Maksimum Derinlik (Rastgele 2-4 blok arası çöker)
    // SÜRE AYARLARI (20 ticks = 1 saniye)
    RESTORE_START_TICK: 80,     // PATLAMADAN TAM 4 SANİYE (80 TICK) SONRA GERİ DÖNER
    RESTORE_TICK_INTERVAL: 1    // Hızlı yenilenme adımı
};
```
