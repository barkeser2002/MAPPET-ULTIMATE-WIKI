# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 1/13 · [sonraki](Tetris_modul-2.md)

```javascript
// =====================================================================
//  TETRIS
// =====================================================================
var Tetris = (function ()
{
    var PW = 300, PH = 272;
    var CS = 11;
    var NC = 10, NR = 22, HID = 2;
    var BX = 94, BY = 36;

    var LOOP = 2;
    var LOCK_LOOPS = 5;

    // 1=I 2=O 3=T 4=S 5=Z 6=J 7=L
    var COL = [0, 0x26c6da, 0xffd740, 0xab47bc, 0x66bb6a, 0xef5350, 0x5c6bc0, 0xffa726];

    var BASE = [
        null,
        [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
        [[1, 1], [1, 1]],
        [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
        [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
        [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
        [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
        [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
    ];

    var LINEPTS = [0, 100, 300, 500, 800];
    var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0], [0, -2]];

    function load(name) { return jget("tt.s." + name); }
    function save(name, s) { jset("tt.s." + name, s); }

    function commitHi(p, s)
    {
        hiCommit(p, "tt.hi", s.sc);
        s.hi = Math.max(s.hi, s.sc);
    }

    // ------------------------------------------------------------ parca sekilleri
    function rotCW(m)
    {
        var n = m.length, o = [];

        for (var r = 0; r < n; r++)
        {
            o[r] = [];

            for (var c = 0; c < n; c++) o[r][c] = m[n - 1 - c][r];
        }

        return o;
    }

    var SHAPES = [null];
    var SIZE = [0];

    (function ()
    {
        for (var t = 1; t <= 7; t++)
        {
            var m = BASE[t];
            var rots = [];

            SIZE[t] = m.length;
```
