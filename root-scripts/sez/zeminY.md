# sez.js — zeminY() (satır 219)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function zeminY(w, x, z, yRef) {
    if (!w) return yRef;
    var bx = Math.floor(x), bz = Math.floor(z);
    for (var y = Math.floor(yRef) + 10; y > Math.floor(yRef) - 14; y--) {
        try {
            var blk = w.getBlock(bx, y, bz);
            if (blk && String(blk.getBlockId()) !== "minecraft:air") return y + 1;
        } catch (e) {}
    }
    return yRef;
}
```
