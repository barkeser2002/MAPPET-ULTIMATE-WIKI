# ezo_kiskac.js — yuzeyY() (satır 134)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function yuzeyY(w, x, z, y0) {
    var bx = Math.floor(x), bz = Math.floor(z);
    for (var y = Math.floor(y0) + 2; y >= Math.floor(y0) - 6; y--) {
        try {
            var b = w.getBlock(bx, y, bz).getBlockId();
            var ust = w.getBlock(bx, y + 1, bz).getBlockId();
            if (!gecirgen(b) && gecirgen(ust)) return y + 1;
        } catch (e) {}
    }
    return y0;
}
```
