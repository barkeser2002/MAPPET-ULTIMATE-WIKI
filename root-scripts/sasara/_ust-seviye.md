# sasara.js — üst seviye kod

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - PATLAMA (vurulan kisinin savrulup durdugu yerde yarik)
// Bu script "attack" trigger'ina baglanir. Trigger'in hedefi (subject)
// VURULAN kisi olmali. Savurma buyusu ayri calisir; bu script vurulan kisinin
// DURMASINI bekler, durdugu noktada krateri/yariği acar, sonra onarir.
// ============================================================================
var SPELL_CONFIG = {
    // Hasar
    DAMAGE_RADIUS: 15.0,         // Hasar alani yaricapi
    DAMAGE_AMOUNT: 100.0,        // Verilecek hasar
    DAMAGE_VICTIM: false,        // true yaparsan savrulan kisinin kendisi de hasar alir
    // Yarik boyutu
    SIZE_RADIUS: 4,             // 10 -> 21x21 blok alan
    MAX_DEPTH:4,                // Maksimum derinlik
    // Onarim (20 tick = 1 saniye)
    RESTORE_START_TICK: 80,      // Patlamadan 4 saniye sonra geri doner
    RESTORE_TICK_INTERVAL: 1,
    // Savrulan kisinin durmasini bekleme
    SETTLE_CHECK_INTERVAL: 2,    // kac tick'te bir konum kontrol edilsin
    SETTLE_MIN_TICK: 6,          // savrulma baslasin diye en az bu kadar bekle
    SETTLE_MAX_TICK: 120,         // en gec bu kadar bekle (4 sn), durmasa da patlat
    SETTLE_STILL_COUNT: 3,       // ust uste kac kontrolde hareketsizse "durdu" say
    SETTLE_MOVE_THRESHOLD: 0.08, // iki kontrol arasi bu mesafeden az hareket = duruyor
    GROUND_SCAN_DEPTH: 40        // havadaysa zemini bulmak icin asagi kac blok taransin
};
```
