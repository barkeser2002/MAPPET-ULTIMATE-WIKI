# athenaarena.js — page_dice() (satır 1709)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_dice.md)

```javascript
    var log = jget(st, NS + "dl", []);
    var mine = [];

    for (i = 0; i < log.length; i++)
    {
        if (log[i].n === X.name) mine.push(log[i]);
    }

    if (mine.length > 0)
    {
        head(col, "Son Zarlar\u0131m");

        for (i = 0; i < Math.min(5, mine.length); i++)
        {
            var o = mine[i];

            entry(col, {
                t1: ATTRN[o.a] + "  \u2192  " + o.r + (o.m ? " +" + o.m : "") + (o.x ? " " + o.x : "") + " = " + o.tot,
                c1: o.k === 3 ? 0xffd740 : (o.k === 4 ? 0xff5252 : 0xffffff),
                t2: (o.note ? clip(o.note, 36) + "  \u2022  " : "") + ago(o.t), h: 24,
                r1: o.dc ? (o.k === 1 || o.k === 3 ? "BA\u015eARILI" : "BA\u015eARISIZ") : "", rc: (o.k === 1 || o.k === 3) ? 0x69f0ae : 0xff8a80, rw: 64
            });
        }
    }
}
```
