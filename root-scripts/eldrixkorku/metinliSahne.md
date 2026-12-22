# eldrixkorku.js — metinliSahne() (satır 2143)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Düz renkli, metinli sahte sistem ekranları (ban, bağlantı kopması, çökme)
function metinliSahne(ui, arka, baslik, satirlar, dugme)
{
    tamGrafik(ui).gradient(argb(0xFF, arka[0]), argb(0xFF, arka[1]));

    var toplam = satirlar.length * 12 + 56;
    var y0 = -toplam / 2;

    ortaEtiket(ui, baslik, y0, 0xFFFFFF, 420);

    for (var k = 0; k < satirlar.length; k++)
    {
        ortaEtiket(ui, satirlar[k], y0 + 26 + k * 12, 0xDDDDDD, 420);
    }

    if (dugme)
    {
        var b = ui.button(dugme).id("tamam");

        b.rx(0.5).ry(0.5, Math.round(y0 + 36 + satirlar.length * 12 + 12)).wh(200, 20).anchor(0.5, 0.5);
    }
}
```
