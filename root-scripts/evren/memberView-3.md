# evren.js — memberView() (satır 1861)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](memberView-2.md)

```javascript
        S.text(SS + "lBa\u015fvurular (" + f.rq.length + ")", RX, ry, f.rq.length ? TH.orange : TH.dim);

        if (f.rq.length === 0) S.text("Bekleyen ba\u015fvuru yok.", RX, ry + 13, TH.faint);

        for (i = 0; i < Math.min(2, f.rq.length); i++)
        {
            var qy = ry + 12 + i * 22;

            S.card(RX, qy, RW, 20, TH.orange);
            S.text(trunc(f.rq[i], 16), RX + 10, qy + 6, TH.text);
            S.button("fc:accept:" + f.rq[i], "Kabul", RX + RW - 100, qy + 2, 46, 16, "success");
            S.button("fc:deny:" + f.rq[i], "Red", RX + RW - 50, qy + 2, 44, 16, "danger");
        }
    }
}
```
