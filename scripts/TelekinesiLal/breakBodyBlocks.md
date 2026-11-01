# TelekinesiLal.js — breakBodyBlocks() (satır 394)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function breakBodyBlocks(w, s, cx, cy, cz, maxBreaks) {
    var count = 0;
    var bx = Math.floor(cx);
    var by = Math.floor(cy);
    var bz = Math.floor(cz);
    if (!maxBreaks || maxBreaks < 1) maxBreaks = HOLD_BREAKS_PER_TICK;

    for (var y = by; y <= by + 2; y++) {
        for (var x = bx - 1; x <= bx + 1; x++) {
            for (var z = bz - 1; z <= bz + 1; z++) {
                if (count >= maxBreaks) return count;

                if (breakOneBlock(w, s, x, y, z)) count++;
            }
        }
    }

    return count;
}
```
