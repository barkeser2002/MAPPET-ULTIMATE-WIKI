# ezo2.js — yesilSutunSarmali() (satır 88)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilSutunSarmali(w, cx, cz, y0, y1, r, faz) {
    for (var y = y0; y <= y1; y += 0.22) {
        var oran = (y - y0) / Math.max(0.1, (y1 - y0));
        var a = oran * Math.PI * 5 + faz;
        var rad = r * (1.2 - oran * 0.5);
        yesil(w, cx + Math.cos(a) * rad, y, cz + Math.sin(a) * rad, 2, 0.06);
    }
}
```
