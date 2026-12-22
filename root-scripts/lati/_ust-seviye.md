# lati.js — üst seviye kod

[← lati.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - SS Kanat + Pentagram Scripti (Toggle Aç/Kapa)
// Dosya Adı: ss_kanat.js
// Kurulum: minecraft/saves/<DÜNYA_ADI>/mappet/scripts/ Klasörüne yerleştirin.
// Kullanım: /mappet script exec ss_kanat.js
// ============================================================================
// --- KANAT SÜTUN AYARLARI (SİYAH + KIRMIZI) ---
var COL = {
    HEIGHT: 5.5,
    STEPS: 35,
    BACK_OFFSET: 3.0,
    SPREAD_BOTTOM: 0.6,
    SPREAD_TOP: 2.8,
    // Siyah duman
    SMOKE_COUNT: 4,
    SMOKE_SPREAD: 0.30,
    // Büyük siyah duman
    LSMOKE_COUNT: 2,
    LSMOKE_SPREAD: 0.25,
    // Kırmızı toz
    RED_COUNT: 3,
    RED_SPREAD: 0.25,
    RED_CHANCE: 0.55
};
// --- PENTAGRAM AYARLARI (MOR / MAVİMSİ) ---
var PENTA = {
    RADIUS_OUTER: 3.8,
    RADIUS_OUTER2: 3.5,
    RADIUS_INNER: 2.3,
    RADIUS_CENTER: 0.55,
    RADIUS_VERTEX: 0.4,
    GROUND_Y: 0.08,
    ROT_SPEED: 0.025,
    OUTER_PTS: 80,
    OUTER2_PTS: 70,
    INNER_PTS: 50,
    CENTER_PTS: 16,
    VERTEX_PTS: 12,
    LINE_STEPS: 25
};
var LOOP_INTERVAL = 1;
```
