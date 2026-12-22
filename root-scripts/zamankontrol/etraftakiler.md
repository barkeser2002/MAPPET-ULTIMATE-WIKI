# zamankontrol.js — etraftakiler() (satır 350)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Etkilenecek varlıkları döndürür. sahipAd ve kendim: operatör kendini etkileyip etkilemeyeceği
function etraftakiler(c, dunya, merkez, yaricap, sahipAd, kendim, sadeceYasayan)
{
    var lst = istisnaListesi(c);
    var ham = liste(dunya.getEntities(merkez.x, merkez.y, merkez.z, yaricap));
    var sonuc = [];
    var sahipKucuk = sahipAd ? lc(sahipAd) : "";

    for (var i = 0; i < ham.length; i++)
    {
        var e = ham[i];

        if (!e) continue;
        if (sadeceYasayan && !e.isLivingBase()) continue;

        if (e.isPlayer())
        {
            if (istisnaMi(e, lst)) continue;
            if (!kendim && lc(e.getName()) === sahipKucuk) continue;
        }
        else if (e.isNpc() || e.isLivingBase())
        {
            if (istisnaMi(e, lst)) continue;
        }

        sonuc.push(e);
    }

    return sonuc;
}
```
