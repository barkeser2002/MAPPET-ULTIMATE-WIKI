# eldrixkorku.js — zamanla() (satır 1772)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir eylemi, belirli tick sonra tüm hedefler için çalıştırır
function zamanla(c, tick, hedefler, ey, sonuclar)
{
    var hemen = (Math.round(tick) <= 0);

    sonra(c, tick, function (e)
    {
        for (var k = 0; k < hedefler.length; k++)
        {
            try
            {
                var r = eylemYurut(e, hedefler[k], ey);

                // Yalnızca hemen çalışan eylemlerin sonucu durum satırına yansıtılabilir
                if (hemen && sonuclar !== undefined) sonuclar.push(String(r));
            }
            catch (err)
            {
                hataBildir(e, "eylem:" + ey.t, err);
            }
        }
    });
}
```
