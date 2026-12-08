# doom.js — enYakin() (satır 1782)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function enYakin(p, r, w, q, yaricap, haric)
{
    var L = cevre(p, r, w, q, yaricap);
    var en = null, enU = yaricap + 1;

    for (var i = 0; i < L.length; i++)
    {
        if (L[i].u >= enU || listede(haric, L[i].e)) continue;

        en = L[i].e;
        enU = L[i].u;
    }

    return en;
}
```
