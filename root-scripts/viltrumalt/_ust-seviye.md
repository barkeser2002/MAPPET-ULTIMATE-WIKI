# viltrumalt.js — üst seviye kod

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - PATLAMA - Eldrix sunar kardeşim.
// Patlama oyuncunun AYAĞININ ALTINA düşer. Çukur şekli düzgün bir kare/daire
// değil, ağaç kökü gibi dallanan, düzensiz bir desene sahiptir.
// Partikül efektleri kaldırıldı (script motoru desteklemiyordu).
// ============================================================================
var SPELL_CONFIG = {
    // Hasar Alanı Ayarları
    DAMAGE_RADIUS: 10,          // Hasar alanı yarıçapı
    DAMAGE_AMOUNT: 70.0,       // Verilecek hasar
    // ÇUKUR ŞEKLİ AYARLARI
    CORE_RADIUS: 8,            // Merkezdeki düzensiz küre çukurun yarıçapı
    BRANCH_MIN: 12,             // Minimum dal (kök) sayısı
    BRANCH_MAX: 30,            // Maksimum dal (kök) sayısı
    BRANCH_STEPS: 8,           // Her dalın ortalama uzunluğu (adım sayısı)
    BRANCH_RADIUS: 3,        // Dalların başlangıç kalınlığı
    // SÜRE AYARLARI (20 tick = 1 saniye)
    RESTORE_START_TICK: 20,    // Patlamadan 4 saniye sonra geri dönmeye başlar
    RESTORE_TICK_INTERVAL: 0.1   // Katmanlar arası yenilenme hızı
};
```
