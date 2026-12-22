# kilik.js — panelCiz() (satır 283)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// Renkli, parlak arka plan: gradyan + neon cerceve + kose vurgulari
function panelCiz(ui)
{
    var g = ui.graphics();

    yer(g, 0, 0, W, H);

    g.shadow(0, 0, W, H, argb(0x77, 0xB040FF), argb(0, 0xB040FF), 10);
    g.gradient(0, 0, W, H, argb(0xF6, 0x12062A), argb(0xF6, 0x03040E));

    // Ust serit: mor -> camgobegi gecisli
    g.gradient(1, 1, W - 2, 34, argb(0xFF, 0x6A1FB8), argb(0xFF, 0x0E5F7A));
    g.rect(1, 35, W - 2, 1, argb(0xFF, 0x38E8FF));

    // Dis cerceve (neon)
    var cerceve = argb(0xFF, 0x9B4DFF);
    var cam = argb(0xFF, 0x38E8FF);

    g.rect(0, 0, W, 1, cerceve);
    g.rect(0, H - 1, W, 1, cerceve);
    g.rect(0, 0, 1, H, cerceve);
    g.rect(W - 1, 0, 1, H, cerceve);

    g.rect(0, 0, 18, 2, cam);
    g.rect(W - 18, 0, 18, 2, cam);
    g.rect(0, H - 2, 18, 2, cam);
    g.rect(W - 18, H - 2, 18, 2, cam);
}
```
