# eldrixkorku.js — sahne_gozler() (satır 2005)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Gözler: karanlıkta bir bir açılan kızıl gözler
function sahne_gozler(ui, i, n, tohum, metin)
{
    var adet = Math.min(n - 1, i + 1);
    var r = rng(tohum);

    tamGrafik(ui).rect(argb(0xE0, 0x000000));

    for (var k = 0; k < adet; k++)
    {
        var g = ui.graphics();

        g.rx(0.06 + r() * 0.88).ry(0.1 + r() * 0.8).wh(40, 26);
        g.shadow(10, 8, 20, 10, argb(0x77, 0xFF0000), argb(0, 0xFF0000), 6);
        g.rect(13, 11, 5, 3, argb(0xFF, 0xFF3030));
        g.rect(22, 11, 5, 3, argb(0xFF, 0xFF3030));
    }
}
```
