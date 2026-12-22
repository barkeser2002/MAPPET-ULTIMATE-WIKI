# guctasi.js — segBar() (satır 1020)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// parcali enerji cubugu
function segBar(g, x, y, w, h, n, pct, col)
{
    var sw = (w - (n - 1) * 2) / n;

    for (var i = 0; i < n; i++)
    {
        var sx = Math.round(x + i * (sw + 2));
        var on = (i + 0.5) / n <= pct;
        var c1 = on ? mix(col, 0xffffff, 0.35) : 0x24183a;
        var c2 = on ? col : 0x100a1c;

        g.gradient(sx, y, Math.max(2, Math.floor(sw)), h, C(0xff, c1), C(0xff, c2));

        if (on) g.rect(sx, y, Math.max(2, Math.floor(sw)), 1, C(0xa0, 0xffffff));
    }
}
```
