# codemanbilgisayar.js — aksiyonBul() (satır 4256)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// tiklanan noktadaki aksiyon (ust katmandan alta, son cizilenden ilke)
function aksiyonBul(st, mem, x, y) {
    var sira = st.ovl ? ["ovl"] : ["ovl", "tuval", "app", "ust"];
    for (var i = 0; i < sira.length; i++) {
        var a = mem.hit[sira[i]] || [];
        for (var j = a.length - 1; j >= 0; j--) {
            var h = a[j];
            if (x >= h[0] && y >= h[1] && x < h[0] + h[2] && y < h[1] + h[3]) return h[4];
        }
    }
    return "";
}
```
