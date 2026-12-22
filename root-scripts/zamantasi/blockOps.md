# zamantasi.js — blockOps() (satır 433)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function blockOps()
{
    var budget = PER_TICK;
    var i = 0;

    while (i < applyB.length && budget > 0)
    {
        var b = applyB[i];
        var ex = PL[b.owner];

        if (ex === undefined) { i++; continue; }

        while (b.idx < b.items.length && budget > 0)
        {
            var it = b.items[b.idx];

            if (gt < b.start + it.off) break;

            applyItem(ex, b, it);
            b.idx++;
            budget--;
        }

        if (b.idx >= b.items.length) applyB.splice(i, 1);
        else i++;
    }

    i = 0;

    while (i < revertB.length && budget > 0)
    {
        var rb = revertB[i];
        var rex = PL[rb.owner];

        if (rex === undefined || (!rb.imm && gt < rb.base)) { i++; continue; }

        while (rb.idx < rb.items.length && budget > 0)
        {
            var ri = rb.items[rb.idx];

            if (!rb.imm && gt < rb.base + ri.off) break;

            revertItem(rex, rb, ri);
            rb.idx++;
            budget--;
        }

        if (rb.idx >= rb.items.length) revertB.splice(i, 1);
        else i++;
    }
}
```
