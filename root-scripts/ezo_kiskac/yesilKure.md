# ezo_kiskac.js — yesilKure() (satır 109)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilKure(w, cx, cy, cz, r, n) {
    for (var i = 0; i < n; i++) {
        var th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
        yesil(w, cx + r * Math.sin(ph) * Math.cos(th), cy + r * Math.cos(ph), cz + r * Math.sin(ph) * Math.sin(th), 1, 0.04);
    }
}
```
