# athenaarena.js — page_dlog() (satır 1898)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_dlog.md)

```javascript
        entry(col, {
            t1: o.n + (o.cn !== o.n ? " (" + o.cn + ")" : "") + "  \u2022  " + ATTRN[o.a], c1: 0xffffff,
            t2: "zar " + o.r + (o.m ? " +" + o.m : "") + (o.x ? " " + o.x : "") + " = " + o.tot + (o.dc ? "  (hedef " + o.dc + ")" : "") + (o.note ? "  \u2022  " + clip(o.note, 24) : "") + "  \u2022  " + ago(o.t),
            r1: o.r === 20 ? "KR\u0130T\u0130K" : (o.r === 1 ? "ISKA" : ""), rc: o.r === 20 ? 0xffd740 : 0xff5252, rw: 50, h: 24
        });
    }

    pager(col, "dlog", rg);
}
```
