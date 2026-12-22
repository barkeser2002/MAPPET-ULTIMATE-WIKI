# bifrost.js — üst seviye kod

[← bifrost.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - Bifrost Scripti (3.5 saniye sonra otomatik kapanir)
// Thor'un gokkusagi koprusu tarzi, oyuncu etrafinda donen renkli isik sutunu
// ============================================================================
// --- BIFROST AYARLARI ---
var BIFROST = {
    HEIGHT: 10,        // sutunun yuksekligi (blok)
    RADIUS: 1.3,        // sutunun yaricapi
    ROT_SPEED: 0.35,    // donus hizi (radyan/tick)
    HUE_SPEED: 0.02,    // renk gecis hizi (0-1 araligi, tick basi)
    HUE_HEIGHT_SHIFT: 0.06, // yukseklige gore renk kaymasi (gokkusagi katmanlari)
    RING_PTS: 10,       // her yukseklik katmaninda kac parcacik
    LAYERS: 20,         // sutun boyunca kac katman (HEIGHT'e yayilir)
    GROUND_RING_PTS: 40,
    GROUND_RADIUS: 2.2
};
// --- ZEMIN PARCALANMA (minik kirilma efekti, kalici blok DEGIL) ---
var CRACK = {
    RADIUS: 2.2,   // parcalanma alaninin yaricapi
    COUNT: 30      // kac kirilma parcacigi patlatilsin (minik/az)
};
var LOOP_INTERVAL = 1;
var SURE_TICK = 70; // 3.5 saniye = 70 tick (20 tick = 1 saniye)
```
