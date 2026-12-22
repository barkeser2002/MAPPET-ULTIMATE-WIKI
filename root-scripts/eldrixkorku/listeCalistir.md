# eldrixkorku.js — listeCalistir() (satır 1798)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Eylem listesini zaman çizelgesi olarak oynatır.
// Her eylemin "gec" değeri, bir önceki eylemden sonraki bekleme süresidir (sn).
// Dönüş: toplam süre (sn)
function listeCalistir(c, hedefler, eylemler, sonuclar)
{
    var t = 0;

    for (var i = 0; i < eylemler.length; i++)
    {
        var ey = tamamla(eylemler[i]);

        t += Math.round(say(ey.p.gec, 0) * 20);
        zamanla(c, t, hedefler, ey, sonuclar);
    }

    return t / 20;
}
```
