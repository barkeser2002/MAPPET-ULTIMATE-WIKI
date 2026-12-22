# evren.js — troopsOf() (satır 508)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function troopsOf(f, map)
{
    var n = 0, k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) n += map[k].tr;

    return n;
}
```
