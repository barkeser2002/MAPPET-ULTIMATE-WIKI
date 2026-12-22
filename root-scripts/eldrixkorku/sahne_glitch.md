# eldrixkorku.js — sahne_glitch() (satır 1954)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Glitch: renkli bozulma, tarama çizgileri, bozuk yazılar
function sahne_glitch(ui, i, n, tohum, metin)
{
    var r = rng(tohum + i * 977);
    var renkler = [0x00FFFF, 0xFF00FF, 0xFFFFFF, 0xFF2040, 0x40FF80];
    var k;

    if (r() < 0.55) tamGrafik(ui).rect(argb(Math.round(30 + r() * 50), renkler[Math.floor(r() * 2)]));

    for (k = 0; k < 14; k++)
    {
        var g = ui.graphics();

        g.rx(r()).ry(r()).wh(Math.round(10 + r() * 150), Math.round(2 + r() * 14));
        g.rect(argb(Math.round(90 + r() * 110), renkler[Math.floor(r() * renkler.length)]));
    }

    for (k = 0; k < 5; k++)
    {
        var sc = ui.graphics();

        sc.rx(0).ry(r()).rw(1).h(Math.round(1 + r() * 3));
        sc.rect(argb(Math.round(70 + r() * 90), renkler[Math.floor(r() * renkler.length)]));
    }

    var bozuk = ["#@!%&*?", "01101001", "NULL NULL", "X_X_X_X", "REALITY.EXE", "??????"];

    for (k = 0; k < 4; k++)
    {
        var l = ui.label(S + "k" + bozuk[Math.floor(r() * bozuk.length)] + S + "r " + bozuk[Math.floor(r() * bozuk.length)]);

        l.rx(r()).ry(r()).wh(130, 12);
        l.color(renkler[Math.floor(r() * renkler.length)]);
    }
}
```
