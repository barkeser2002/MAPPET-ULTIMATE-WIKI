# zumrutpazariv2amasyali.js — similar() (satır 474)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ayni esyadan aktif ilanlarin piyasa ozeti (birim fiyat uzerinden)
function similar(all, id)
{
    var n = 0, sum = 0, min = 0;

    for (var i = 0; i < all.length; i++)
    {
        if (String(all[i].d) !== id) continue;

        var u = all[i].p / all[i].q;

        n++;
        sum += u;

        if (n === 1 || u < min) min = u;
    }

    return {n: n, min: min, avg: n > 0 ? sum / n : 0};
}
```
