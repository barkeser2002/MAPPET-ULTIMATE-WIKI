# athenaarena2.js — artData() (satır 419)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function artData(key, fine)
{
    var ck = key + (fine ? "d" : "c");

    if (CACHE[ck]) return CACHE[ck];

    var t = THUMBS[key], pal = [], rects = [], i;
    var pl = fine ? t.dp : t.cp, rs = fine ? t.dr : t.cr;

    for (i = 0; i < pl.length; i++) pal.push(parseInt(pl[i], 16) | 0);

    var parts = rs.split(";");

    for (i = 0; i < parts.length; i++)
    {
        var q = parts[i].split(",");

        rects.push([Number(q[0]), Number(q[1]), Number(q[2]), Number(q[3]), Number(q[4])]);
    }

    CACHE[ck] = { pal: pal, rects: rects };

    return CACHE[ck];
}
```
