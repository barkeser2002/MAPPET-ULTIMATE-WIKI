# arcade.js — Hub (satır 245)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](Hub-2.md)

```javascript
// =====================================================================
//  ARCADE MENUSU
// =====================================================================
var Hub = (function ()
{
    var GAMES = [
        { id: "br", key: "g1", name: "BREAKOUT", hi: "br.hi", label: "REKOR", color: 0xff7043, desc: "Tu\u011flalar\u0131 k\u0131r" },
        { id: "tt", key: "g2", name: "TETR\u0130S", hi: "tt.hi", label: "REKOR", color: 0x26c6da, desc: "Sat\u0131rlar\u0131 temizle" },
        { id: "g48", key: "g3", name: "2048", hi: "g48.hi", label: "REKOR", color: 0xedc22e, desc: "Say\u0131lar\u0131 birle\u015ftir" },
        { id: "ch", key: "g4", name: "SATRAN\u00c7", hi: "ch.win", label: "GAL\u0130B\u0130YET", color: 0xab47bc, desc: "Bilgisayara kar\u015f\u0131" }
    ];

    var PW = 464, PH = 236;
    var CW = 104, CH = 150, CY = 56, CG = 8, CX0 = 12;

    function cardX(i) { return CX0 + i * (CW + CG); }

    function previewBreakout(g, x, y)
    {
        var cols = [0xff5252, 0xffd740, 0x66bb6a, 0x42a5f5];

        for (var r = 0; r < 4; r++)
        {
            for (var c = 0; c < 6; c++)
            {
                if (r === 2 && c === 3) continue;

                GR(g, x + c * 15, y + r * 6, 14, 5, C(0xff, mix(cols[r], 0xffffff, 0.4)), C(0xff, cols[r]));
            }
        }

        R(g, x + 36, y + 38, 3, 3, C(0xff, 0xffffff));
        GR(g, x + 26, y + 52, 38, 4, C(0xff, 0xe1f5fe), C(0xff, 0x0288d1));
    }
```
