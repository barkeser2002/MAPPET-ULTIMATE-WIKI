# athenaarena.js — page_hist() (satır 1847)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_hist(X, col)
{
    var arr = jget(X.st, NS + "h." + X.uid, []);

    head(col, "Ge\u00e7mi\u015fim");

    if (arr.length === 0)
    {
        line(col, "Hen\u00fcz tamamlanm\u0131\u015f bir ma\u00e7\u0131n yok.", 0x78909c);

        return;
    }

    var rg = prange(X, "hist", arr.length, 6);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = arr[i];

        entry(col, {
            t1: (o.w ? "ZAFER" : "YEN\u0130LG\u0130") + "  vs  " + o.op, c1: o.w ? 0x69f0ae : 0xff8a80,
            t2: MODES[o.m].n + "  \u2022  " + o.rd + " raunt  \u2022  " + clip(o.y, 24) + "  \u2022  " + ago(o.t), c2: MODES[o.m].c,
            r1: o.d ? (o.d > 0 ? "+" : "") + o.d : "-", rc: o.d > 0 ? 0x69f0ae : (o.d < 0 ? 0xff8a80 : 0x90a4ae), rw: 40, h: 24
        });
    }

    pager(col, "hist", rg);
}
```
