# codemanbilgisayar.js — glifCiz() (satır 1317)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- glif ve daire ----------
function glifCiz(L, ad, x, y, s, renk, golge) {
    var d = GLIFLER[ad];
    if (!d) return;
    for (var yy = 0; yy < d.length; yy++) {
        var row = d[yy], xx = 0;
        while (xx < row.length) {
            var ch = row.charAt(xx);
            if (ch === ".") { xx++; continue; }
            var bas = xx;
            while (xx < row.length && row.charAt(xx) === ch) xx++;
            L.r(x + bas * s, y + yy * s, (xx - bas) * s, s, ch === "+" ? golge : renk);
        }
    }
}
```
