# skull.js — drawBase() (satır 639)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawBase(g, tab)
{
    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);

    // cerceve + panel
    R(g, 0, 0, PW, PH, C(0xff, GOLD));
    R(g, 2, 2, PW - 4, PH - 4, C(0xff, 0x151515));
    R(g, 3, 3, PW - 6, 1, C(0x60, 0xffffff));

    // baslik
    GR(g, 2, 2, PW - 4, 46, C(0xff, 0x12100a), C(0xff, 0x4a3a08));
    GR(g, 2, 30, PW - 4, 18, C(0x00, 0x000000), C(0x50, GOLD));
    TX(g, TITLE_TXT, PW / 2, 13, GOLD_L, 0.5, 0);
    TX(g, SUB_TXT, PW / 2, 30, 0xc9c9c9, 0.5, 0);

    drawSkullIcon(g, 12, 12, 2, 0xff);
    drawSkullIcon(g, PW - 44, 12, 2, 0xff);

    // ayirici cizgi
    R(g, 16, 90, PW - 32, 1, C(0xff, GOLD));
    R(g, 16, 91, PW - 32, 1, C(0x40, GOLD));

    if (tab === 1)
    {
        TX(g, "I\u015f\u0131n menzili (blok)", PW / 2, 98, 0xdddddd, 0.5, 0);
        TX(g, "I\u015f\u0131n hasar\u0131 (kalp)  \u2022  0 = sadece g\u00f6rsel", PW / 2, 136, 0xdddddd, 0.5, 0);
    }
    else if (tab === 2)
    {
        TX(g, "Efekt kalitesi (1 hafif \u2022 3 y\u00fcksek)", PW / 2, 98, 0xdddddd, 0.5, 0);
        TX(g, "Kafatas\u0131 boyutu", PW / 2, 136, 0xdddddd, 0.5, 0);
        TX(g, "D\u00fc\u015f\u00fck kalite sunucuyu ve FPS'ini rahatlat\u0131r", PW / 2, 236, 0x5c5c5c, 0.5, 0);
        TX(g, "Ayarlar sadece senin g\u00fcc\u00fcn\u00fc etkiler", PW / 2, 248, 0x5c5c5c, 0.5, 0);
    }
}
```
