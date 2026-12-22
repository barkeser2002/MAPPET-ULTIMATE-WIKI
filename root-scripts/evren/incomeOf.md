# evren.js — incomeOf() (satır 494)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function incomeOf(f, map)
{
    var inc = 0, k;

    for (k in map)
    {
        if (!map.hasOwnProperty(k) || map[k].o !== f.id) continue;

        inc += TERRAIN[MD().tiles[Number(k)].t].inc + (map[k].cp ? 10 : 0) + map[k].fo * 2;
    }

    return inc;
}
```
