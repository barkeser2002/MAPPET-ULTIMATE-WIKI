# codemanbilgisayar.js — duzenlemeMesafe() (satır 527)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function duzenlemeMesafe(a, b) {
    if (Math.abs(a.length - b.length) > 3) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d.push([i]); }
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
    return d[a.length][b.length];
}
```
