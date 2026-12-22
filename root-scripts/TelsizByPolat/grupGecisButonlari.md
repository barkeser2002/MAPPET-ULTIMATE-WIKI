# TelsizByPolat.js — grupGecisButonlari() (satır 315)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sağ üst köşedeki grup geçiş butonları ("Grup 1", "Grup 2"...)
function grupGecisButonlari(c, ui, isim, aktifGid)
{
    var liste = gruplarim(c, isim).slice(0, MAKS_GRUP_SAYISI);
    var n = liste.length;

    for (var i = 0; i < n; i++)
    {
        var b = ui.button("Grup " + (i + 1));

        b.id("gec_" + liste[i]);
        b.rx(1, -(n - i) * 62).ry(0, 5).wh(60, 20);

        if (String(liste[i]) === String(aktifGid))
        {
            b.background(0x22aa22);
        }
    }
}
```
