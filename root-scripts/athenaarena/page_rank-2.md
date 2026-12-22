# athenaarena.js — page_rank() (satır 1784)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](page_rank.md)

```javascript
    for (i = 0; i < Math.min(10, rk.length); i++)
    {
        entry(col, {
            t1: "#" + (i + 1) + "  " + rk[i].n, c1: medalColor(i),
            t2: rk[i].w + " galibiyet  \u2022  " + rk[i].l + " yenilgi  \u2022  seri " + rk[i].st,
            r1: rk[i].r, rc: 0xffc857, rw: 52, h: 24,
            bg: rk[i].n === X.name ? C(0x77, 0x4a2a10) : C(0x55, 0x1c1218)
        });
    }
}
```
