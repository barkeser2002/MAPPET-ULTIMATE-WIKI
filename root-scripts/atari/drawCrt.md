# atari.js — drawCrt() (satır 589)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// Katman 6 (statik): CRT scanline + vinyet
function drawCrt(g)
{
    for (var y = 0; y < FH; y += 4) g.rect(FX, FY + y, FW, 1, C(0x1c, 0x000000));

    g.gradient(FX, FY, FW, 18, C(0x55, 0x000000), C(0x00, 0x000000));
    g.gradient(FX, FY + FH - 18, FW, 18, C(0x00, 0x000000), C(0x55, 0x000000));
    g.gradient(FX, FY, 18, FH, C(0x55, 0x000000), C(0x00, 0x000000), true);
    g.gradient(FX + FW - 18, FY, 18, FH, C(0x00, 0x000000), C(0x55, 0x000000), true);
}
```
