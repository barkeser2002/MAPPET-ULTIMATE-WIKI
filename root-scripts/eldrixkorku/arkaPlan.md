# eldrixkorku.js — arkaPlan() (satır 2961)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](arkaPlan-2.md)

```javascript
function arkaPlan(ui)
{
    var m = MARJ;
    var g = ui.graphics();

    yer(g, -m, -m, W + 2 * m, H + 2 * m);

    // dış parıltı (mor + camgöbeği)
    g.shadow(m, m, W, H, argb(0x66, 0xA55BFF), argb(0, 0xA55BFF), m);
    g.shadow(m, m, W, H, argb(0x44, 0x38E8FF), argb(0, 0x38E8FF), 6);

    // gövde
    g.gradient(m, m, W, H, argb(0xF2, 0x150B27), argb(0xF2, 0x060211));

    // kenarlık
    var kenar = argb(0xFF, 0x8F4BE0);

    g.rect(m, m, W, 1, kenar);
    g.rect(m, m + H - 1, W, 1, kenar);
    g.rect(m, m, 1, H, kenar);
    g.rect(m + W - 1, m, 1, H, kenar);

    // köşe vurguları
    var cam = argb(0xFF, 0x38E8FF);

    g.rect(m, m, 14, 2, cam);
    g.rect(m, m, 2, 14, cam);
    g.rect(m + W - 14, m, 14, 2, cam);
    g.rect(m + W - 2, m, 2, 14, cam);
    g.rect(m, m + H - 2, 14, 2, cam);
    g.rect(m, m + H - 14, 2, 14, cam);
    g.rect(m + W - 14, m + H - 2, 14, 2, cam);
    g.rect(m + W - 2, m + H - 14, 2, 14, cam);

    // başlık şeridi
    g.gradient(m + 1, m + 1, W - 2, 26, argb(0xFF, 0x2A1450), argb(0xFF, 0x150A2A));
    g.rect(m + 1, m + 27, W - 2, 1, cam);

    // kromatik sapmalı başlık
    var baslik = "REFLECTION OF REALITY";

    g.text(baslik, m + 13, m + 9, argb(0xFF, 0xFF3EC8));
    g.text(baslik, m + 15, m + 9, argb(0xFF, 0x38E8FF));
    g.text(baslik, m + 14, m + 9, argb(0xFF, 0xFFFFFF));
    g.text("L I K H A", m + 146, m + 9, argb(0xFF, 0xA55BFF));
    g.text("v2  •  Gerçekliğin Yansıması", m + W - 12, m + 9, argb(0xFF, 0xB9A7E8), 1, 0);

    // gövde panelleri
    var solW = 114, sagX = CX - 3, sagW = (W - 8) - sagX + 1;
```
