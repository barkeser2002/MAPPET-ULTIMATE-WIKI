# trol.js — cevrimiciIsimler() (satır 147)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Çevrimiçi oyuncu isimleri (haric: listeden çıkarılacak isim)
function cevrimiciIsimler(c, haric)
{
    var out = [];
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        var ad = String(liste[i].getName());

        if (ad !== haric) out.push(ad);
    }

    return out;
}
```
