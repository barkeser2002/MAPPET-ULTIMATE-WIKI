# YaziStiliByPolat.js — panelCiz() (satır 48)

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tum panel govdesi: tek grafik katmani, butonlar ve yazilar bunun ustune gelir
function panelCiz(ui, sec)
{
    var g = ui.graphics();

    yer(g, 0, 0, GUI_W, GUI_H);

    // Dis parilti + govde
    g.shadow(0, 0, GUI_W, GUI_H, argb(0x66, 0xB01818), argb(0, 0xB01818), 8);
    g.gradient(0, 0, GUI_W, GUI_H, argb(0xF4, 0x1A0606), argb(0xF4, 0x060202));

    // Kenarlik + kose vurgulari
    var kenar = argb(0xFF, 0x8A1414);
    var vurgu = argb(0xFF, 0xFF4040);

    g.rect(0, 0, GUI_W, 1, kenar);
    g.rect(0, GUI_H - 1, GUI_W, 1, kenar);
    g.rect(0, 0, 1, GUI_H, kenar);
    g.rect(GUI_W - 1, 0, 1, GUI_H, kenar);
    g.rect(0, 0, 16, 2, vurgu);
    g.rect(GUI_W - 16, 0, 16, 2, vurgu);
    g.rect(0, GUI_H - 2, 16, 2, vurgu);
    g.rect(GUI_W - 16, GUI_H - 2, 16, 2, vurgu);

    // Baslik seridi
    g.gradient(1, 1, GUI_W - 2, 34, argb(0xFF, 0x7A1212), argb(0xFF, 0x3A0808));
    g.rect(1, 35, GUI_W - 2, 1, argb(0xFF, 0xB01818));

    // Kartlar
    for (var i = 0; i < KARTLAR.length; i++)
    {
        var k = KARTLAR[i];
        var secili = (k.anahtar === sec);
        var x = 14, w = GUI_W - 28, h = 46;

        if (secili) g.shadow(x, k.y, w, h, argb(0x88, k.vurgu), argb(0, k.vurgu), 8);

        g.gradient(x, k.y, w, h, argb(0xEE, 0x140A0A), argb(0xEE, 0x080404));

        var cerceve = secili ? argb(0xFF, k.vurgu) : argb(0x77, 0x3A3A44);

        g.rect(x, k.y, w, 1, cerceve);
        g.rect(x, k.y + h - 1, w, 1, cerceve);
        g.rect(x, k.y, 1, h, cerceve);
        g.rect(x + w - 1, k.y, 1, h, cerceve);

        // Sol serit (kart rengi)
        g.rect(x, k.y, 4, h, argb(0xFF, k.renk));
    }

    // Alt serit
    g.rect(1, GUI_H - 26, GUI_W - 2, 1, argb(0xFF, 0x3A0A0A));
}
```
