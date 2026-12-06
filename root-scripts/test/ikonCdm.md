# test.js — ikonCdm() (satır 1183)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function ikonCdm(G, ad, x, y, s) {
    var d = CDM_IKONLAR[ad];
    if (!d) return;
    var u = s / 14;
    for (var i = 0; i < d.length; i++) {
        var r = d[i];
        G.rect(x + r[0] * u, y + r[1] * u, r[2] * u, u, r[3]);
    }
}
```
