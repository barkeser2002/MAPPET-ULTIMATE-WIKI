# codemanbilgisayar.js — enYakinPalet() (satır 672)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function enYakinPalet(c) {
    c = c >>> 0;
    var r = (c >> 16) & 255, g = (c >> 8) & 255, b = c & 255, en = 7, ed = 1e9;
    for (var i = 0; i < PALET.length; i++) {
        var q = PALET[i] >>> 0;
        var dr = r - ((q >> 16) & 255), dg = g - ((q >> 8) & 255), db = b - (q & 255);
        var d = dr * dr * 3 + dg * dg * 4 + db * db * 2;
        if (d < ed) { ed = d; en = i; }
    }
    return en;
}
```
