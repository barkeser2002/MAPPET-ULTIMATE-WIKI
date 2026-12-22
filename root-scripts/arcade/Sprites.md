# arcade.js — Sprites (satır 143)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](Sprites-2.md)

```javascript
// ---------------------------------------------------------------- piksel satranc taslari
// 12x12 siluet + otomatik cerceve / isik / golge (Sprites.draw ile 14x14 piksel)
var Sprites = (function ()
{
    var BM = {
        1: ["....XXXX....", "...XXXXXX...", "...XXXXXX...", "....XXXX....", "....XXXX....", ".....XX.....",
            "....XXXX....", "...XXXXXX...", "...XXXXXX...", "..XXXXXXXX..", "..XXXXXXXX..", ".XXXXXXXXXX."],
        2: ["....XX......", "...XXXX.....", "..XXXXXX....", ".XXdXXXXX...", "XXXXXXXXXX..", "XXXXXXXXXXX.",
            ".XXXXXXXXXX.", "...XXXXXXXX.", "...XXXXXXXX.", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        3: [".....XX.....", "....XXXX....", "...XXXXdX...", "...XXXdXX...", "...XXdXXX...", "....XXXX....",
            ".....XX.....", "....XXXX....", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        4: ["XX.XX..XX.XX", "XXXXXXXXXXXX", ".XXXXXXXXXX.", "...XXXXXX...", "...XXXXXX...", "...XXXXXX...",
            "...XXXXXX...", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        5: ["X..X.XX.X..X", "XX.XXXXXX.XX", ".XXXXXXXXXX.", "..XXXddXXX..", "...XXXXXX...", "...XXXXXX...",
            "....XXXX....", "....XXXX....", "...XXXXXX...", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"],
        6: [".....XX.....", "...XXXXXX...", ".....XX.....", "..XXXXXXXX..", ".XXXXXXXXXX.", ".XXXXddXXXX.",
            "..XXXXXXXX..", "...XXXXXX...", "....XXXX....", "..XXXXXXXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX"]
    };
```
