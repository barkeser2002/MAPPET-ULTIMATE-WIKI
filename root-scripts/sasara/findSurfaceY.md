# sasara.js — findSurfaceY() (satır 128)

[← sasara.js](index.md) · [← Master](../../wiki.md)

```javascript
/**
 * Havada durduysa (zaman asimi) zemini bulur: asagi dogru ilk kati blogun ustu.
 */
function findSurfaceY(world, x, y, z) {
    var bx = Math.floor(x), bz = Math.floor(z);
    var by = Math.floor(y);

    for (var i = 0; i <= SPELL_CONFIG.GROUND_SCAN_DEPTH; i++) {
        var cy = by - i;
        if (cy < 0) break;
        try {
            var st = world.getBlock(bx, cy, bz);
            if (st !== null && !st.isAir()) return cy + 1;
        } catch (e) {}
    }
    return by;
}
```
