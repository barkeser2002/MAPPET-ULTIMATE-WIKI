# arcade.js — drawFrame() (satır 95)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ortak ust serit (baslik + renkli cizgiler)
function drawFrame(g, w, h, title, stripes, headH)
{
    var hh = headH || 28;

    g.shadow(4, 4, w - 8, h - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    R(g, 0, 0, w, h, C(0xf8, 0x0a0d14));
    GR(g, 0, 0, w, hh, C(0xff, 0x1d2838), C(0xf8, 0x0a0d14));

    for (var i = 0; i < stripes.length; i++) R(g, 0, hh + i, w, 1, C(0xff, stripes[i]));

    if (title) TX(g, title, Math.floor(w / 2), 10, 0xffffff, 0.5, 0);
}
```
