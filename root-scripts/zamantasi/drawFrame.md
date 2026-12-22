# zamantasi.js — drawFrame() (satır 1526)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawFrame(ui)
{
    var g = ui.graphics();

    pos(g, 0, 0, PW, PH);

    g.shadow(0, 0, PW, PH, argb(160, 0, 0, 0), argb(0, 0, 0, 0), 14);
    g.gradient(0, 0, PW, PH, argb(247, 6, 22, 14), argb(247, 10, 40, 24));

    g.rect(0, 0, PW, 1, K_BORDER);
    g.rect(0, PH - 1, PW, 1, K_BORDER);
    g.rect(0, 0, 1, PH, K_BORDER);
    g.rect(PW - 1, 0, 1, PH, K_BORDER);

    g.rect(0, 0, 10, 2, K_GOLD); g.rect(0, 0, 2, 10, K_GOLD);
    g.rect(PW - 10, 0, 10, 2, K_GOLD); g.rect(PW - 2, 0, 2, 10, K_GOLD);
    g.rect(0, PH - 2, 10, 2, K_GOLD); g.rect(0, PH - 10, 2, 10, K_GOLD);
    g.rect(PW - 10, PH - 2, 10, 2, K_GOLD); g.rect(PW - 2, PH - 10, 2, 10, K_GOLD);

    g.gradient(1, 1, PW - 2, 28, argb(255, 22, 110, 52), argb(255, 8, 48, 24));
    g.rect(1, 29, PW - 2, 1, argb(255, 90, 160, 60));

    drawGem(g, 18, 15);

    g.text("ZAMAN TAŞI", 34, 6, K_GOLD);
    g.text("Eye of Agamotto  -  Strange", 34, 17, K_DIM);

    g.rect(6, 34, 88, 176, argb(90, 0, 0, 0));
    g.rect(6, 214, PW - 12, 16, argb(130, 0, 0, 0));
    g.rect(97, 34, 1, 176, argb(120, 40, 140, 70));

    g.text("1-4 Sekmeler    Enter Ana eylem    R Geri sar    Esc Kapat", PW / 2, 234, argb(255, 100, 130, 105), 0.5, 0);

    return g;
}
```
