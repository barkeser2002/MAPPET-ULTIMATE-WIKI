# Mayintarlasi.js — üst seviye kod

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
var COLS = 10;
var ROWS = 10;
var MINES = 15;
var CELL = 22;
var CW = COLS * CELL + 20;
var CH = ROWS * CELL + 20;
var TOP_H = 24;
var BOT_H = 28;
var GAP = 4;


var BG        = 0xff121218;
var PANEL     = 0xff1e1e28;
var PANEL_HI  = 0xff262633;
var LINE      = 0xff3a3a4a;
var TEXT      = 0xfff0f0f8;
var TEXT_DIM  = 0xff9090a0;
var ACCENT    = 0xff5aa9ff;
var CELL_HIDE = 0xff2a2a3a;
var CELL_OPEN = 0xff18181f;
var CELL_MINE = 0xffff4444;
var CELL_FLAG = 0xffffaa22;
var CELL_WIN  = 0xff44ff88;

var NUM_COLORS = [
    0xff18181f,   // 0 — boş
    0xff5aa9ff,   // 1 — mavi
    0xff44cc66,   // 2 — yeşil
    0xffff5555,   // 3 — kırmızı
    0xff9966ff,   // 4 — mor
    0xffff8833,   // 5 — turuncu
    0xff33cccc,   // 6 — cyan
    0xffcccc33,   // 7 — sarı
    0xffff66aa    // 8 — pembe
];

// ==== Grid verisi ====
// grid[r][c] = { mine, open, flag, count }
// States üzerinde JSON olarak saklanıyor







// Flood fill — boş hücreleri aç








// ==== Çizim ====






// ==== main ====


// ==== handler ====
```
