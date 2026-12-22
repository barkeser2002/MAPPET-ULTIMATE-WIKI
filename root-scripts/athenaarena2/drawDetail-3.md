# athenaarena2.js — drawDetail() (satır 656)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](drawDetail-2.md)

```javascript
    R(g, x0 - 1, ny - 1, 158, nh + 2, C(0xc0, 0xe8c35a));
    GR(g, x0, ny, 156, nh, C(0xff, 0x2d2611), C(0xff, 0x0f0c06));
    R(g, x0, ny, 156, 2, C(0xff, 0xffe9a8));
    GR(g, x0, ny, 156, 16, C(0x40, 0xe8c35a), C(0x00, 0xe8c35a));
    brackets(g, x0 + 3, ny + 3, 150, nh - 6, 5, C(0x90, 0xffe9a8));
    TX(g, "\u25c6  N O T  \u25c6", x0 + 78, ny + 5, 0xffe9a8, 0.5, 0);
    TX(g, NOTE[0], x0 + 78, ny + 15, 0xffffff, 0.5, 0);
    TX(g, NOTE[1] + " " + NOTE[2], x0 + 78, ny + 25, 0xffe082, 0.5, 0);

    // bildir butonu
    var nb = D_NOTIFY;

    R(g, nb[0] - 1, nb[1] - 1, nb[2] + 2, nb[3] + 2, C(0xff, 0x8a6a14));
    GR(g, nb[0], nb[1], nb[2], nb[3], C(0xff, 0xf7dc88), C(0xff, 0xc79a28));
    R(g, nb[0], nb[1], nb[2], 1, C(0xff, 0xfff3c4));
    GR(g, nb[0], nb[1], nb[2], 9, C(0x50, 0xffffff), C(0x00, 0xffffff));
    TX(g, CONTACT + "'a Bildir", nb[0] + nb[2] / 2, nb[1] + 7, 0x2b1d00, 0.5, 0);
}
```
