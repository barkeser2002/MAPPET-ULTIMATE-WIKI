# ezo3.js — blokTemasi() (satır 984)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function blokTemasi(w, x, y, z) {
    try {
        var b = w.getBlock(
            Math.floor(x),
            Math.floor(y),
            Math.floor(z)
        );

        if (!b) return false;

        return !b.isAir();
    } catch (e) {
        return false;
    }
}
```
