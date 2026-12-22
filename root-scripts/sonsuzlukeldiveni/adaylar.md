# sonsuzlukeldiveni.js — adaylar() (satır 318)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function adaylar(c, p, ayar)
{
    var ps = oyuncular(c);
    var kayit = tozKayitlari(c);
    var out = [];

    for (var i = 0; i < ps.length; i++)
    {
        var o = ps[i];
        var ad = lc(o.getName());

        if (o === p || ad === lc(p.getName())) continue;
        if (AYAR.korumali.indexOf(ad) >= 0) continue;
        if (kayit[ad]) continue;

        if (!ayar.yar)
        {
            try { var gm = o.getGameMode(); if (gm === 1 || gm === 3) continue; } catch (err) { }
        }

        out.push(o);
    }

    return out;
}
```
