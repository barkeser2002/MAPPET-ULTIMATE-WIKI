# spatial_interference.js — enIyiBolge() (satır 330)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun içinde bulunduğu en şiddetli bölge: { z, y, L } veya null
function enIyiBolge(p, zonlar, regionVar)
{
    var pos = p.getPosition();
    var dim = Number(p.getDimension());
    var best = null;

    for (var i = 0; i < zonlar.length; i++)
    {
        var y = bolgeYakinlik(zonlar[i], pos, dim);

        if (y < 0) continue;

        var L = siddetHesapla(zonlar[i], y);

        if (best === null || L > best.L) best = { z: zonlar[i], y: y, L: L };
    }

    if (best === null && regionVar) best = { z: REGION_VARSAYILAN, y: 1, L: REGION_VARSAYILAN.sid };

    return best;
}
```
