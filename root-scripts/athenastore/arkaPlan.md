# athenastore.js — arkaPlan() (satır 507)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](arkaPlan-2.md)

```javascript
// Sabit dekor: çerçeve, başlık, baykuş, paneller, not şeridi
function arkaPlan(ui, ssatici)
{
    var m = MARJ;
    var g = ui.graphics();
    var i;

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    // dış parıltı (altın + camgöbeği)
    g.shadow(m, m, W, H, argb(0x66, 0xE8B84A), argb(0, 0xE8B84A), m);
    g.shadow(m, m, W, H, argb(0x40, 0x3FD0C9), argb(0, 0x3FD0C9), 6);

    // gövde
    g.gradient(m, m, W, H, ARKA_A, ARKA_B);

    // çift altın çerçeve
    g.rect(m, m, W, 1, ALTIN);
    g.rect(m, m + H - 1, W, 1, ALTIN);
    g.rect(m, m, 1, H, ALTIN);
    g.rect(m + W - 1, m, 1, H, ALTIN);
    g.rect(m + 3, m + 3, W - 6, 1, ALTIN_KOYU);
    g.rect(m + 3, m + H - 4, W - 6, 1, ALTIN_KOYU);
    g.rect(m + 3, m + 3, 1, H - 6, ALTIN_KOYU);
    g.rect(m + W - 4, m + 3, 1, H - 6, ALTIN_KOYU);

    // köşe süsleri
    var kose = [[m, m], [m + W - 7, m], [m, m + H - 7], [m + W - 7, m + H - 7]];

    for (i = 0; i < 4; i++)
    {
        g.rect(kose[i][0], kose[i][1], 7, 7, ALTIN);
        g.rect(kose[i][0] + 2, kose[i][1] + 2, 3, 3, ARKA_B);
    }

    // başlık şeridi
    g.gradient(m + 4, m + 4, W - 8, 32, argb(0xFF, 0x1B2A55), argb(0xFF, 0x0B1226));
    g.rect(m + 4, m + 36, W - 8, 1, ALTIN);
    g.rect(m + 4, m + 37, W - 8, 1, ALTIN_KOYU);

    // Yunan "dentil" frizi
    for (i = m + 8; i < m + W - 12; i += 8)
    {
        g.rect(i, m + 39, 4, 2, ALTIN_KOYU);
    }

    // baykuş + piksel başlık
    desenCiz(g, BAYKUS, {
        G: ALTIN, D: ALTIN_ORTA, W: argb(0xFF, 0xFFFFFF), K: argb(0xFF, 0x101018), B: argb(0xFF, 0xF08A2E)
    }, m + 12, m + 7, 2);
```
