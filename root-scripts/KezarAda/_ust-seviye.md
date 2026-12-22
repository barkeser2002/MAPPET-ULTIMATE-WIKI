# KezarAda.js — üst seviye kod

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
// KezarAda.js
// Mappet 1.12.2 / Nashorn ES5 uyumlu
// Owner: OyuncuAdi | RP: Kezar
// Komutlar: /ada, /ada <oyuncu>, /adaiptal, /adabitir
// Fallback: !ada, !ada <oyuncu>, !adaiptal, !adabitir
var OWNER = "OyuncuAdi";
var RP_NAME = "Kezar";
var DEATH_NAME = "Death";
var STATE_KEY = "kezar_ada_ritual_state_v1";
var ADA_RANGE = 10.0;
var STILL_TICKS = 200;       // 10 saniye
var RITUAL_TICKS = 300;      // 15 saniye
var DEATH_DELAY_TICKS = 80;  // 4 saniye
var CLOSE_TICKS = 120;       // 6 saniye
var LOOP_INTERVAL = 1;
var STILL_MOVE_LIMIT = 0.20;
var RITUAL_RADIUS = 4.0;
var PILLAR_HEIGHT = 5.2;
var TARGET_LOCK_Y_OFFSET = 0.0;
var TAG = "\u00a78[\u00a74" + RP_NAME + "\u00a78] \u00a7f";
var DEATH_TAG = "\u00a78[\u00a70" + DEATH_NAME + "\u00a78] \u00a77";
```
