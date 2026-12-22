# athenaarena2.js — drawArtBg() (satır 460)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// zemin: gercek degrade + isik huzmesi + zemin parlamasi + kenar kararmasi
function drawArtBg(g, x, y, s, col)
{
    GR(g, x, y, s, s, C(0xff, mix(0x2c3270, col, 0.16)), C(0xff, 0x07090f));

    GR(g, x, y, s / 2, s, C(0x00, col), C(0x3c, col), true);
    GR(g, x + s / 2, y, s / 2, s, C(0x3c, col), C(0x00, col), true);
    GR(g, x, y, s, s * 0.38, C(0xc0, mix(0x2c3270, 0x000000, 0.4)), C(0x00, 0x000000));

    GR(g, x, y + s * 0.62, s, s * 0.38, C(0x00, col), C(0x48, col));

    GR(g, x, y, s * 0.2, s, C(0xa0, 0x000000), C(0x00, 0x000000), true);
    GR(g, x + s * 0.8, y, s * 0.2, s, C(0x00, 0x000000), C(0xa0, 0x000000), true);
}
```
