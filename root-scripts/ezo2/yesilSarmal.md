# ezo2.js — yesilSarmal() (satır 79)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilSarmal(w, cx, y0, y1, r, adim, faz) {
    for (var y = y0; y <= y1; y += adim) {
        var oran = (y - y0) / Math.max(0.1, (y1 - y0));
        var a = oran * Math.PI * 6 + faz;
        var curR = r * (1.15 - oran * 0.45);
        yesil(w, cx + Math.cos(a) * curR, y, cx * 0 + (arguments[2] !== undefined ? arguments[3] : 0), 1, 0.04);
    }
}
```
