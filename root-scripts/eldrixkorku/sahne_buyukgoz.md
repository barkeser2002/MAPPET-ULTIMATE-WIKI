# eldrixkorku.js — sahne_buyukgoz() (satır 2024)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Büyük göz: karanlıkta ekranın ortasında yavaşça açılan, göz kırpan dev göz
function sahne_buyukgoz(ui, i, n, tohum, metin)
{
    var s = 12;
    var cw = 13 * s, ch = 7 * s;
    var ac = Math.min(1, (i + 1) / 6);

    if (i >= 9 && i % 15 === 0) ac = 0.12;      // göz kırpma

    tamGrafik(ui).rect(argb(0xF2, 0x000000));

    var g = ui.graphics();

    g.rx(0.5).ry(0.5).wh(cw + 60, ch + 60).anchor(0.5, 0.5);
    g.shadow(30, 30, cw, ch, argb(0x77, 0xFF0000), argb(0, 0xFF0000), 26);

    pikselCiz(g, [
        "....BBBBB....",
        "..BBWWWWWBB..",
        ".BWWWYYYWWWB.",
        "BWWWYYKYYWWWB",
        ".BWWWYYYWWWB.",
        "..BBWWWWWBB..",
        "....BBBBB...."
    ], { B: argb(0xFF, 0x3A0000), W: argb(0xFF, 0xFFD6D6), Y: argb(0xFF, 0xFF2A2A), K: argb(0xFF, 0x000000) }, 30, 30, s);

    // göz kapakları
    var lid = Math.round((1 - ac) * 3.6 * s);

    if (lid > 0)
    {
        g.rect(30, 30, cw, lid, argb(0xFF, 0x000000));
        g.rect(30, 30 + ch - lid, cw, lid, argb(0xFF, 0x000000));
    }
}
```
