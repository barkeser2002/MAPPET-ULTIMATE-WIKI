# HologramMenu.js — cizPanel() (satır 59)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](cizPanel.md) · [sonraki](cizPanel-3.md)

```javascript
        { label1: "ACTIVATE",   label2: "SHIELD",     renk: 0xff00ff88, bg: 0xff051a0a },
        { label1: "CALL",       label2: "GUARD",      renk: 0xff00cfff, bg: 0xff05101a },
        { label1: "COMPANY",    label2: "UNLOCKDOWN", renk: 0xff88ff44, bg: 0xff0a1a05 },
        { label1: "DEACTIVATE", label2: "SHIELD",     renk: 0xffffaa00, bg: 0xff1a1005 },
        { label1: "UNCALL",     label2: "GUARD",      renk: 0xff888888, bg: 0xff0f0f0f }
    ];

    for (var i = 0; i < 6; i++)
    {
        var b = butonlar[i];
        var bx = startX + i * (btnW + gap);
        var by = btnY;

        // Arka plan
        panel.rect(bx, by, btnW, btnH, b.bg);
        panel.gradient(bx, by, btnW, btnH/2, 0xff020a12, b.bg);

        // Çerçeve
        panel.rect(bx, by, btnW, 2, b.renk);
        panel.rect(bx, by+btnH-2, btnW, 2, b.renk);
        panel.rect(bx, by, 2, btnH, b.renk);
        panel.rect(bx+btnW-2, by, 2, btnH, b.renk);

        // Köşe süslemeleri
        panel.rect(bx, by, 12, 2, 0xffffffff);
        panel.rect(bx, by, 2, 12, 0xffffffff);
        panel.rect(bx+btnW-12, by, 12, 2, 0xffffffff);
        panel.rect(bx+btnW-2, by, 2, 12, 0xffffffff);
        panel.rect(bx, by+btnH-2, 12, 2, 0xffffffff);
        panel.rect(bx, by+btnH-12, 2, 12, 0xffffffff);
        panel.rect(bx+btnW-12, by+btnH-2, 12, 2, 0xffffffff);
        panel.rect(bx+btnW-2, by+btnH-12, 2, 12, 0xffffffff);

        // İkon kutusu (üstte)
        panel.rect(bx+18, by+12, 72, 72, 0xff010810);
        panel.rect(bx+18, by+12, 72, 2, b.renk);
        panel.rect(bx+18, by+12, 2, 72, b.renk);
        panel.rect(bx+88, by+12, 2, 72, b.renk);
```
