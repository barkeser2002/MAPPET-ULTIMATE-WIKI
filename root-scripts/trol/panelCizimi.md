# trol.js — panelCizimi() (satır 265)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  1) HEDEF SEÇME EKRANI
// ---------------------------------------------------
function panelCizimi(ui, sol, ust, w, h, baslik, vurgu)
{
    var g = ui.graphics();

    g.rx(0.5, sol).ry(0.5, ust).wh(w, h);

    g.shadow(0, 0, w, h, 0x99000000, 0x00000000, 14);
    g.rect(0, 0, w, h, vurgu);
    g.gradient(3, 3, w - 6, h - 6, 0xFF141414, 0xFF2A1040);

    g.rect(3, 3, w - 6, 32, 0xAA000000);
    g.rect(3, 35, w - 6, 1, vurgu);
    g.text(baslik, w / 2, 12, 0xFFD54A, 0.5, 0);

    return g;
}
```
