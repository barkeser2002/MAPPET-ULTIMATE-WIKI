# bariskeser_skills.js — üst seviye kod

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 22/23 · [önceki](_ust-seviye-21.md) · [sonraki](_ust-seviye-23.md)

```javascript
// =====================================================================


// Hedef seçici — baktığın canlı varlık (rayTrace), yoksa öndeki en yakın


// =====================================================================
//  PROFESYONEL TEMEL (Mercan tarzı) — renkli toz, gök/sis atmosferi,
//  iksir fallback, nearbyPlayers, jenerasyon (stop) sistemi.
// =====================================================================

// Sohbet renk kodundan (§x) RGB (0..1) — renkli reddust teması için
var BK_GLOW = {
    "0": [0.06, 0.06, 0.06], "1": [0.10, 0.10, 0.70], "2": [0.13, 0.67, 0.13], "3": [0.18, 0.71, 0.71],
    "4": [0.78, 0.12, 0.12], "5": [0.62, 0.20, 0.78], "6": [1.00, 0.66, 0.10], "7": [0.67, 0.67, 0.67],
    "8": [0.33, 0.33, 0.33], "9": [0.30, 0.45, 1.00], "a": [0.40, 1.00, 0.40], "b": [0.36, 0.92, 1.00],
    "c": [1.00, 0.32, 0.32], "d": [1.00, 0.45, 0.95], "e": [1.00, 0.95, 0.35], "f": [1.00, 1.00, 1.00]
};


// Renkli reddust (1.12.2 hilesi: count=0 + dx/dy/dz = R/G/B, speed=1)

// Yatay renkli toz halkası


// İksir fallback (Mercan: id listesi dene)


// Yakındaki oyuncular (atmosfer için)


// --- skychanger_net Forge kanalı (Mercan) — yoksa sessizce no-op ---
var BK_SKY = null, BK_SKY_TRIED = false;
var BK_SKY_URL = "https://share.bariskeser.com/bariskafa.png";




// Ulti atmosferi: yakındaki oyunculara Barış gökyüzü + temalı sis



// --- Jenerasyon sistemi: stop(c) tüm uzun döngüleri sonlandırır ---



// =====================================================================
//  MOTOR SİSTEMİ (41-100) — veri (SKILLS[i].cfg) ile çalışan jenerik
```
