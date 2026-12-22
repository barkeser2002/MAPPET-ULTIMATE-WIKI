# kilik.js — kartCiz() (satır 312)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek kart: kart zemini + cerceve + ust serit (cevrimici ise yesil, degilse mor)
function kartCiz(ui, x, y, cevrimici)
{
    var g = ui.graphics();

    var mor = argb(0xFF, 0x9B4DFF);
    var yesil = argb(0xFF, 0x4DFF9B);

    g.shadow(x, y, KART_W, KART_H, argb(0x55, cevrimici ? 0x4DFF9B : 0x9B4DFF), argb(0, 0x9B4DFF), 6);
    g.gradient(x, y, KART_W, KART_H, argb(0xEE, 0x241048), argb(0xEE, 0x0A0A1E));

    var kn = cevrimici ? yesil : mor;

    g.rect(x, y, KART_W, 1, kn);
    g.rect(x, y + KART_H - 1, KART_W, 1, kn);
    g.rect(x, y, 1, KART_H, kn);
    g.rect(x + KART_W - 1, y, 1, KART_H, kn);
}
```
