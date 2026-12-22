# zihingucu.js — drawBase() (satır 1485)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawBase(g, tab)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);

    R(g, 0, 0, PW, PH, C(0xff, VI));
    R(g, 2, 2, PW - 4, PH - 4, C(0xff, 0x0d0a1a));
    R(g, 3, 3, PW - 6, 1, C(0x60, 0xffffff));

    GR(g, 2, 2, PW - 4, 46, C(0xff, 0x0b0814), C(0xff, 0x34195c));
    GR(g, 2, 30, PW - 4, 18, C(0x00, 0x000000), C(0x50, VI));
    TX(g, TITLE_TXT, PW / 2, 13, VI_L, 0.5, 0);
    TX(g, SUB_TXT, PW / 2, 30, 0xa89cc8, 0.5, 0);

    drawEye(g, 12, 14, 2, 0xff);
    drawEye(g, PW - 12 - 30, 14, 2, 0xff);

    R(g, 16, 90, PW - 32, 1, C(0xff, VI));
    R(g, 16, 91, PW - 32, 1, C(0x40, VI));

    if (tab === 0) drawRadarBase(g);
    if (tab === 1) TX(g, "Al\u0131c\u0131", PW / 2, 97, 0xdddddd, 0.5, 0);
    if (tab === 3) TX(g, "Okuma s\u00fcresi (sn)", PW / 2, 97, 0xdddddd, 0.5, 0);
}
```
