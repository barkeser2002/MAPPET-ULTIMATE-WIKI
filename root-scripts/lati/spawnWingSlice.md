# lati.js — spawnWingSlice() (satır 140)

[← lati.js](index.md) · [← Master](../../wiki.md)

```javascript
function spawnWingSlice(world, pSmoke, pLSmoke, pRed, x, y, z) {
    // SİYAH küçük duman
    if (pSmoke !== null) {
        world.spawnParticles(pSmoke, true, x, y, z,
            COL.SMOKE_COUNT, COL.SMOKE_SPREAD, COL.SMOKE_SPREAD, COL.SMOKE_SPREAD, 0);
    }
    // SİYAH büyük duman (ekstra yoğunluk)
    if (pLSmoke !== null) {
        world.spawnParticles(pLSmoke, true, x, y, z,
            COL.LSMOKE_COUNT, COL.LSMOKE_SPREAD, COL.LSMOKE_SPREAD, COL.LSMOKE_SPREAD, 0);
    }
    // KIRMIZI toz
    if (pRed !== null && Math.random() < COL.RED_CHANCE) {
        world.spawnParticles(pRed, true, x, y, z,
            COL.RED_COUNT, COL.RED_SPREAD, COL.RED_SPREAD, COL.RED_SPREAD, 0);
    }
}
```
