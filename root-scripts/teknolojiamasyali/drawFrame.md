# teknolojiamasyali.js — drawFrame() (satır 1278)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawFrame(ui)
{
    var g = ui.graphics();

    pos(g, 0, 0, PW, PH);

    g.shadow(0, 0, PW, PH, argb(170, 0, 0, 0), argb(0, 0, 0, 0), 14);
    g.gradient(0, 0, PW, PH, argb(248, 4, 12, 22), argb(248, 8, 26, 42));

    // tarama çizgileri
    for (var y = 31; y < PH - 2; y += 4) g.rect(1, y, PW - 2, 1, argb(14, 0, 255, 255));

    g.rect(0, 0, PW, 1, K_BORDER);
    g.rect(0, PH - 1, PW, 1, K_BORDER);
    g.rect(0, 0, 1, PH, K_BORDER);
    g.rect(PW - 1, 0, 1, PH, K_BORDER);

    // köşe vurguları
    g.rect(0, 0, 12, 2, K_MAG); g.rect(0, 0, 2, 12, K_MAG);
    g.rect(PW - 12, 0, 12, 2, K_MAG); g.rect(PW - 2, 0, 2, 12, K_MAG);
    g.rect(0, PH - 2, 12, 2, K_MAG); g.rect(0, PH - 12, 2, 12, K_MAG);
    g.rect(PW - 12, PH - 2, 12, 2, K_MAG); g.rect(PW - 2, PH - 12, 2, 12, K_MAG);

    g.gradient(1, 1, PW - 2, 28, argb(255, 10, 70, 100), argb(255, 4, 24, 40));
    g.rect(1, 29, PW - 2, 1, argb(255, 30, 160, 200));

    drawNode(g, 18, 15);

    g.text("TEKNOLOJİK HAKİMİYET", 34, 6, K_CYAN);
    g.text("NEURAL LINK  //  ONLINE", 34, 17, K_MAG);

    g.rect(6, 34, 88, 176, argb(100, 0, 0, 0));
    g.rect(6, 214, PW - 12, 16, argb(140, 0, 0, 0));
    g.rect(97, 34, 1, 176, argb(120, 20, 150, 190));

    g.text("1-5 Sekmeler    Enter Ana eylem    R Tara    Esc Kapat", PW / 2, 234, argb(255, 90, 125, 140), 0.5, 0);

    return g;
}
```
