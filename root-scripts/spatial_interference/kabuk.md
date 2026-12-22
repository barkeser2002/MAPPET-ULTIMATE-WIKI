# spatial_interference.js — kabuk() (satır 1259)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kabuk-2.md)

```javascript
// Çerçeve, başlık, tarama çizgileri
function kabuk(X)
{
    var ui = X.ui;
    var m = MARJ;
    var g = ui.graphics();
    var i;

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    g.shadow(m, m, W, H, argb(0x66, 0x00F5FF), argb(0, 0x00F5FF), m);
    g.shadow(m, m, W, H, argb(0x44, 0xFF2BD6), argb(0, 0xFF2BD6), 6);
    g.gradient(m, m, W, H, ZEMIN_A, ZEMIN_B);

    // çerçeve
    g.rect(m, m, W, 1, CYAN);
    g.rect(m, m + H - 1, W, 1, CYAN);
    g.rect(m, m, 1, H, CYAN);
    g.rect(m + W - 1, m, 1, H, CYAN);
    g.rect(m + 3, m + 3, W - 6, 1, argb(0x55, 0xFF2BD6));
    g.rect(m + 3, m + H - 4, W - 6, 1, argb(0x55, 0xFF2BD6));

    // köşe işaretleri
    var kose = [[m, m], [m + W - 10, m], [m, m + H - 10], [m + W - 10, m + H - 10]];

    for (i = 0; i < 4; i++)
    {
        g.rect(kose[i][0], kose[i][1], 10, 2, MAGENTA);
        g.rect(kose[i][0], kose[i][1], 2, 10, MAGENTA);
    }

    // başlık şeridi
    g.gradient(m + 4, m + 4, W - 8, 30, argb(0xFF, 0x0B1A26), argb(0xFF, 0x050A10));
    g.rect(m + 4, m + 34, W - 8, 1, CYAN);

    // bozuk bantlar (sabit tohum: her seferinde aynı)
    var r = rng(4242);

    for (i = 0; i < 10; i++)
    {
        g.rect(m + 8 + Math.floor(r() * (W - 60)), m + 6 + Math.floor(r() * 24), 8 + Math.floor(r() * 40), 1 + Math.floor(r() * 2), argb(0x44, i % 2 === 0 ? 0x00F5FF : 0xFF2BD6));
    }

    // kromatik sapmalı başlık
    var bas = "SPATIAL INTERFERENCE";
```
