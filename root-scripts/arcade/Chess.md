# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 1/31 · [sonraki](Chess-2.md)

```javascript
// =====================================================================
//  SATRANC  -  tam kurallar (rok, en passant, terfi, pat, mat, 3 tekrar,
//  50 hamle), bilgisayara karsi (3 zorluk) veya iki oyuncu.
//  Fare: sec / oyna / sag tik iptal.   Klavye: ok tuslari + ENTER.
// =====================================================================
var Chess = (function ()
{
    var PW = 440, PH = 300;
    var BX = 34, BY = 38, CS = 30;          // tahta konumu / kare boyutu
    var PX = 290, PWID = 142;               // yan panel

    var THEMES = [
        { l: 0xf0d9b5, d: 0xb58863 },       // ahsap
        { l: 0xeeeed2, d: 0x769656 },       // yesil
        { l: 0xdee3e6, d: 0x8ca2ad },       // mavi
        { l: 0x9aa3b8, d: 0x4d5470 }        // gece
    ];

    var LV = ["Kolay", "Orta", "Zor"];
    var CFG = [null, { d: 1, ms: 120, noise: 80 }, { d: 2, ms: 300, noise: 14 }, { d: 4, ms: 900, noise: 0 }];
    var CFG_HINT = { d: 3, ms: 500, noise: 0 };

    var VAL = [0, 100, 320, 330, 500, 900, 0];
    var MATE = 100000, INF = 1000000;
    var FILES = "abcdefgh";
    var LET = ["", "", "N", "B", "R", "Q", "K"];
    var UP = "PNBRQK", LOW = "pnbrqk";

    // ================================================================ MOTOR
    var KN = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    var KG = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    var DG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    var OR = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```
