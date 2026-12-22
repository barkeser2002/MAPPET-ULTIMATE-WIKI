# eldrixkorku.js — sahne_catlak() (satır 2102)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Çatlak ekran: merkezden yayılan çatlaklar
function sahne_catlak(ui, i, n, tohum, metin)
{
    var r = rng(tohum);
    var ix = 0.3 + r() * 0.4, iy = 0.3 + r() * 0.4;
    var adimlar = Math.min(60, (i + 1) * 9);

    tamGrafik(ui).rect(argb(0x22, 0x000000));

    var g = ui.graphics();

    g.rx(ix).ry(iy).wh(400, 300).anchor(0.5, 0.5);

    for (var arm = 0; arm < 9; arm++)
    {
        var ra = rng(tohum + arm * 131);
        var a = ra() * Math.PI * 2;
        var x = 200, y = 150;

        for (var s = 0; s < adimlar; s++)
        {
            if (ra() < 0.15) a += (ra() - 0.5) * 1.2;

            x += Math.cos(a) * 3;
            y += Math.sin(a) * 3;
            g.rect(Math.round(x), Math.round(y), 2, 2, argb(0xDD, 0xFFFFFF));
        }
    }

    g.rect(195, 145, 10, 10, argb(0xFF, 0xFFFFFF));
    g.rect(192, 148, 16, 4, argb(0xAA, 0xFFFFFF));
}
```
