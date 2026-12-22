# lati.js — drawColumns() (satır 113)

[← lati.js](index.md) · [← Master](../../wiki.md)

```javascript
// =========================================================================
// KANATLAR: 3 DİKEY SÜTUN (SİYAH DUMAN + KIRMIZI TOZ)
// =========================================================================
function drawColumns(world, pSmoke, pLSmoke, pRed, pos, backX, backZ, rightX, rightZ) {
    for (var i = 0; i <= COL.STEPS; i++) {
        var t = i / COL.STEPS;
        var h = t * COL.HEIGHT;
        var spread = COL.SPREAD_BOTTOM + t * (COL.SPREAD_TOP - COL.SPREAD_BOTTOM);

        var bx = pos.x + backX * COL.BACK_OFFSET;
        var by = pos.y + h;
        var bz = pos.z + backZ * COL.BACK_OFFSET;

        // Sol sütun
        var lx = bx - rightX * spread;
        var lz = bz - rightZ * spread;
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, lx, by, lz);

        // Sağ sütun
        var rx = bx + rightX * spread;
        var rz = bz + rightZ * spread;
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, rx, by, rz);

        // Orta sütun
        var mx = pos.x + backX * (COL.BACK_OFFSET + 0.2);
        var mz = pos.z + backZ * (COL.BACK_OFFSET + 0.2);
        spawnWingSlice(world, pSmoke, pLSmoke, pRed, mx, by, mz);
    }
}
```
