# asdasdasdad.js — rastgeleDiger() (satır 237)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function rastgeleDiger(c, h, op) {
    var l = oyuncular(c), a = [];
    for (var i = 0; i < l.length; i++) {
        var ad = String(l[i].getName());
        if (lc(ad) !== lc(h.getName()) && lc(ad) !== lc(op.getName())) a.push(ad);
    }
    return a.length > 0 ? a[Math.floor(Math.random() * a.length)] : "Bilinmeyen";
}
```
