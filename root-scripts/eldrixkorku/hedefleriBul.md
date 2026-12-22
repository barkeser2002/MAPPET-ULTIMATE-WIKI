# eldrixkorku.js — hedefleriBul() (satır 2449)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kod ("@bak", "@yakin", "@herkes" veya oyuncu adı) -> oyuncu adları
function hedefleriBul(c, ben, kod)
{
    var sonuc = [];
    var benAd = kucuk(ben.getName());
    var i;

    if (kod === "@bak")
    {
        var r = ben.rayTrace(BAKIS_MESAFESI);

        if (r.isEntity())
        {
            var en = r.getEntity();

            if (en !== null && en !== undefined && en.isPlayer()) sonuc.push(String(en.getName()));
        }

        return sonuc;
    }

    var l = tumOyuncular(c);

    if (kod === "@yakin")
    {
        for (i = 0; i < l.length; i++)
        {
            if (kucuk(l[i].getName()) !== benAd && ben.isEntityInRadius(l[i], YAKIN_MESAFE)) sonuc.push(String(l[i].getName()));
        }
    }
    else if (kod === "@herkes")
    {
        for (i = 0; i < l.length; i++)
        {
            if (kucuk(l[i].getName()) !== benAd) sonuc.push(String(l[i].getName()));
        }
    }
    else
    {
        var o = oyuncuBul(c, kod);

        if (o !== null) sonuc.push(String(o.getName()));
    }

    return sonuc;
}
```
