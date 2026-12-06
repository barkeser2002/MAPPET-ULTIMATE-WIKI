# codemanbilgisayar.js — buyukYazi() (satır 1590)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function buyukYazi(A, s, x, y, k, renk, golge) {
    var cx = x;
    for (var i = 0; i < s.length; i++) {
        var d = RAKAM[s.charAt(i)];
        if (!d) { cx += 4 * k; continue; }
        for (var yy = 0; yy < 5; yy++) {
            var row = d[yy], xx = 0;
            while (xx < row.length) {
                if (row.charAt(xx) !== "#") { xx++; continue; }
                var b = xx;
                while (xx < row.length && row.charAt(xx) === "#") xx++;
                if (golge) A.r(cx + b * k + 1, y + yy * k + 1, (xx - b) * k, k, golge);
                A.r(cx + b * k, y + yy * k, (xx - b) * k, k, renk);
            }
        }
        cx += (d[0].length + 1) * k;
    }
    return cx - x;
}
```
