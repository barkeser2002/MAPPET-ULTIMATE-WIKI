# evren.js — bestSource() (satır 722)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// hedefe bitişik, en çok askerli kendi bölgen
function bestSource(map, f, target)
{
    var adj = neighbors(target), best = -1, i;

    for (i = 0; i < adj.length; i++)
    {
        var e = map[adj[i]];

        if (e && e.o === f.id && (best < 0 || e.tr > map[best].tr)) best = adj[i];
    }

    return best;
}
```
