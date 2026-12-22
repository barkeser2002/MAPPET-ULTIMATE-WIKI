# athenaarena2.js — drawBg() (satır 522)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawBg-2.md)

```javascript
// ---------------------------------------------------------------- statik arka plan
function drawBg(g)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    R(g, 0, 0, PW, PH, C(0xf8, 0x070a13));
    GR(g, 0, 0, PW, 46, C(0xff, 0x2a3266), C(0xf8, 0x0b0f1d));
    GR(g, 0, 46, PW, 8, C(0x30, 0xe8c35a), C(0x00, 0xe8c35a));

    for (var s = 0; s < STARS.length; s++)
    {
        R(g, STARS[s][0], STARS[s][1], 1, 1, C(0xd0, 0xffe9a8));
        R(g, STARS[s][0] - 1, STARS[s][1], 3, 1, C(0x40, 0xffe9a8));
        R(g, STARS[s][0], STARS[s][1] - 1, 1, 3, C(0x40, 0xffe9a8));
    }

    GR(g, 0, 46, PW / 2, 2, C(0x00, 0xe8c35a), C(0xff, 0xe8c35a), true);
    GR(g, PW / 2, 46, PW / 2, 2, C(0xff, 0xe8c35a), C(0x00, 0xe8c35a), true);
    R(g, PW / 2 - 4, 45, 8, 4, C(0xff, 0xffe9a8));
    R(g, PW / 2 - 1, 43, 2, 8, C(0xff, 0xffe9a8));

    drawOwl(g, 16, 7, 2);
    drawOwl(g, PW - 48, 7, 2);

    pixelText(g, TITLE, titleX(), TITLE_Y, 3, 0xfff3c4, 0xe0a82e, C(0xc0, 0x000000));
    TX(g, "A K S E S U A R  &  M O D E L  M A \u011e A Z A S I", PW / 2, 33, 0x8c9bd6, 0.5, 0);

    // sol panel
    R(g, 9, 55, 104, 123, C(0xff, 0x1e2745));
    GR(g, 10, 56, 102, 121, C(0xff, 0x0f152b), C(0xff, 0x0a0e1d));
    TX(g, "KATEGOR\u0130LER", 61, 57, 0x8c9bd6, 0.5, 0);

    // NOT karti
    var ny = 184, nh = 102;
```
