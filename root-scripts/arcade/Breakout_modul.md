# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 1/13 · [sonraki](Breakout_modul-2.md)

```javascript
// =====================================================================
//  BREAKOUT
// =====================================================================
var Breakout = (function ()
{
    var PW = 340, PH = 262;
    var FW = 308, FH = 196;
    var FX = 16, FY = 40;

    var COLS = 10, ROWS = 7;
    var BW = 28, BH = 8, GAP = 2;
    var BX0 = 4, BY0 = 24;

    var PADW = 44, PADW_WIDE = 70, PADH = 5, PADY = FH - 18;
    var BALL = 4;

    var MAXV = 5.8, IMPULSE = 2.6, FRICTION = 0.9;

    var ROWC = [0xff5252, 0xff9800, 0xffd740, 0x9ccc65, 0x26c6da, 0x5c6bc0, 0xab47bc];
    var ROWPTS = [7, 6, 5, 4, 3, 2, 1];
    var PU_COL = { G: 0x29b6f6, Y: 0x66bb6a, C: 0xef5350 };

    function load(name) { return jget("br.s." + name); }
    function save(name, s) { jset("br.s." + name, s); }

    function commitHi(p, s)
    {
        hiCommit(p, "br.hi", s.sc);
        s.hi = Math.max(s.hi, s.sc);
    }

    function pw(s) { return s.we > 0 ? PADW_WIDE : PADW; }
    function spd(s) { return s.sp * (s.se > 0 ? 0.78 : 1); }

    // '0' bos, '1' normal, '2' zirhli (2 vurus)
    function layout(lv)
    {
        var m = (lv - 1) % 8;
        var arm = Math.min(3, Math.floor((lv - 1) / 2));
        var out = "";

        for (var r = 0; r < ROWS; r++)
        {
            for (var c = 0; c < COLS; c++)
            {
                var on = true;
```
