# athenaarena2.js — drawBg() (satır 522)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawBg.md)

```javascript
    R(g, 9, ny - 1, 104, nh + 2, C(0xc0, 0xe8c35a));
    GR(g, 10, ny, 102, nh, C(0xff, 0x2d2611), C(0xff, 0x0f0c06));
    R(g, 10, ny, 102, 2, C(0xff, 0xffe9a8));
    GR(g, 10, ny, 102, 22, C(0x55, 0xe8c35a), C(0x00, 0xe8c35a));
    brackets(g, 12, ny + 3, 98, nh - 6, 5, C(0xa0, 0xffe9a8));
    TX(g, "\u25c6  N O T  \u25c6", 61, ny + 8, 0xffe9a8, 0.5, 0);
    R(g, 20, ny + 21, 82, 1, C(0xa0, 0xe8c35a));

    TX(g, NOTE[0], 61, ny + 27, 0xffffff, 0.5, 0);
    TX(g, NOTE[1], 61, ny + 39, 0xffe082, 0.5, 0);
    TX(g, NOTE[2], 61, ny + 51, 0xffffff, 0.5, 0);

    R(g, 20, ny + 64, 82, 1, C(0x60, 0xe8c35a));
    TX(g, "\u00dcr\u00fcne t\u0131klay\u0131p", 61, ny + 70, 0x8c9bd6, 0.5, 0);
    TX(g, CONTACT + "'a haber", 61, ny + 80, 0x8c9bd6, 0.5, 0);
    TX(g, "verebilirsin", 61, ny + 90, 0x8c9bd6, 0.5, 0);

    brackets(g, 2, 2, PW - 4, PH - 4, 10, C(0x90, 0xe8c35a));

    TX(g, "\u2190 \u2192 \u2191 \u2193 gez \u2022 ENTER se\u00e7 \u2022 F favori \u2022 V g\u00f6r\u00fcn\u00fcm \u2022 BACKSPACE geri \u2022 ESC kapat", PW / 2, PH - 11, 0x4a557f, 0.5, 0);
}
```
