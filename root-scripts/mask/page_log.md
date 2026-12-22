# mask.js — page_log() (satır 1045)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_log(X, col)
{
    var arr = jget(X.st, NS + "log", []);
    var names = {seal: "M\u00dcH\u00dcR", unseal: "M\u00dcH\u00dcR KALDIRILDI", stun: "\u00c7ARPTI"};
    var cols = {seal: 0xce93d8, unseal: 0xff8a80, stun: 0xffc857};

    head(col, "Kay\u0131tlar");

    if (arr.length === 0)
    {
        line(col, "Hen\u00fcz kay\u0131t yok.", 0x78909c);

        return;
    }

    var rg = prange(X, "log", arr.length, 7);

    for (var i = rg.from; i < rg.to; i++)
    {
        var o = arr[i];

        entry(col, {
            t1: o.by + (o.tg ? "  \u2192  " + o.tg : ""), c1: 0xffffff,
            t2: fmtDate(o.t) + "  \u2022  " + o.n,
            r1: names[o.k], rc: cols[o.k], rw: 110, h: 24
        });
    }

    pager(col, "log", rg);
}
```
