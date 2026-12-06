# dovus.js — blokKati() (satır 443)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function blokKati(w, x, y, z) {
    try {
        var b = w.getBlock(Math.floor(x), Math.floor(y), Math.floor(z));
        if (!b || b.isAir()) return false;
        try { return b.hasCollision(w, Math.floor(x), Math.floor(y), Math.floor(z)); } catch (e) { return true; }
    } catch (e2) { return false; }
}
```
