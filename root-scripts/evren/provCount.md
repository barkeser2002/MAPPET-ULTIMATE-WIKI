# evren.js — provCount() (satır 517)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function provCount(f, map)
{
    var n = 0, k;

    for (k in map) if (map.hasOwnProperty(k) && map[k].o === f.id) n++;

    return n;
}
```
