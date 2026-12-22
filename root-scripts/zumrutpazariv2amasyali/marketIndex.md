# zumrutpazariv2amasyali.js — marketIndex() (satır 494)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// tum esyalar icin piyasa ozeti, tek geciste: { esyaId: {n, sum, min} }
function marketIndex(all)
{
    var m = {};

    for (var i = 0; i < all.length; i++)
    {
        var k = String(all[i].d);
        var u = all[i].p / all[i].q;

        if (!m[k]) m[k] = {n: 0, sum: 0, min: u};

        m[k].n++;
        m[k].sum += u;

        if (u < m[k].min) m[k].min = u;
    }

    return m;
}
```
