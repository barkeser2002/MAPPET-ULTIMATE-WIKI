# atari.js — drawBg() (satır 411)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- cizim
// Katman 1 (statik): arka plan
function drawBg(g)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf8, 0x090d12));
    g.gradient(0, 0, PW, 28, C(0xff, 0x1d2b36), C(0xf8, 0x090d12));

    // Atari seritleri
    var stripes = [0xd84a3a, 0xe8843a, 0xe8c63a, 0x58b858, 0x4a78d8];

    for (var i = 0; i < stripes.length; i++) g.rect(0, 28 + i, PW, 1, C(0xff, stripes[i]));

    // oyun alani cercevesi
    g.rect(FX - 3, FY - 3, FW + 6, FH + 6, C(0xff, 0x546e7a));
    g.rect(FX - 3, FY - 3, FW + 6, 2, C(0xff, 0xcfd8dc));
    g.gradient(FX, FY, FW, FH, C(0xff, 0x05080f), C(0xff, 0x0c1424));

    // ince izgara
    for (var x = 0; x <= FW; x += 28) g.rect(FX + x, FY, 1, FH, C(0x10, 0x80d8ff));
}
```
