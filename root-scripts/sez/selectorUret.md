# sez.js — selectorUret() (satır 149)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function selectorUret(test, testAd) {
    if (test) return "@a[name=" + testAd + "]";
    var f = [];
    for (var i = 0; i < CONFIG.muaf.length; i++) f.push("name=!" + CONFIG.muaf[i]);
    return f.length ? "@a[" + f.join(",") + "]" : "@a";
}
```
