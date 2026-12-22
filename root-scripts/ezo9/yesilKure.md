# ezo9.js — yesilKure() (satır 144)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilKure(w, cx, cy, cz, r, n) {
    for (var i = 0; i < n; i++) {
        var th = Math.random() * Math.PI * 2;
        var ph = Math.acos(2 * Math.random() - 1);
        yesil(w,
            cx + r * Math.sin(ph) * Math.cos(th),
            cy + r * Math.cos(ph),
            cz + r * Math.sin(ph) * Math.sin(th),
            2, 0.05);
    }
}
```
